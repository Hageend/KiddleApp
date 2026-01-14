import { useState, useEffect } from "react";
import { useLoaderData, Form, Link, useFetcher, useSubmit, data } from "react-router";
import type { LoaderFunctionArgs, ActionFunctionArgs } from "react-router";
import { requireUserId } from "../../../server/auth.server";
import { getUserProfile, getUserOrders, getUserPets, deleteAddress } from "../../../server/account.server";
import { getDietPlan } from "../../../server/diet.server";
import { getUserAddresses, getCartSession, commitCartSession } from "../../../server/cart.server";
import { getLatestWeight } from "../../../server/food.server";

export async function loader({ request }: LoaderFunctionArgs) {
    const userId = await requireUserId(request);
    const profile = await getUserProfile(Number(userId));
    const orders = await getUserOrders(Number(userId));
    const addresses = await getUserAddresses(Number(userId));
    const pets = await getUserPets(Number(userId));
    
    const petsWithDetails = await Promise.all(pets.map(async (pet: any) => {
        const diet = await getDietPlan(pet.idMascota);
        const latestWeight = await getLatestWeight(pet.idMascota);
        let nextMeal = "Sin plan";
        
        if (diet) {
            const date = new Date();
            const hour = Number(new Intl.DateTimeFormat('es-MX', { hour: 'numeric', hour12: false, timeZone: 'America/Mexico_City' }).format(date));
            
            if (hour < 8) nextMeal = "Desayuno (08:00)";
            else if (hour < 14) nextMeal = "Almuerzo (14:00)";
            else if (hour < 20) nextMeal = "Cena (20:00)";
            else nextMeal = "Desayuno (08:00)";
        }
        return { ...pet, nextMeal, currentWeight: latestWeight };
    }));

    return { profile, orders, addresses, pets: petsWithDetails };
}

export async function action({ request }: ActionFunctionArgs) {
    const userId = await requireUserId(request);
    const formData = await request.formData();
    const intent = formData.get("intent");

    if (intent === "delete_address") {
        const addressId = Number(formData.get("addressId"));
        await deleteAddress(Number(userId), addressId);
        return { success: true };
    }

    if (intent === "reorder") {
        const itemsString = formData.get("items") as string;
        const items = JSON.parse(itemsString);
        const session = await getCartSession(request);
        const cart = session.get("cart") || [];
        
        for (const item of items) {
             const existingItemIndex = cart.findIndex((c: any) => c.productId === item.productId);
             if (existingItemIndex >= 0) {
                 cart[existingItemIndex].quantity += item.quantity;
             } else {
                 cart.push({ productId: item.productId, quantity: item.quantity });
             }
        }
        session.set("cart", cart);
        return data({ success: true, type: "reorder" }, { headers: { "Set-Cookie": await commitCartSession(session) } });
    }
    
    if (intent === "logout") {
    }

    return null;
}

export default function AccountDashboard() {
    const { profile, orders, addresses, pets } = useLoaderData<typeof loader>();
    const fetcher = useFetcher();
    const [activeTab, setActiveTab] = useState("profile");
    const [selectedOrder, setSelectedOrder] = useState<typeof orders[0] | null>(null);
    const [reorderOrder, setReorderOrder] = useState<typeof orders[0] | null>(null);

    useEffect(() => {
        if (fetcher.state === "idle" && fetcher.data?.success && fetcher.data?.type === "reorder") {
            setReorderOrder(null);
        }
    }, [fetcher.state, fetcher.data]);

    const menuItems = [
        { id: "profile", label: "Mi Perfil", icon: "👤" },
        { id: "orders", label: "Historial de Pedidos", icon: "📦" },
        { id: "addresses", label: "Direcciones Guardadas", icon: "📍" },
        { id: "pets", label: "Mis Mascotas", icon: "🐾" },
    ];

    const renderContent = () => {
        switch (activeTab) {
            case "profile":
                return (
                    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-8">
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Mi Perfil</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Nombre Completo</label>
                                <div className="text-lg font-medium text-gray-900 dark:text-white">{profile?.nombre} {profile?.primerApellido} {profile?.segundoApellido}</div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Correo Electrónico</label>
                                <div className="text-lg font-medium text-gray-900 dark:text-white">{profile?.correo}</div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Teléfono</label>
                                <div className="text-lg font-medium text-gray-900 dark:text-white">{profile?.telefono || "No registrado"}</div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Miembro Desde</label>
                                <div className="text-lg font-medium text-gray-900 dark:text-white">{profile?.createdAt ? new Date(profile.createdAt).toLocaleDateString() : "-"}</div>
                            </div>
                        </div>
                        <div className="mt-8 pt-6 border-t border-gray-100 dark:border-gray-700">
                            <button className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                                Editar Perfil
                            </button>
                        </div>
                    </div>
                );
            case "orders":
                return (
                    <div className="space-y-6">
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Historial de Pedidos</h2>
                        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
                            <div className="overflow-x-auto">
                                <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                                    <thead className="bg-gray-50 dark:bg-gray-700/50">
                                        <tr>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Fecha</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Total</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Estado</th>
                                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Acciones</th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                                        {orders.map((order) => (
                                            <tr key={order.id}>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{order.createdAt ? new Date(order.createdAt).toLocaleDateString() : "-"}</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900 dark:text-white">${Number(order.total).toFixed(2)}</td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                                                        ${order.estado === 'ENTREGADO' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' : 
                                                          order.estado === 'ENVIADO' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400' : 
                                                          order.estado === 'CANCELADO' ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400' : 
                                                          'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400'}`}>
                                                        {order.estado || "Procesando"}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-3">
                                                    <button 
                                                        onClick={() => setSelectedOrder(order)}
                                                        className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-md text-indigo-700 bg-indigo-100 hover:bg-indigo-200 dark:bg-indigo-900/50 dark:text-indigo-300 dark:hover:bg-indigo-900 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                                                    >
                                                        Ver Detalles
                                                    </button>
                                                    <button 
                                                        onClick={() => setReorderOrder(order)}
                                                        className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-md text-green-700 bg-green-100 hover:bg-green-200 dark:bg-green-900/50 dark:text-green-300 dark:hover:bg-green-900 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                                                    >
                                                        Pedir de nuevo
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                        {orders.length === 0 && (
                                            <tr>
                                                <td colSpan={5} className="px-6 py-12 text-center text-gray-500 dark:text-gray-400">No tienes pedidos recientes.</td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                );
            case "addresses":
                return (
                    <div className="space-y-6">
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Direcciones Guardadas</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {addresses.map((addr) => (
                                <div key={addr.id} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-6 relative group">
                                    <div className="mb-4">
                                        <h3 className="font-bold text-gray-900 dark:text-white mb-1">{addr.calle} {addr.numeroExterior}</h3>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">{addr.colonia}</p>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">{addr.codigoPostal}, {addr.estado}</p>
                                    </div>
                                    <div className="flex justify-end gap-2 mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
                                        <button className="p-2 text-gray-400 hover:text-indigo-600 transition-colors" title="Editar">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path></svg>
                                        </button>
                                        <Form method="post" onSubmit={(e) => !confirm("¿Estás seguro de eliminar esta dirección?") && e.preventDefault()}>
                                            <input type="hidden" name="intent" value="delete_address" />
                                            <input type="hidden" name="addressId" value={addr.id} />
                                            <button type="submit" className="p-2 text-gray-400 hover:text-red-600 transition-colors" title="Eliminar">
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                                            </button>
                                        </Form>
                                    </div>
                                </div>
                            ))}
                            <button className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl p-6 flex flex-col items-center justify-center text-gray-400 hover:text-indigo-600 hover:border-indigo-300 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-all min-h-[180px]">
                                <svg className="w-12 h-12 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
                                <span className="font-medium">Agregar Nueva Dirección</span>
                            </button>
                        </div>
                    </div>
                );
            case "pets":
                return (
                    <div className="space-y-6">
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Mis Mascotas</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {pets.map((pet) => (
                                <Link to={`/pet/${pet.idMascota}`} key={pet.idMascota} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden hover:shadow-xl hover:scale-[1.02] hover:border-indigo-500 transition-all duration-200 group">
                                    <div className="h-32 bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center">
                                        <span className="text-5xl">🐶</span>
                                    </div>
                                    <div className="p-6">
                                        <div className="flex justify-between items-start mb-2">
                                            <h3 className="text-xl font-bold text-gray-900 dark:text-white">{pet.nombre}</h3>
                                            <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-xs rounded-full text-gray-600 dark:text-gray-300">{pet.raza || "Mestizo"}</span>
                                        </div>
                                        <div className="space-y-2 mt-4">
                                            <div className="flex justify-between text-sm">
                                                <span className="text-gray-500 dark:text-gray-400">Peso</span>
                                                <span className="font-medium text-gray-900 dark:text-white">{pet.currentWeight ? `${pet.currentWeight} kg` : (pet.peso ? `${pet.peso} kg` : "-")}</span>
                                            </div>
                                            <div className="flex justify-between text-sm">
                                                <span className="text-gray-500 dark:text-gray-400">Próxima Comida</span>
                                                <span className="font-medium text-gray-900 dark:text-white">{pet.nextMeal}</span>
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
            <div className="flex flex-col md:flex-row min-h-screen max-w-7xl mx-auto">
                <aside className="hidden md:block w-64 shrink-0 py-8 px-4 border-r border-gray-200 dark:border-gray-800">
                    <div className="flex flex-col items-center mb-8">
                        <div className="w-20 h-20 bg-indigo-100 dark:bg-indigo-900/50 rounded-full flex items-center justify-center text-3xl mb-3">
                            {profile?.nombre?.charAt(0) || "U"}
                        </div>
                        <h3 className="font-bold text-gray-900 dark:text-white">{profile?.nombre}</h3>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{profile?.correo}</p>
                    </div>
                    <nav className="space-y-1">
                        {menuItems.map((item) => (
                            <button
                                key={item.id}
                                onClick={() => setActiveTab(item.id)}
                                className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                                    activeTab === item.id 
                                        ? "bg-indigo-50 text-indigo-700 dark:bg-indigo-900/20 dark:text-indigo-300" 
                                        : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800"
                                }`}
                            >
                                <span className="mr-3">{item.icon}</span>
                                {item.label}
                            </button>
                        ))}
                    </nav>
                    <div className="mt-auto pt-8">
                        <Form action="/logout" method="post">
                            <button type="submit" className="w-full flex items-center px-4 py-3 text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/10 rounded-lg transition-colors">
                                <span className="mr-3">🚪</span>
                                Cerrar Sesión
                            </button>
                        </Form>
                    </div>
                </aside>

                <div className="md:hidden bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 overflow-x-auto">
                    <div className="flex p-2 space-x-2 min-w-max">
                        {menuItems.map((item) => (
                            <button
                                key={item.id}
                                onClick={() => setActiveTab(item.id)}
                                className={`px-4 py-2 text-sm font-medium rounded-full whitespace-nowrap ${
                                    activeTab === item.id 
                                        ? "bg-indigo-600 text-white" 
                                        : "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300"
                                }`}
                            >
                                {item.label}
                            </button>
                        ))}
                    </div>
                </div>

                <main className="flex-1 p-4 md:p-8">
                    {renderContent()}
                </main>
            </div>

            {selectedOrder && (
                <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-sm" onClick={() => setSelectedOrder(null)}>
                    <div className="w-full max-w-md bg-white dark:bg-gray-800 h-full shadow-2xl p-6 overflow-y-auto animate-in slide-in-from-right duration-300" onClick={e => e.stopPropagation()}>
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white">Detalles del Pedido</h3>
                            <button onClick={() => setSelectedOrder(null)} className="text-gray-400 hover:text-gray-600">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                            </button>
                        </div>
                        
                        <div className="space-y-6">
                            <div className="bg-gray-50 dark:bg-gray-700/50 p-4 rounded-lg">
                                <div className="flex justify-between mb-2">
                                    <span className="text-sm text-gray-500 dark:text-gray-400">ID Pedido</span>
                                    <span className="font-medium text-gray-900 dark:text-white">#{selectedOrder.id}</span>
                                </div>
                                <div className="flex justify-between mb-2">
                                    <span className="text-sm text-gray-500 dark:text-gray-400">Fecha</span>
                                    <span className="font-medium text-gray-900 dark:text-white">{selectedOrder.createdAt ? new Date(selectedOrder.createdAt).toLocaleDateString() : "-"}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-sm text-gray-500 dark:text-gray-400">Estado</span>
                                    <span className="font-medium text-indigo-600 dark:text-indigo-400">{selectedOrder.estado}</span>
                                </div>
                            </div>

                            <div>
                                <h4 className="font-bold text-gray-900 dark:text-white mb-3">Productos</h4>
                                <div className="space-y-3">
                                    {selectedOrder.items.map((item, idx) => (
                                        <div key={idx} className="flex gap-4 py-2 border-b border-gray-100 dark:border-gray-700 last:border-0">
                                            <div className="w-12 h-12 bg-gray-100 dark:bg-gray-700 rounded flex items-center justify-center text-xl">📦</div>
                                            <div className="flex-1">
                                                <p className="text-sm font-medium text-gray-900 dark:text-white">{item.nombreProducto}</p>
                                                <p className="text-xs text-gray-500 dark:text-gray-400">{item.marca}</p>
                                                <div className="flex justify-between mt-1">
                                                    <span className="text-xs text-gray-500">Cant: {item.cantidad}</span>
                                                    <span className="text-sm font-medium text-gray-900 dark:text-white">${Number(item.precioUnitario).toFixed(2)}</span>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                                <div className="flex justify-between text-lg font-bold text-gray-900 dark:text-white">
                                    <span>Total</span>
                                    <span>${Number(selectedOrder.total).toFixed(2)}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {reorderOrder && (
                <ReorderModal 
                    order={reorderOrder} 
                    onClose={() => setReorderOrder(null)} 
                    fetcher={fetcher} 
                />
            )}
        </div>
    );
}

function ReorderModal({ order, onClose, fetcher }: { order: any, onClose: () => void, fetcher: any }) {
    type OrderItem = { idProducto: number; cantidad: number; [key: string]: any };

    const uniqueItems = Array.from(
        order.items.reduce((map: Map<number, OrderItem>, item: any) => {
            if (!map.has(item.idProducto)) {
                map.set(item.idProducto, { ...item, cantidad: 0 });
            }
            map.get(item.idProducto)!.cantidad += Number(item.cantidad);
            return map;
        }, new Map<number, OrderItem>()).values()
    ) as OrderItem[];

    const [quantities, setQuantities] = useState<{ [key: number]: number }>(() => {
        const q: any = {};
        uniqueItems.forEach((item) => q[item.idProducto] = item.cantidad);
        return q;
    });

    const updateQty = (id: number, delta: number) => {
        setQuantities(prev => ({
            ...prev,
            [id]: Math.max(0, (prev[id] || 0) + delta)
        }));
    };

    const handleReorder = () => {
        const itemsToOrder = Object.entries(quantities)
            .filter(([_, qty]) => (qty as number) > 0)
            .map(([id, qty]) => ({ productId: Number(id), quantity: qty }));
        
        if (itemsToOrder.length === 0) return;

        fetcher.submit({ intent: "reorder", items: JSON.stringify(itemsToOrder) }, { method: "post" });
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={onClose}>
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl w-full max-w-lg overflow-hidden" onClick={e => e.stopPropagation()}>
                <div className="p-6 border-b border-gray-100 dark:border-gray-700">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">Pedir de nuevo</h3>
                    <p className="text-sm text-gray-500">Ajusta las cantidades antes de agregar al carrito.</p>
                </div>
                <div className="p-6 space-y-4 max-h-[60vh] overflow-y-auto">
                    {uniqueItems.map((item) => (
                        <div key={item.idProducto} className="flex items-center justify-between">
                            <div className="flex-1">
                                <p className="font-medium text-gray-900 dark:text-white">{item.nombreProducto}</p>
                                <p className="text-xs text-gray-500">{item.marca}</p>
                            </div>
                            <div className="flex items-center border border-gray-300 dark:border-gray-600 rounded-lg">
                                <button onClick={() => updateQty(item.idProducto, -1)} className="px-3 py-1 hover:bg-gray-100 dark:hover:bg-gray-700">-</button>
                                <span className="w-8 text-center text-sm">{quantities[item.idProducto]}</span>
                                <button onClick={() => updateQty(item.idProducto, 1)} className="px-3 py-1 hover:bg-gray-100 dark:hover:bg-gray-700">+</button>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="p-6 border-t border-gray-100 dark:border-gray-700 flex gap-3">
                    <button onClick={onClose} className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700">Cancelar</button>
                    <button onClick={handleReorder} disabled={fetcher.state !== "idle"} className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50">
                        {fetcher.state !== "idle" ? "Agregando..." : "Agregar al Carrito"}
                    </button>
                </div>
            </div>
        </div>
    );
}