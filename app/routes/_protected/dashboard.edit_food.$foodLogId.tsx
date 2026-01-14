import { Form, useLoaderData, redirect, useNavigate, useActionData, useOutletContext, useSearchParams } from "react-router";
import type { ActionFunctionArgs, LoaderFunctionArgs } from "react-router";
import { getFoodLogEntry, updateManualFoodLogEntry, updateProductFoodLogEntry } from "../../../server/food.server";
import { useState, useMemo } from "react";
import { calculateFoodMetrics } from "../../utils/food-calculations";

export async function loader({ request, params }: LoaderFunctionArgs) {
    const foodLogId = Number(params.foodLogId);
    const url = new URL(request.url);
    const type = url.searchParams.get("type") as 'product' | 'manual' | null;

    if (isNaN(foodLogId) || !type) {
        return redirect("/dashboard");
    }
    const foodEntry = await getFoodLogEntry(foodLogId, type);
    if (!foodEntry) {
        return redirect("/dashboard");
    }
    return { foodEntry };
}

export async function action({ request, params }: ActionFunctionArgs) {
    const foodLogId = Number(params.foodLogId);
    const formData = await request.formData();
    const petId = formData.get("petId") as string;
    const date = formData.get("date") as string;
    const productId = formData.get("productId");

    if (productId) {
        const quantity = Number(formData.get("cantidad"));
        const categoria = formData.get("categoria") as string;

        if (isNaN(quantity) || quantity <= 0) {
            return { error: "La cantidad debe ser mayor a 0." };
        }
        await updateProductFoodLogEntry(foodLogId, quantity, categoria);
    } else {
        const foodData = {
            nombre: formData.get("nombre") as string,
            calorias: Number(formData.get("calorias")),
            porcion: formData.get("porcion") as string,
            categoria: formData.get("categoria") as string,
            proteina: formData.get("proteina") ? Number(formData.get("proteina")) : undefined,
            grasa: formData.get("grasa") ? Number(formData.get("grasa")) : undefined,
        };
        if (!foodData.nombre || isNaN(foodData.calorias) || foodData.calorias < 0) {
            return { error: "El nombre y las calorías son obligatorios." };
        }
        await updateManualFoodLogEntry(foodLogId, foodData);
    }

    return redirect(`/dashboard?petId=${petId}&date=${date}`);
}

export default function EditFoodModal() {
    const { foodEntry } = useLoaderData<typeof loader>();
    const actionData = useActionData<typeof action>();
    const navigate = useNavigate();
    const { selectedPetId } = useOutletContext<{ selectedPetId: number | null }>();

    const [searchParams] = useSearchParams();
    const dateParam = searchParams.get("date") || new Date().toLocaleDateString('en-CA', { timeZone: 'America/Mexico_City' });

    const closeModal = () => navigate(-1);

    const { baseKcalPerGram, baseProteinPerGram, baseFatPerGram, initialGrams, name, isProduct, productId } = useMemo(() => {
        return calculateFoodMetrics(foodEntry);
    }, [foodEntry]);

    const canCalculate = baseKcalPerGram > 0 || baseProteinPerGram > 0 || baseFatPerGram > 0;

    const [grams, setGrams] = useState(initialGrams);

    const calculatedCalories = grams * baseKcalPerGram;
    const calculatedProtein = grams * baseProteinPerGram;
    const calculatedFat = grams * baseFatPerGram;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-gray-900/50 backdrop-blur-sm">
            <div 
                className="absolute inset-0" 
                onClick={closeModal}
            ></div>

            <div className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-xl w-full max-w-md overflow-hidden transform transition-all">
                <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">Editar Registro</h3>
                    <button onClick={closeModal} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 text-2xl leading-none">&times;</button>
                </div>
                
                <Form method="post" className="p-6 space-y-4">
                    <input type="hidden" name="petId" value={selectedPetId ?? ""} />
                    <input type="hidden" name="date" value={dateParam} />
                    
                    {isProduct ? (
                        <>
                            <input type="hidden" name="productId" value={productId ?? ""} />
                            <input type="hidden" name="cantidad" value={grams} />
                        </>
                    ) : canCalculate ? (
                        <>
                            <input type="hidden" name="nombre" value={name} />
                            <input type="hidden" name="calorias" value={calculatedCalories.toFixed(2)} />
                            <input type="hidden" name="porcion" value={`${grams} gramos`} />
                            <input type="hidden" name="proteina" value={calculatedProtein.toFixed(2)} />
                            <input type="hidden" name="grasa" value={calculatedFat.toFixed(2)} />
                        </>
                    ) : (
                        <>
                            <input type="hidden" name="nombre" value={name} />
                            <input type="hidden" name="proteina" value={Number(foodEntry.proteinaConsumida || 0)} />
                            <input type="hidden" name="grasa" value={Number(foodEntry.grasaConsumida || 0)} />
                        </>
                    )}

                    {actionData?.error && (
                        <p className="text-red-500 text-sm bg-red-50 dark:bg-red-900/20 p-2 rounded-md">{actionData.error}</p>
                    )}

                    <div>
                        <label htmlFor="nombre" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Alimento</label>
                        <p className="w-full px-3 py-2 bg-gray-100 dark:bg-gray-700 rounded-lg text-gray-800 dark:text-gray-200">{name}</p>
                    </div>

                    {canCalculate || isProduct ? (
                        <div className="space-y-4">
                            <div>
                                <label htmlFor="grams" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Cantidad</label>
                                <input 
                                    type="number" 
                                    id="grams" 
                                    required 
                                    autoFocus
                                    value={grams}
                                    onChange={(e) => setGrams(Number(e.target.value))}
                                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg" 
                                />
                            </div>
                            <div className="bg-indigo-50 dark:bg-indigo-900/20 p-3 rounded-lg border border-indigo-100 dark:border-indigo-800 space-y-2">
                                <div className="flex justify-between items-center">
                                    <span className="text-sm font-bold text-indigo-900 dark:text-indigo-200">Calorías calculadas:</span>
                                    <span className="text-lg font-bold text-indigo-600 dark:text-indigo-400">{calculatedCalories.toFixed(0)} kcal</span>
                                </div>
                                <div className="flex justify-around text-xs text-gray-600 dark:text-gray-300">
                                    <span className="flex items-center gap-1">
                                        <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                                        Prot: {calculatedProtein.toFixed(1)}g
                                    </span>
                                    <span className="flex items-center gap-1">
                                        <span className="w-2 h-2 rounded-full bg-yellow-500"></span>
                                        Grasa: {calculatedFat.toFixed(1)}g
                                    </span>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label htmlFor="calorias" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Calorías</label>
                                    <input 
                                        type="number" 
                                        name="calorias" 
                                        defaultValue={Math.round(foodEntry.caloriasConsumidas || 0)} 
                                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white" 
                                        required 
                                    />
                                </div>
                                <div>
                                    <label htmlFor="porcion" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Porción</label>
                                    <input 
                                        type="text" 
                                        name="porcion" 
                                        defaultValue={foodEntry.descripcionPorcion || ""} 
                                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white" 
                                    />
                                </div>
                            </div>
                        </div>
                    )}

                     <div>
                        <label htmlFor="categoria" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Momento del día</label>
                        <select name="categoria" id="categoria" defaultValue={foodEntry.horaAlimentacion || 'Snack'} className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg">
                            <option value="Desayuno">Desayuno</option>
                            <option value="Almuerzo">Almuerzo</option>
                            <option value="Cena">Cena</option>
                            <option value="Snack">Snack / Premio</option>
                        </select>
                    </div>

                    <div className="pt-4 flex gap-3">
                        <button type="button" onClick={closeModal} className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 font-medium rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                            Cancelar
                        </button>
                        <button type="submit" className="flex-1 px-4 py-2 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-700 shadow-md hover:shadow-lg transition-all">
                            Guardar Cambios
                        </button>
                    </div>
                </Form>
            </div>
        </div>
    );
}