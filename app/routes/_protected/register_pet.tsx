import { useState, useMemo } from "react";
import { Form, useLoaderData, useActionData, Link, redirect } from "react-router";
import type { Route } from "../../routes/_protected/+types/register_pet";
import { requireUserId } from "../../../server/auth.server";
import { getBreeds, registerPet } from "../../../server/pets.server";

export async function loader({ request }: Route.LoaderArgs) {
  const userId = await requireUserId(request);
  if (typeof userId !== "number") return userId;
  const breeds = await getBreeds();
  return { breeds };
}

export async function action({ request }: Route.ActionArgs) {
  const userId = await requireUserId(request);
  if (typeof userId !== "number") return userId;
  const formData = await request.formData();

  const nombre = formData.get("nombre") as string;
  const especie = formData.get("especie") as "PERRO" | "GATO";
  const razaId = Number(formData.get("razaId"));
  const sexo = formData.get("sexo") as "MACHO" | "HEMBRA";
  const fechaNacimiento = formData.get("fechaNacimiento") as string;
  const pesoInicialKg = formData.get("pesoInicialKg") as string;
  const tamano = formData.get("tamano") as "PEQUENO" | "MEDIANO" | "GRANDE";
  const esterilizado = formData.get("esterilizado") === "on";
  
  const ruac = formData.get("ruac") as string;
  const microchip = formData.get("microchip") as string;
  const colorPrincipal = formData.get("colorPrincipal") as string;
  const colorSecundario = formData.get("colorSecundario") as string;
  const alturaCm = formData.get("alturaCm") as string;

  if (!nombre || !especie || !razaId || !sexo || !fechaNacimiento || !pesoInicialKg || !tamano) {
      return { error: "Por favor completa los campos obligatorios." };
  }

  try {
    await registerPet({
      nombre,
      especie,
      razaId,
      sexo,
      fechaNacimiento,
      pesoInicialKg,
      tamano,
      esterilizado,
      ruac: ruac || null,
      microchip: microchip || null,
      colorPrincipal: colorPrincipal || null,
      colorSecundario: colorSecundario || null,
      alturaCm: alturaCm || null,
      foto: null,
    }, userId);

    return redirect("/dashboard");
  } catch (error) {
    console.error(error);
    return { error: "Error al registrar la mascota. Verifique los datos." };
  }
}

export default function RegisterPet() {
    const { breeds } = useLoaderData<typeof loader>();
    const actionData = useActionData<typeof action>();
    const [selectedSpecies, setSelectedSpecies] = useState<string>("PERRO");

    const filteredBreeds = useMemo(() => {
        return breeds.filter((breed) => breed.especie === selectedSpecies);
    }, [breeds, selectedSpecies]);

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white">Registrar Mascota</h2>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                Añade a tu compañero para comenzar a monitorear su salud.
              </p>
            </div>
    
            <div className="bg-white dark:bg-gray-800 py-8 px-4 shadow-sm sm:rounded-lg sm:px-10 border border-gray-200 dark:border-gray-700">
              <Form method="post" className="space-y-6">
                {actionData?.error && (
                  <div className="bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-300 p-4 rounded-md text-sm">
                    {actionData.error}
                  </div>
                )}
    
                <div>
                    <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4 border-b pb-2 border-gray-200 dark:border-gray-700">Información Básica</h3>
                    <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
                        <div className="sm:col-span-3">
                            <label htmlFor="nombre" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Nombre *</label>
                            <div className="mt-1">
                                <input type="text" name="nombre" id="nombre" required className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-md p-2 border" />
                            </div>
                        </div>
    
                        <div className="sm:col-span-3">
                            <label htmlFor="especie" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Especie *</label>
                            <div className="mt-1">
                                <select 
                                    id="especie" 
                                    name="especie" 
                                    required 
                                    className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-md p-2 border"
                                    value={selectedSpecies}
                                    onChange={(e) => setSelectedSpecies(e.target.value)}
                                >
                                    <option value="PERRO">Perro</option>
                                    <option value="GATO">Gato</option>
                                </select>
                            </div>
                        </div>
    
                        <div className="sm:col-span-3">
                            <label htmlFor="razaId" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Raza *</label>
                            <div className="mt-1">
                                <select id="razaId" name="razaId" required key={selectedSpecies} className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-md p-2 border">
                                    <option value="">Selecciona una raza</option>
                                    {filteredBreeds.map((breed: any) => (
                                        <option key={breed.id} value={breed.id}>{breed.nombre}</option>
                                    ))}
                                </select>
                            </div>
                        </div>
    
                        <div className="sm:col-span-3">
                            <label htmlFor="sexo" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Sexo *</label>
                            <div className="mt-1">
                                <select id="sexo" name="sexo" required className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-md p-2 border">
                                    <option value="MACHO">Macho</option>
                                    <option value="HEMBRA">Hembra</option>
                                </select>
                            </div>
                        </div>
    
                        <div className="sm:col-span-3">
                            <label htmlFor="fechaNacimiento" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Fecha de Nacimiento *</label>
                            <div className="mt-1">
                                <input type="date" name="fechaNacimiento" id="fechaNacimiento" required className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-md p-2 border" />
                            </div>
                        </div>
                    </div>
                </div>
    
                <div className="pt-4">
                    <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4 border-b pb-2 border-gray-200 dark:border-gray-700">Características Físicas</h3>
                    <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
                        <div className="sm:col-span-2">
                            <label htmlFor="pesoInicialKg" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Peso (kg) *</label>
                            <div className="mt-1">
                                <input type="number" step="0.01" name="pesoInicialKg" id="pesoInicialKg" required className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-md p-2 border" />
                            </div>
                        </div>
    
                        <div className="sm:col-span-2">
                            <label htmlFor="alturaCm" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Altura (cm)</label>
                            <div className="mt-1">
                                <input type="number" step="0.01" name="alturaCm" id="alturaCm" className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-md p-2 border" />
                            </div>
                        </div>
    
                        <div className="sm:col-span-2">
                            <label htmlFor="tamano" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Tamaño *</label>
                            <div className="mt-1">
                                <select id="tamano" name="tamano" required className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-md p-2 border">
                                    <option value="PEQUENO">Pequeño</option>
                                    <option value="MEDIANO">Mediano</option>
                                    <option value="GRANDE">Grande</option>
                                </select>
                            </div>
                        </div>
    
                        <div className="sm:col-span-3">
                            <label htmlFor="colorPrincipal" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Color Principal</label>
                            <div className="mt-1">
                                <input type="text" name="colorPrincipal" id="colorPrincipal" className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-md p-2 border" placeholder="Ej. Negro, Blanco" />
                            </div>
                        </div>
    
                        <div className="sm:col-span-3">
                            <label htmlFor="colorSecundario" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Color Secundario</label>
                            <div className="mt-1">
                                <input type="text" name="colorSecundario" id="colorSecundario" className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-md p-2 border" placeholder="Ej. Manchas marrones" />
                            </div>
                        </div>
                    </div>
                </div>
    
                <div className="pt-4">
                    <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4 border-b pb-2 border-gray-200 dark:border-gray-700">Identificación y Otros</h3>
                    <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
                        <div className="sm:col-span-3">
                            <label htmlFor="ruac" className="block text-sm font-medium text-gray-700 dark:text-gray-300">RUAC</label>
                            <div className="mt-1">
                                <input type="text" name="ruac" id="ruac" className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-md p-2 border" placeholder="Registro Único de Animales de Compañía" />
                            </div>
                        </div>
    
                        <div className="sm:col-span-3">
                            <label htmlFor="microchip" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Microchip</label>
                            <div className="mt-1">
                                <input type="text" name="microchip" id="microchip" className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-md p-2 border" />
                            </div>
                        </div>
    
                        <div className="sm:col-span-6">
                            <div className="flex items-start">
                                <div className="flex items-center h-5">
                                    <input id="esterilizado" name="esterilizado" type="checkbox" className="focus:ring-indigo-500 h-4 w-4 text-indigo-600 border-gray-300 rounded" />
                                </div>
                                <div className="ml-3 text-sm">
                                    <label htmlFor="esterilizado" className="font-medium text-gray-700 dark:text-gray-300">Esterilizado</label>
                                    <p className="text-gray-500 dark:text-gray-400">Marca esta casilla si tu mascota está esterilizada.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
    
                <div className="pt-5">
                  <div className="flex justify-end gap-3">
                    <Link to="/dashboard" className="bg-white dark:bg-gray-700 py-2 px-4 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                      Cancelar
                    </Link>
                    <button type="submit" className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                      Registrar Mascota
                    </button>
                  </div>
                </div>
              </Form>
            </div>
          </div>
        </div>
    );
}