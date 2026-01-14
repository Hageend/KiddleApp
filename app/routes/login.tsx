import { Form, useNavigation, Link } from "react-router";
import type { Route } from "./+types/login"; 
import { login } from "../../server/auth.server";

export async function action({ request }: Route.ActionArgs) {
  const formData = await request.formData();
  const correo = formData.get("correo") as string;
  const password = formData.get("password") as string;

  if (!correo || !password) {
    return { error: "Faltan credenciales" };
  }

  const response = await login({ correo, password });

  if (!response) {
    return { error: "Correo o contraseña incorrectos" };
  }

  return response;
}

export default function Login({ actionData }: Route.ComponentProps) {
  const navigation = useNavigation();
  const isSubmitting = navigation.state === "submitting";

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 dark:bg-gray-900 p-4">
      <div className="w-full max-w-md space-y-8 bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg">
        <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white">
          Iniciar Sesión
        </h2>

        <Form method="post" className="mt-8 space-y-6">
          <div className="space-y-4">
            <input
              name="correo"
              type="email"
              placeholder="Correo electrónico"
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            />
            <input
              name="password"
              type="password"
              placeholder="Contraseña"
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            />
          </div>

          {actionData?.error && (
            <p className="text-red-500 text-sm text-center">{actionData.error}</p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-md transition-colors disabled:opacity-50"
          >
            {isSubmitting ? "Entrando..." : "Ingresar"}
          </button>
        </Form>
        
        <p className="text-center text-sm text-gray-600 dark:text-gray-400">
          ¿No tienes cuenta? <Link to="/register" className="text-blue-500 hover:underline">Regístrate aquí</Link>
        </p>
      </div>
    </div>
  );
}