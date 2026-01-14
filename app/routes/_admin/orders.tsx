import type { LoaderFunctionArgs } from "react-router";
import { useLoaderData, Link } from "react-router";
import { getAdminOrders } from "../../../server/admin.server";
import { requireUserId } from "../../../server/auth.server";

export async function loader({ request }: LoaderFunctionArgs) {
  const userId = await requireUserId(request);
  if (typeof userId !== "number") return userId;
  const orders = await getAdminOrders();
  return { orders };
}

function StatusBadge({ status }: { status: string }) {
    const baseClasses = "px-2 inline-flex text-xs leading-5 font-semibold rounded-full capitalize";
    let colorClasses = "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200";

    switch (status) {
        case 'ENTREGADO':
            colorClasses = "bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300";
            break;
        case 'ENVIADO':
            colorClasses = "bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300";
            break;
        case 'PENDIENTE':
        case 'CONFIRMADO':
            colorClasses = "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300";
            break;
        case 'CANCELADO':
            colorClasses = "bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300";
            break;
    }

    return <span className={`${baseClasses} ${colorClasses}`}>{status.toLowerCase().replace('_', ' ')}</span>;
}

export default function AdminOrders() {
  const { orders } = useLoaderData<typeof loader>();

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Pedidos</h1>
      <div className="bg-white dark:bg-gray-800 shadow sm:rounded-lg">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-gray-50 dark:bg-gray-700/50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">ID Pedido</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Cliente</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Fecha</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Total</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Estado</th>
                <th scope="col" className="relative px-6 py-3"><span className="sr-only">Acciones</span></th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {orders.map((order) => (
                <tr key={order.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-indigo-600 dark:text-indigo-400">#{order.id}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{order.clienteNombre} {order.clienteApellido}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{new Date(order.createdAt!).toLocaleDateString('es-MX', { year: 'numeric', month: 'long', day: 'numeric' })}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">${Number(order.total).toFixed(2)}</td>
                  <td className="px-6 py-4 whitespace-nowrap"><StatusBadge status={order.estado} /></td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium"><Link to={String(order.id)} className="text-indigo-600 hover:text-indigo-900 dark:text-indigo-400 dark:hover:text-indigo-300">Ver</Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}