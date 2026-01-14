import { useLoaderData, Form, useNavigation, redirect, Link } from "react-router";
import type { LoaderFunctionArgs, ActionFunctionArgs } from "react-router";
import { requireUserId } from "../../../../server/auth.server";
import { database } from "../../../../database/context";
import { pedidos, pedidoItems, clientes, direcciones, productos } from "../../../../database/schema";
import { eq } from "drizzle-orm";

export async function loader({ request, params }: LoaderFunctionArgs) {
    await requireUserId(request);
    const orderId = Number(params.orderId);
    if (isNaN(orderId)) throw redirect("/admin/orders");

    const db = database();
    
    const order = await db.select({
        id: pedidos.id,
        estado: pedidos.estado,
        total: pedidos.total,
        subtotal: pedidos.subtotal,
        createdAt: pedidos.createdAt,
        clienteId: pedidos.clienteId,
        clienteNombre: clientes.nombre,
        clienteApellido: clientes.primerApellido,
        clienteCorreo: clientes.correo,
        direccionCalle: direcciones.calle,
        direccionNumero: direcciones.numeroExterior,
        direccionColonia: direcciones.colonia,
        direccionCP: direcciones.codigoPostal,
        direccionMunicipio: direcciones.municipio,
        direccionEstado: direcciones.estado,
    })
    .from(pedidos)
    .leftJoin(clientes, eq(pedidos.clienteId, clientes.id))
    .leftJoin(direcciones, eq(pedidos.direccionEnvioId, direcciones.id))
    .where(eq(pedidos.id, orderId))
    .limit(1)
    .then(res => res[0]);

    if (!order) throw redirect("/admin/orders");

    const items = await db.select({
        id: pedidoItems.productoId,
        nombre: productos.nombre,
        cantidad: pedidoItems.cantidad,
        precio: pedidoItems.precioUnitario,
        subtotal: pedidoItems.subtotal
    })
    .from(pedidoItems)
    .leftJoin(productos, eq(pedidoItems.productoId, productos.id))
    .where(eq(pedidoItems.pedidoId, orderId));

    return { order, items };
}

export async function action({ request, params }: ActionFunctionArgs) {
    await requireUserId(request);
    const orderId = Number(params.orderId);
    const formData = await request.formData();
    const intent = formData.get("intent");

    if (intent === "update_status") {
        const newStatus = formData.get("status") as any;
        if (newStatus) {
            const db = database();
            await db.update(pedidos)
                .set({ estado: newStatus })
                .where(eq(pedidos.id, orderId));
        }
    }

    return null;
}

export default function OrderDetail() {
    const { order, items } = useLoaderData<typeof loader>();
    const navigation = useNavigation();
    const isSubmitting = navigation.state === "submitting";

    const statuses = ['PENDIENTE', 'CONFIRMADO', 'ENVIADO', 'ENTREGADO', 'CANCELADO'];
    const currentStatusIndex = statuses.indexOf(order.estado);
    const isCancelled = order.estado === 'CANCELADO';
    const progressPercentage = isCancelled ? 0 : Math.max(0, Math.min((currentStatusIndex / 3) * 100, 100));

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Pedido #{order.id}</h1>
                <Link to="/admin/orders" className="text-indigo-600 hover:text-indigo-800 dark:text-indigo-400">
                    &larr; Volver a Pedidos
                </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white dark:bg-gray-800 shadow sm:rounded-lg overflow-hidden">
                        <div className="px-4 py-5 sm:px-6 border-b border-gray-200 dark:border-gray-700">
                            <h3 className="text-lg leading-6 font-medium text-gray-900 dark:text-white">Productos</h3>
                        </div>
                        <ul className="divide-y divide-gray-200 dark:divide-gray-700">
                            {items.map((item) => (
                                <li key={item.id} className="px-4 py-4 sm:px-6 flex justify-between items-center">
                                    <div>
                                        <p className="text-sm font-medium text-gray-900 dark:text-white">{item.nombre}</p>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">{item.cantidad} x ${Number(item.precio).toFixed(2)}</p>
                                    </div>
                                    <div className="text-sm font-bold text-gray-900 dark:text-white">
                                        ${Number(item.subtotal).toFixed(2)}
                                    </div>
                                </li>
                            ))}
                        </ul>
                        <div className="px-4 py-4 sm:px-6 bg-gray-50 dark:bg-gray-700/50 flex justify-between items-center border-t border-gray-200 dark:border-gray-700">
                            <span className="font-bold text-gray-900 dark:text-white">Total</span>
                            <span className="font-bold text-xl text-indigo-600 dark:text-indigo-400">${Number(order.total).toFixed(2)}</span>
                        </div>
                    </div>
                </div>

                <div className="space-y-6">
                    <div className="bg-white dark:bg-gray-800 shadow sm:rounded-lg p-6">
                        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-6">Estado del Pedido</h3>
                        
                        {!isCancelled && (
                            <div className="mb-8 px-2">
                                <div className="relative">
                                    <div className="overflow-hidden h-2 mb-4 text-xs flex rounded-full bg-gray-100 dark:bg-gray-700">
                                        <div style={{ width: `${progressPercentage}%` }} className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-indigo-500 transition-all duration-500 ease-out"></div>
                                    </div>
                                    <div className="flex justify-between text-[10px] font-medium text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                                        <span className={currentStatusIndex >= 0 ? "text-indigo-600 dark:text-indigo-400" : ""}>Pendiente</span>
                                        <span className={currentStatusIndex >= 1 ? "text-indigo-600 dark:text-indigo-400" : ""}>Confirmado</span>
                                        <span className={currentStatusIndex >= 2 ? "text-indigo-600 dark:text-indigo-400" : ""}>Enviado</span>
                                        <span className={currentStatusIndex >= 3 ? "text-indigo-600 dark:text-indigo-400" : ""}>Entregado</span>
                                    </div>
                                </div>
                            </div>
                        )}

                        <Form method="post" className="space-y-4">
                            <input type="hidden" name="intent" value="update_status" />
                            
                            <div className="relative">
                                <label htmlFor="status" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Seleccionar Nuevo Estado</label>
                                <div className="relative rounded-md shadow-sm">
                                    <select 
                                        id="status"
                                        name="status" 
                                        defaultValue={order.estado}
                                        className="block w-full pl-4 pr-10 py-3 text-base border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-xl transition-shadow"
                                    >
                                        {statuses.map(s => (
                                            <option key={s} value={s}>{s}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <button 
                                type="submit" 
                                disabled={isSubmitting}
                                className={`w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-sm text-sm font-bold text-white focus:outline-none focus:ring-2 focus:ring-offset-2 transition-all transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed ${
                                    isCancelled 
                                    ? 'bg-red-600 hover:bg-red-700 focus:ring-red-500' 
                                    : 'bg-indigo-600 hover:bg-indigo-700 focus:ring-indigo-500'
                                }`}
                            >
                                {isSubmitting ? (
                                    <span className="flex items-center gap-2">
                                        <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        Actualizando...
                                    </span>
                                ) : "Actualizar Estado"}
                            </button>
                        </Form>
                    </div>

                    <div className="bg-white dark:bg-gray-800 shadow sm:rounded-lg p-6">
                        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Cliente</h3>
                        <p className="text-sm text-gray-900 dark:text-white font-medium">{order.clienteNombre} {order.clienteApellido}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{order.clienteCorreo}</p>
                        <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                            <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-2">Dirección de Envío</h4>
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                                {order.direccionCalle} {order.direccionNumero}<br />
                                {order.direccionColonia}<br />
                                {order.direccionMunicipio}, {order.direccionEstado} {order.direccionCP}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
