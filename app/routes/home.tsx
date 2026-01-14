import { Link } from "react-router";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 dark:bg-gray-900 p-4">
      <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Bienvenido a Kiddle</h1>
      <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">La mejor app para el cuidado de tus mascotas.</p>
      <div className="flex gap-4">
        <Link
          to="/login"
          className="rounded-md bg-indigo-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
        >
          Iniciar Sesión
        </Link>
        <Link
          to="/register"
          className="rounded-md bg-white px-3.5 py-2.5 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50 dark:bg-gray-800 dark:text-white dark:ring-gray-700 dark:hover:bg-gray-700"
        >
          Registrarse
        </Link>
      </div>
    </div>
  );
}