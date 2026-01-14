import type { LoaderFunctionArgs } from "react-router";
import { useLoaderData, Link } from "react-router";
import { requireUserId } from "../../../server/auth.server";
import { getAdminProducts, getAdminOrders, getAdminCustomers } from "../../../server/admin.server";

export async function loader({ request }: LoaderFunctionArgs) {
  await requireUserId(request);
  
  const [products, orders, customers] = await Promise.all([
    getAdminProducts(),
    getAdminOrders(),
    getAdminCustomers()
  ]);

  const pendingOrders = orders.filter(o => o.estado === 'PENDIENTE').length;

  return { 
    stats: {
      products: products.length,
      orders: orders.length,
      customers: customers.length,
      pendingOrders
    }
  };
}

export default function AdminDashboard() {
  const { stats } = useLoaderData<typeof loader>();

  const cards = [
    { name: 'Pedidos Totales', value: stats.orders },
    { name: 'Pedidos Pendientes', value: stats.pendingOrders },
    { name: 'Clientes', value: stats.customers },
    { name: 'Productos', value: stats.products },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Panel de Control</h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">Resumen general de la tienda.</p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <div key={card.name} className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
            <dt className="text-sm font-medium text-gray-500 dark:text-gray-400 truncate">{card.name}</dt>
            <dd className="mt-2 text-3xl font-semibold text-gray-900 dark:text-white">{card.value}</dd>
          </div>
        ))}
      </div>
    </div>
  );
}