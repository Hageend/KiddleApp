import type { LoaderFunctionArgs } from "react-router";
import { Outlet, NavLink, useLoaderData } from "react-router";
import { requireUserId } from "../../server/auth.server";
import { findUserById } from "../../server/user.server";

type User = {
  id: number;
  nombre: string;
  correo: string;
  isAdmin: boolean;
};

export async function loader({ request }: LoaderFunctionArgs) {
  const userId = await requireUserId(request);
  if (typeof userId !== "number") return userId;
  const user = await findUserById(userId);

  const adminUser: User = {
    ...user!,
    isAdmin: user?.correo.includes("admin") || user?.id === 1,
  };

  return { user: adminUser };
}

const SidebarLink = ({ to, children, end }: { to: string; children: React.ReactNode; end?: boolean }) => (
  <NavLink
    to={to}
    end={end}
    className={({ isActive }) =>
      `flex items-center px-4 py-2.5 text-sm font-medium rounded-lg transition-colors ${
        isActive
          ? "bg-gray-700 text-white"
          : "text-gray-400 hover:bg-gray-800 hover:text-white"
      }`
    }
  >
    {children}
  </NavLink>
);

function AccessDeniedScreen() {
    return (
        <div className="flex items-center justify-center h-screen bg-gray-100 dark:bg-gray-900">
            <div className="text-center">
                <h1 className="text-4xl font-bold text-red-500">Acceso Denegado</h1>
                <p className="mt-4 text-gray-600 dark:text-gray-300">No tienes permiso para ver esta página.</p>
            </div>
        </div>
    );
}

export default function AdminLayout() {
  const { user } = useLoaderData<typeof loader>();

  if (!user.isAdmin) {
      return <AccessDeniedScreen />;
  }

  return (
    <div className="flex h-screen bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200">
      <aside className="w-64 shrink-0 bg-gray-900 text-white flex flex-col">
        <div className="h-16 flex items-center justify-center text-2xl font-bold border-b border-gray-800">
          Kiddle<span className="text-indigo-400">Admin</span>
        </div>
        <nav className="flex-1 px-4 py-6 space-y-2">
          <SidebarLink to="/admin" end>Panel</SidebarLink>
          <SidebarLink to="/admin/products">Productos</SidebarLink>
          <SidebarLink to="/admin/orders">Pedidos</SidebarLink>
          <SidebarLink to="/admin/customers">Clientes</SidebarLink>
        </nav>
      </aside>

      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800 dark:bg-indigo-900/50 dark:text-indigo-300">
              Admin
            </span>
            <div className="text-sm">
              <div className="font-medium text-gray-900 dark:text-white">{user.nombre}</div>
              <div className="text-xs text-gray-500 dark:text-gray-400">{user.correo}</div>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}