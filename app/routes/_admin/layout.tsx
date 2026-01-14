import { Link, useLocation, Outlet, useLoaderData, NavLink } from "react-router";
import { requireUserId } from "../../../server/auth.server";
import { findUserById } from "../../../server/user.server";

const navigation = [
  { name: "Panel", href: "/admin", icon: "🏠" },
  { name: "Productos", href: "/admin/products", icon: "📦" },
  { name: "Pedidos", href: "/admin/orders", icon: "📋" },
  { name: "Clientes", href: "/admin/customers", icon: "👥" },
];

type User = {
  id: number;
  nombre: string;
  correo: string;
  isAdmin: boolean;
};

export async function loader({ request }: { request: Request }) {
  const userId = await requireUserId(request);
  if (typeof userId !== "number") return userId;
  const user = await findUserById(userId);

  const adminUser: User = {
    ...user!,
    isAdmin: user?.correo.includes("admin") || user?.id === 1,
  };

  return { user: adminUser };
}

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
  const location = useLocation();
  const pathSegments = location.pathname.split("/").filter(Boolean);

  if (!user.isAdmin) return <AccessDeniedScreen />;

  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="hidden md:flex md:w-64 md:flex-col">
        <div className="flex flex-col grow pt-5 pb-4 overflow-y-auto bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700">
          <div className="flex items-center shrink-0 px-4">
            <h1 className="text-xl font-bold text-gray-900 dark:text-white">Admin Kiddle</h1>
          </div>
          <div className="mt-5 grow flex flex-col">
            <nav className="flex-1 px-2 space-y-1">
              {navigation.map((item) => {
                const isActive = location.pathname === item.href || (item.href !== "/admin" && location.pathname.startsWith(item.href));
                return (
                  <NavLink
                    key={item.name}
                    to={item.href}
                    className={`group flex items-center px-2 py-2 text-sm font-medium rounded-md transition-colors ${
                      isActive
                        ? "bg-indigo-100 text-indigo-700 dark:bg-indigo-900 dark:text-indigo-200"
                        : "text-gray-600 hover:bg-gray-50 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-700 dark:hover:text-white"
                    }`}
                  >
                    <span className="mr-3">{item.icon}</span>
                    {item.name}
                  </NavLink>
                );
              })}
            </nav>
          </div>
        </div>
      </div>

      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 h-16 flex items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center">
            <nav className="flex" aria-label="Breadcrumb">
              <ol className="flex items-center space-x-2">
                {pathSegments.map((segment, index) => {
                  const isLast = index === pathSegments.length - 1;
                  const path = `/${pathSegments.slice(0, index + 1).join("/")}`;
                  return (
                    <li key={path} className="flex items-center">
                      {index > 0 && <span className="text-gray-400 mx-2">/</span>}
                      <Link
                        to={path}
                        className={`text-sm font-medium capitalize ${
                          isLast ? "text-gray-900 dark:text-white pointer-events-none" : "text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                        }`}
                      >
                        {segment}
                      </Link>
                    </li>
                  );
                })}
              </ol>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800 dark:bg-indigo-900/50 dark:text-indigo-300">
              Modo Admin
            </span>
            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <div className="text-sm font-medium text-gray-900 dark:text-white">{user.nombre}</div>
                <div className="text-xs text-gray-500 dark:text-gray-400">{user.correo}</div>
              </div>
              <div className="h-8 w-8 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold">
                {user.nombre.charAt(0)}
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 relative overflow-y-auto focus:outline-none">
          <Outlet />
        </main>
      </div>
    </div>
  );
}