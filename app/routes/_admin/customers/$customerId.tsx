import { useLoaderData, Link, redirect } from "react-router";
import type { LoaderFunctionArgs } from "react-router";
import { requireUserId } from "../../../../server/auth.server";
import { database } from "../../../../database/context";
import { clientes, pedidos, mascotas, razas } from "../../../../database/schema";
import { eq, desc } from "drizzle-orm";

export async function loader({ request, params }: LoaderFunctionArgs) {
    await requireUserId(request);
    const customerId = Number(params.customerId);
    if (isNaN(customerId)) throw redirect("/admin/customers");

    const db = database();

    const customer = await db.select().from(clientes).where(eq(clientes.id, customerId)).limit(1).then(res => res[0]);
    if (!customer) throw redirect("/admin/customers");

    const orders = await db.select().from(pedidos).where(eq(pedidos.clienteId, customerId)).orderBy(desc(pedidos.createdAt));
    
    const pets = await db.select({
        id: mascotas.id,
        nombre: mascotas.nombre,
        especie: mascotas.especie,
        raza: razas.nombre,
        edad: mascotas.fechaNacimiento
    })
    .from(mascotas)
    .leftJoin(razas, eq(mascotas.razaId, razas.id))
    .where(eq(mascotas.clienteId, customerId));

    return { customer, orders, pets };
}

export default function CustomerDetail() {
    const { customer, orders, pets } = useLoaderData<typeof loader>();

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Cliente: {customer.nombre} {customer.primerApellido}</h1>
                <Link to="/admin/customers" className="text-indigo-600 hover:text-indigo-800 dark:text-indigo-400">
                    &larr; Volver a Clientes
                </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="bg-white dark:bg-gray-800 shadow sm:rounded-lg p-6">
                    <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Información Personal</h3>
                    <dl className="space-y-2">
                        <div>
                            <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">Correo</dt>
                            <dd className="text-sm text-gray-900 dark:text-white">{customer.correo}</dd>
                        </div>
                        <div>
                            <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">Estado</dt>
                            <dd className="text-sm text-gray-900 dark:text-white">
                                <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full capitalize ${
                                    customer.estado === 'ACTIVO' 
                                    ? 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300' 
                                    : 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300'
                                }`}>
                                    {customer.estado.toLowerCase()}
                                </span>
                            </dd>
                        </div>
                        <div>
                            <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">Registrado</dt>
                            <dd className="text-sm text-gray-900 dark:text-white">{new Date(customer.createdAt).toLocaleDateString()}</dd>
                        </div>
                    </dl>
                </div>

                <div className="bg-white dark:bg-gray-800 shadow sm:rounded-lg p-6">
                    <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Mascotas ({pets.length})</h3>
                    <ul className="space-y-3">
                        {pets.map(pet => (
                            <li key={pet.id} className="flex items-center gap-3">
                                <span className="text-2xl">{pet.especie === 'PERRO' ? '🐶' : '🐱'}</span>
                                <div>
                                    <p className="text-sm font-medium text-gray-900 dark:text-white">{pet.nombre}</p>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">{pet.raza}</p>
                                </div>
                            </li>
                        ))}
                        {pets.length === 0 && <p className="text-sm text-gray-500">Sin mascotas registradas.</p>}
                    </ul>
                </div>

                <div className="bg-white dark:bg-gray-800 shadow sm:rounded-lg p-6">
                    <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Estadísticas</h3>
                    <dl className="grid grid-cols-2 gap-4">
                        <div>
                            <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Pedidos</dt>
                            <dd className="text-2xl font-bold text-gray-900 dark:text-white">{orders.length}</dd>
                        </div>
                        <div>
                            <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">Gasto Total</dt>
                            <dd className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
                                ${orders.reduce((acc, o) => acc + Number(o.total), 0).toFixed(0)}
                            </dd>
                        </div>
                    </dl>
                </div>
            </div>

            <div className="bg-white dark:bg-gray-800 shadow sm:rounded-lg overflow-hidden">
                <div className="px-4 py-5 sm:px-6 border-b border-gray-200 dark:border-gray-700">
                    <h3 className="text-lg leading-6 font-medium text-gray-900 dark:text-white">Historial de Pedidos</h3>
                </div>
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                        <thead className="bg-gray-50 dark:bg-gray-700/50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">ID</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Fecha</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Total</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Estado</th>
                                <th className="relative px-6 py-3"><span className="sr-only">Ver</span></th>
                            </tr>
                        </thead>
                        <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                            {orders.map((order) => (
                                <tr key={order.id}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-indigo-600 dark:text-indigo-400">#{order.id}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{new Date(order.createdAt).toLocaleDateString()}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">${Number(order.total).toFixed(2)}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full capitalize ${
                                            order.estado === 'ENTREGADO' ? 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300' :
                                            order.estado === 'CANCELADO' ? 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300' :
                                            'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300'
                                        }`}>
                                            {order.estado.toLowerCase()}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                        <Link to={`/admin/orders/${order.id}`} className="text-indigo-600 hover:text-indigo-900 dark:text-indigo-400 dark:hover:text-indigo-300">Ver</Link>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
