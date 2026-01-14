import { useState, useEffect } from "react";
import { useLoaderData, Link, useFetcher, Form, redirect, data } from "react-router";
import type { LoaderFunctionArgs, ActionFunctionArgs } from "react-router"; 
import { requireUserId } from "../../../server/auth.server";
import { getUserAddresses, createAddress, createOrder, getCartItems, getCartSession, commitCartSession } from "../../../server/cart.server";

export async function loader({ request }: LoaderFunctionArgs) {
  const userId = await requireUserId(request);
  
  const addresses = await getUserAddresses(Number(userId));
  
  const cartItems = await getCartItems(request);

  return { addresses, cartItems };
}

export async function action({ request }: ActionFunctionArgs) {
    const userId = await requireUserId(request);
    const formData = await request.formData();
    const intent = formData.get("intent");

    if (intent === "add_address") {
        const addressData = {
            calle: formData.get("calle") as string,
            numeroExterior: formData.get("numero_exterior") as string,
            numeroInterior: formData.get("numero_interior") as string || "",
            colonia: formData.get("colonia") as string,
            codigoPostal: formData.get("codigo_postal") as string,
            municipio: formData.get("municipio") as string,
            estado: formData.get("estado") as string,
        };

        await createAddress(Number(userId), addressData);
        return { success: true, type: "address" };
    }

    if (intent === "update_cart_item" || intent === "remove_item") {
        const productId = Number(formData.get("productId"));
        const quantity = Number(formData.get("quantity"));
        const session = await getCartSession(request);
        let cart = session.get("cart") || [];
        
        if (intent === "remove_item" || quantity <= 0) {
            cart = cart.filter((item: any) => item.productId !== productId);
        } else {
            const item = cart.find((item: any) => item.productId === productId);
            if (item) item.quantity = quantity;
        }
        session.set("cart", cart);
        return data({ success: true }, { headers: { "Set-Cookie": await commitCartSession(session) } });
    }

    if (intent === "checkout") {
        const addressId = Number(formData.get("addressId"));
        const itemsString = formData.get("items") as string;
        
        if (!addressId || !itemsString) {
            return { error: "Datos incompletos" };
        }

        const items = JSON.parse(itemsString);
        
        const orderItems = items.map((item: any) => ({
            productId: item.productId,
            quantity: item.cantidad,
            price: item.precio
        }));

        await createOrder(Number(userId), addressId, orderItems);

        const session = await getCartSession(request);
        session.set("cart", []);
        
        return redirect("/store", { headers: { "Set-Cookie": await commitCartSession(session) } }); 
    }

    return null;
}

export default function Cart() {
  const { addresses: initialAddresses, cartItems: initialItems } = useLoaderData<typeof loader>();
  const fetcher = useFetcher();
  
  const [items, setItems] = useState(initialItems);
  
  useEffect(() => { setItems(initialItems); }, [initialItems]);
  
  const addresses = initialAddresses;
  
  useEffect(() => {
    if (fetcher.state === "idle" && fetcher.data?.success && fetcher.data?.type === "address") {
        setIsAddingNewAddress(false);
        setShowWelcomeModal(false);
        if (addresses.length > 0) {
        }
    }
  }, [fetcher.state, fetcher.data, addresses]);

  const [showWelcomeModal, setShowWelcomeModal] = useState(initialAddresses.length === 0);
  const [selectedAddressId, setSelectedAddressId] = useState<number | null>(
    initialAddresses.length > 0 ? initialAddresses[0].id : null
  );
  const [isAddingNewAddress, setIsAddingNewAddress] = useState(false);

  const subtotal = items.reduce((acc, item) => acc + (item.precio * item.cantidad), 0);
  const tax = subtotal * 0.16;
  const total = subtotal + tax;

  const updateQuantity = (id: string, delta: number) => {
    const item = items.find(i => i.id === id);
    if (!item) return;
    const newQty = Math.max(1, item.cantidad + delta);
    
    fetcher.submit({ intent: "update_cart_item", productId: item.productId.toString(), quantity: newQty.toString() }, { method: "post" });
  };

  const removeItem = (id: string) => {
    const item = items.find(i => i.id === id);
    if (item) fetcher.submit({ intent: "remove_item", productId: item.productId.toString() }, { method: "post" });
  };

  return (
    <div className="container mx-auto px-4 py-8 pb-24 relative">
      <div className="mb-6">
        <Link to="/store" className="inline-flex items-center text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
            Regresar a la tienda
        </Link>
      </div>
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">Tu Carrito</h1>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3 space-y-6">
            
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-6">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-lg font-bold text-gray-900 dark:text-white">Enviar a:</h2>
                </div>

                {addresses.length > 0 && !isAddingNewAddress ? (
                    <div className="space-y-3">
                        {addresses.map(addr => (
                            <label key={addr.id} className={`flex items-start p-4 border rounded-lg cursor-pointer transition-all ${selectedAddressId === addr.id ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-900/20 dark:border-indigo-400' : 'border-gray-200 dark:border-gray-700 hover:border-indigo-300'}`}>
                                <input 
                                    type="radio" 
                                    name="address" 
                                    className="mt-1 text-indigo-600 focus:ring-indigo-500"
                                    checked={selectedAddressId === addr.id}
                                    onChange={() => setSelectedAddressId(addr.id)}
                                />
                                <div className="ml-3">
                                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                                        {addr.calle} {addr.numeroExterior} {addr.numeroInterior ? `Int ${addr.numeroInterior}` : ''}
                                    </p>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">
                                        {addr.colonia}, {addr.codigoPostal}, {addr.estado}
                                    </p>
                                </div>
                            </label>
                        ))}
                        <button 
                            onClick={() => setIsAddingNewAddress(true)}
                            className="text-sm text-indigo-600 dark:text-indigo-400 font-medium hover:underline flex items-center mt-2"
                        >
                            + Agregar nueva dirección
                        </button>
                    </div>
                ) : (
                    <div className="border-t border-gray-100 dark:border-gray-700 pt-4">
                        <AddressForm 
                            fetcher={fetcher}
                            onCancel={addresses.length > 0 ? () => setIsAddingNewAddress(false) : undefined} 
                        />
                    </div>
                )}
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
                <div className="p-6 border-b border-gray-100 dark:border-gray-700">
                    <h2 className="text-lg font-bold text-gray-900 dark:text-white">Productos ({items.length})</h2>
                </div>
                <div className="divide-y divide-gray-100 dark:divide-gray-700">
                    {items.map(item => (
                        <div key={item.id} className="p-6 flex flex-col sm:flex-row gap-6">
                            <div className="w-24 h-24 bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center shrink-0">
                                <span className="text-4xl select-none">{item.imagen}</span>
                            </div>
                            <div className="flex-1">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h3 className="text-base font-bold text-gray-900 dark:text-white">{item.nombre}</h3>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">{item.marca}</p>
                                        <p className="text-sm font-bold text-indigo-600 dark:text-indigo-400 mt-1">${item.precio.toFixed(2)}</p>
                                    </div>
                                    <button onClick={() => removeItem(item.id)} className="text-sm text-red-500 hover:text-red-700 font-medium">Eliminar</button>
                                </div>
                                <div className="mt-4 flex items-center gap-4">
                                    <div className="flex items-center border border-gray-300 dark:border-gray-600 rounded-lg w-max">
                                        <button onClick={() => updateQuantity(item.id, -1)} className="px-3 py-1 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-l-lg">-</button>
                                        <span className="w-10 text-center text-sm font-medium text-gray-900 dark:text-white">{item.cantidad}</span>
                                        <button onClick={() => updateQuantity(item.id, 1)} className="px-3 py-1 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-r-lg">+</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                    {items.length === 0 && (
                        <div className="p-12 text-center text-gray-500 dark:text-gray-400">
                            Tu carrito está vacío. <Link to="/store" className="text-indigo-600 hover:underline">Ir a la tienda</Link>
                        </div>
                    )}
                </div>
            </div>
        </div>

        <div className="lg:col-span-1">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-6 sticky top-6">
                <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Resumen del Pedido</h2>
                <div className="space-y-3 text-sm mb-6">
                    <div className="flex justify-between text-gray-600 dark:text-gray-300"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
                    <div className="flex justify-between text-gray-600 dark:text-gray-300"><span>Impuestos (16%)</span><span>${tax.toFixed(2)}</span></div>
                    <div className="border-t border-gray-100 dark:border-gray-700 pt-3 flex justify-between font-bold text-lg text-gray-900 dark:text-white"><span>Total</span><span>${total.toFixed(2)}</span></div>
                </div>
                
                <Form method="post">
                    <input type="hidden" name="intent" value="checkout" />
                    <input type="hidden" name="addressId" value={selectedAddressId || ""} />
                    <input type="hidden" name="items" value={JSON.stringify(items)} />
                    <button type="submit" className="w-full py-3 px-4 bg-yellow-500 hover:bg-yellow-600 text-white font-bold rounded-lg shadow-sm transition-colors flex justify-center items-center gap-2" disabled={items.length === 0 || !selectedAddressId}>
                        Proceder al Pago
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                    </button>
                </Form>
            </div>
        </div>
      </div>

      {showWelcomeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in duration-300">
                <div className="p-6 border-b border-gray-100 dark:border-gray-700">
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white text-center">¿A dónde deberíamos enviar tus pedidos?</h2>
                    <p className="text-center text-gray-500 dark:text-gray-400 text-sm mt-1">Necesitamos una dirección para comenzar.</p>
                </div>
                <div className="p-6">
                    <AddressForm fetcher={fetcher} isModal />
                </div>
            </div>
        </div>
      )}
    </div>
  );
}

function AddressForm({ fetcher, onCancel, isModal = false }: { fetcher: any, onCancel?: () => void, isModal?: boolean }) {
    return (
        <fetcher.Form method="post" className="space-y-5">
            <input type="hidden" name="intent" value="add_address" />
            
            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Calle</label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-gray-400">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                            </svg>
                        </div>
                        <input 
                            required 
                            name="calle" 
                            type="text" 
                            className="w-full pl-10 pr-4 py-2.5 rounded-xl border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm transition-shadow shadow-sm" 
                            placeholder="Ej. Av. Insurgentes Sur" 
                        />
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">No. Exterior</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-gray-400">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 8.25h15m-16.5 7.5h15m-1.8-13.5-3.9 19.5m-2.1-19.5-3.9 19.5" />
                                </svg>
                            </div>
                            <input 
                                required 
                                name="numero_exterior" 
                                type="text" 
                                className="w-full pl-10 pr-4 py-2.5 rounded-xl border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm transition-shadow shadow-sm" 
                                placeholder="123" 
                            />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">No. Interior <span className="text-gray-400 font-normal text-xs">(Opcional)</span></label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-gray-400">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5M12 6.75h1.5M15 6.75h1.5M9 10.5h1.5M12 10.5h1.5M15 10.5h1.5M9 14.25h1.5M12 14.25h1.5M15 14.25h1.5M9 18h1.5M12 18h1.5M15 18h1.5" />
                                </svg>
                            </div>
                            <input 
                                name="numero_interior" 
                                type="text" 
                                className="w-full pl-10 pr-4 py-2.5 rounded-xl border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm transition-shadow shadow-sm" 
                                placeholder="4B" 
                            />
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="col-span-2 sm:col-span-1">
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Colonia</label>
                        <input 
                            required 
                            name="colonia" 
                            type="text" 
                            className="w-full px-4 py-2.5 rounded-xl border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm transition-shadow shadow-sm" 
                            placeholder="Ej. Roma Norte" 
                        />
                    </div>
                    <div className="col-span-2 sm:col-span-1">
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Código Postal</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-gray-400">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
                                </svg>
                            </div>
                            <input 
                                required 
                                name="codigo_postal" 
                                type="text" 
                                className="w-full pl-10 pr-4 py-2.5 rounded-xl border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm transition-shadow shadow-sm" 
                                placeholder="06700" 
                            />
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Municipio / Alcaldía</label>
                        <input 
                            required 
                            name="municipio" 
                            type="text" 
                            className="w-full px-4 py-2.5 rounded-xl border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm transition-shadow shadow-sm" 
                            placeholder="Ej. Cuauhtémoc" 
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Estado</label>
                        <div className="relative">
                            <select 
                                required 
                                name="estado" 
                                className="w-full pl-4 pr-10 py-2.5 rounded-xl border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm appearance-none transition-shadow shadow-sm"
                            >
                                <option value="">Selecciona...</option>
                                <option value="CDMX">Ciudad de México</option>
                                <option value="Jalisco">Jalisco</option>
                                <option value="Nuevo León">Nuevo León</option>
                                <option value="Querétaro">Querétaro</option>
                                <option value="Puebla">Puebla</option>
                                <option value="EdoMex">Estado de México</option>
                            </select>
                            <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex gap-3 pt-4 border-t border-gray-100 dark:border-gray-700">
                <button 
                    type="submit" 
                    disabled={fetcher.state !== "idle"} 
                    className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-4 rounded-xl text-sm transition-all shadow-md hover:shadow-lg disabled:opacity-70 disabled:shadow-none transform active:scale-95"
                >
                    {fetcher.state !== "idle" ? "Guardando..." : (isModal ? "Guardar y Continuar" : "Guardar Dirección")}
                </button>
                {onCancel && (
                    <button 
                        type="button" 
                        onClick={onCancel} 
                        className="px-6 py-3 border border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-xl text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                    >
                        Cancelar
                    </button>
                )}
            </div>
        </fetcher.Form>
    );
}