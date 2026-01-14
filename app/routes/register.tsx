import { Form, Link, redirect, useActionData, useNavigation } from "react-router";
import type { Route } from "./+types/register";
import { registerUser, getUserId } from "../../server/auth.server";

export async function loader({ request }: Route.LoaderArgs) {
  const userId = await getUserId(request);
  if (userId) {
    return redirect("/dashboard");
  }
  return null;
}

export async function action({ request }: Route.ActionArgs) {
  const formData = await request.formData();
  
  const nombre = formData.get("nombre") as string;
  const primerApellido = formData.get("primerApellido") as string;
  const segundoApellido = formData.get("segundoApellido") as string;
  const correo = formData.get("correo") as string;
  const telefono = formData.get("telefono") as string;
  const password = formData.get("password") as string;
  const confirmPassword = formData.get("confirmPassword") as string;

  if (!nombre || !primerApellido || !correo || !password || !confirmPassword) {
    return { error: "Por favor, completa todos los campos obligatorios." };
  }

  if (password !== confirmPassword) {
    return { error: "Las contraseñas no coinciden." };
  }

  try {
    return await registerUser({
      nombre,
      primerApellido,
      segundoApellido: segundoApellido || null,
      correo,
      telefono: telefono || null,
      password,
    }); 
  } catch (error) {
    console.error("Error en registro:", error);
    return { error: "No se pudo registrar el usuario. Es posible que el correo ya esté en uso." };
  }
}

export default function Register() {
  const actionData = useActionData<typeof action>();
  const navigation = useNavigation();
  const isSubmitting = navigation.state === "submitting";

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 dark:bg-gray-900 p-4">
      <div className="w-full max-w-md space-y-8 bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg">
        <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white">
          Crea tu cuenta
        </h2>

        <Form method="post" className="mt-8 space-y-6">
          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <input id="nombre" name="nombre" type="text" required className="w-full px-3 py-2 border border-gray-300 rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white" placeholder="Nombre" />
              <input id="primerApellido" name="primerApellido" type="text" required className="w-full px-3 py-2 border border-gray-300 rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white" placeholder="Primer Apellido" />
            </div>

            <input id="segundoApellido" name="segundoApellido" type="text" className="w-full px-3 py-2 border border-gray-300 rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white" placeholder="Segundo Apellido (Opcional)" />

            <input id="telefono" name="telefono" type="tel" className="w-full px-3 py-2 border border-gray-300 rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white" placeholder="Teléfono (Opcional)" />

            <input id="correo" name="correo" type="email" autoComplete="email" required className="w-full px-3 py-2 border border-gray-300 rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white" placeholder="Correo electrónico" />

            <input id="password" name="password" type="password" autoComplete="new-password" required className="w-full px-3 py-2 border border-gray-300 rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white" placeholder="Contraseña" />

            <input id="confirmPassword" name="confirmPassword" type="password" autoComplete="new-password" required className="w-full px-3 py-2 border border-gray-300 rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white" placeholder="Confirmar Contraseña" />
          </div>

          {actionData?.error && (
            <p className="text-red-500 text-sm text-center">{actionData.error}</p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-md transition-colors disabled:opacity-50"
          >
            {isSubmitting ? "Registrando..." : "Registrarse"}
          </button>
        </Form>
        
        <p className="text-center text-sm text-gray-600 dark:text-gray-400">
          ¿Ya tienes una cuenta? <Link to="/login" className="text-blue-500 hover:underline">Inicia sesión aquí</Link>
        </p>
      </div>
    </div>
  );
}
