import { useState } from "react";
import { Form, Link, Outlet, useLoaderData, redirect } from "react-router";
import { requireUserId } from "../../server/auth.server";
import { findUserById } from "../../server/user.server";

export async function loader({ request }: { request: Request }) {
  const userId = await requireUserId(request);

  if (userId instanceof Response) throw userId;
  const numericUserId = typeof userId === "string" ? Number(userId) : userId;
  const usuario = await findUserById(numericUserId);
  if (!usuario) throw redirect("/login");

  return  { usuario };
}

export default function ProtectedLayout() {
  useLoaderData<typeof loader>();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div>
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-100 dark:border-gray-700 sticky top-0 z-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
                <div className="shrink-0">
                    <Link to="/dashboard" className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
                        Kiddle
                    </Link>
                </div>

                <div className="hidden md:flex items-center space-x-8">
                    <nav className="flex space-x-8">
                        <Link 
                            to="/dashboard" 
                            className="font-medium text-gray-500 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white transition-colors"
                        >
                            Dashboard
                        </Link>
                        <Link 
                            to="/store" 
                            className="font-medium text-gray-500 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white transition-colors"
                        >
                            Tienda
                        </Link>
                        <Link 
                            to="/account" 
                            className="font-medium text-gray-500 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white transition-colors"
                        >
                            Mi Cuenta
                        </Link>
                    </nav>

                    <Form action="/logout" method="post">
                        <button 
                            type="submit"
                            className="px-3 py-1.5 text-sm font-medium text-gray-600 bg-gray-100 rounded-md hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600 transition-colors"
                        >
                            Cerrar Sesión
                        </button>
                    </Form>
                </div>

                <div className="flex md:hidden">
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        type="button"
                        className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500"
                        aria-controls="mobile-menu"
                        aria-expanded={isMenuOpen}
                    >
                        <span className="sr-only">Abrir menú principal</span>
                        {isMenuOpen ? (
                            <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        ) : (
                            <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        )}
                    </button>
                </div>
            </div>
        </div>

        {isMenuOpen && (
            <div className="absolute w-full bg-white dark:bg-gray-800 md:hidden shadow-lg" id="mobile-menu">
                <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                    <Link 
                        to="/dashboard" 
                        onClick={() => setIsMenuOpen(false)}
                        className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 dark:text-gray-300 dark:hover:text-white dark:hover:bg-gray-700"
                    >
                        Dashboard
                    </Link>
                    <Link 
                        to="/store" 
                        onClick={() => setIsMenuOpen(false)}
                        className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 dark:text-gray-300 dark:hover:text-white dark:hover:bg-gray-700"
                    >
                        Tienda
                    </Link>
                    <Link 
                        to="/account" 
                        onClick={() => setIsMenuOpen(false)}
                        className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 dark:text-gray-300 dark:hover:text-white dark:hover:bg-gray-700"
                    >
                        Mi Cuenta
                    </Link>
                    <div className="pt-4 pb-1 border-t border-gray-200 dark:border-gray-700">
                         <Form action="/logout" method="post">
                            <button 
                                type="submit"
                                className="w-full text-left block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 dark:text-gray-300 dark:hover:text-white dark:hover:bg-gray-700"
                            >
                                Cerrar Sesión
                            </button>
                        </Form>
                    </div>
                </div>
            </div>
        )}
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}