import { useState, useMemo, useEffect } from "react";
import { Form, useNavigate, redirect, useOutletContext, useLoaderData, useActionData, useFetcher, useSearchParams } from "react-router";
import { addManualFoodLogEntry, addProductFoodLogEntry, searchUSDAFoods } from "../../../server/food.server";
import { getProducts } from "../../../server/store.server";
import type { ActionFunctionArgs, LoaderFunctionArgs } from "react-router";

type Product = Awaited<ReturnType<typeof getProducts>>[0];
type USDAFood = Awaited<ReturnType<typeof searchUSDAFoods>>[0];

export async function loader({ request }: LoaderFunctionArgs) {
    const url = new URL(request.url);
    const query = url.searchParams.get("q");
    const petId = Number(url.searchParams.get("petId"));
    
    if (query) {
        return { products: [], usdaResults: await searchUSDAFoods(query, !isNaN(petId) ? petId : undefined) };
    }

    const products = await getProducts();
    return { products, usdaResults: [] };
}

export async function action({ request, params }: ActionFunctionArgs) {
    const formData = await request.formData();
    
    const petId = Number(formData.get("petId"));
    const foodType = formData.get("foodType");
    const categoria = formData.get("categoria") as string;
    const date = formData.get("date") as string;

    if (!petId) {
        return redirect("/dashboard");
    }

    try {
        if (foodType === 'manual' || foodType === 'usda') {
            const nombre = formData.get("nombre") as string;
            const calorias = Number(formData.get("calorias"));
            const porcion = formData.get("porcion") as string;
            const proteina = formData.get("proteina") ? Number(formData.get("proteina")) : undefined;
            const grasa = formData.get("grasa") ? Number(formData.get("grasa")) : undefined;

            if (!nombre || isNaN(calorias) || calorias <= 0) {
                return { error: "El nombre y las calorías (mayores a 0) son obligatorios." };
            }
            await addManualFoodLogEntry(petId, { nombre, calorias, categoria, porcion, proteina, grasa }, date);

        } else if (foodType === 'product') {
            const productId = Number(formData.get("productId"));
            const cantidad = Number(formData.get("cantidad"));

            if (isNaN(productId) || isNaN(cantidad) || cantidad <= 0) {
                return { error: "Debes seleccionar un producto e indicar una cantidad (mayor a 0)." };
            }
            await addProductFoodLogEntry(petId, { productId, cantidad, categoria }, date);
        }
    } catch (error) {
        console.error("Error al guardar la comida:", error);
        return { error: (error as Error).message };
    }

    return redirect(`/dashboard?petId=${petId}&date=${date}`);
}

export default function AddFoodModal() {
    const navigate = useNavigate();
    const { products } = useLoaderData<typeof loader>();
    const fetcher = useFetcher<{ usdaResults: USDAFood[] }>();
    const actionData = useActionData<typeof action>();
    const { selectedPetId } = useOutletContext<{ selectedPetId: number | null }>();
    
    const [searchParams] = useSearchParams();
    const dateParam = searchParams.get("date") || new Date().toLocaleDateString('en-CA', { timeZone: 'America/Mexico_City' });

    const [tab, setTab] = useState<'manual' | 'product'>('manual');
    const [searchTerm, setSearchTerm] = useState('');
    const [usdaSearchTerm, setUsdaSearchTerm] = useState('');
    const [selectedUSDA, setSelectedUSDA] = useState<USDAFood | null>(null);
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

    const closeModal = () => navigate(-1);

    const filteredProducts = useMemo(() => {
        if (!searchTerm) return [];
        return products.filter(p => 
            p.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.marca?.toLowerCase().includes(searchTerm.toLowerCase())
        ).slice(0-5);
    }, [searchTerm, products]);

    const handleSelectProduct = (product: Product) => {
        setSelectedProduct(product);
        setSearchTerm(product.nombre);
    };

    useEffect(() => {
        if (tab === 'manual' && usdaSearchTerm.length > 2) {
            const timeout = setTimeout(() => {
                const petIdParam = selectedPetId ? `&petId=${selectedPetId}` : '';
                fetcher.load(`/dashboard/add_food?q=${encodeURIComponent(usdaSearchTerm)}${petIdParam}`);
            }, 500);
            return () => clearTimeout(timeout);
        }
    }, [usdaSearchTerm, tab, selectedPetId]);

    const [gramsInput, setGramsInput] = useState<number>(100);
    const calculatedCalories = selectedUSDA ? (selectedUSDA.calories * gramsInput) / 100 : 0;
    const calculatedProtein = selectedUSDA ? (selectedUSDA.protein * gramsInput) / 100 : 0;
    const calculatedFat = selectedUSDA ? (selectedUSDA.fat * gramsInput) / 100 : 0;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-gray-900/50 backdrop-blur-sm">
            <div 
                className="absolute inset-0" 
                onClick={closeModal}
            ></div>

            <div className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-xl w-full max-w-md overflow-hidden transform transition-all">
                <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">Registrar Comida</h3>
                    <button onClick={closeModal} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 text-2xl leading-none">&times;</button>
                </div>
                
                <div className="flex border-b border-gray-200 dark:border-gray-700">
                    <button 
                        onClick={() => setTab('product')}
                        className={`flex-1 py-3 text-sm font-medium transition-colors ${tab === 'product' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-700'}`}
                    >
                        Producto
                    </button>
                    <button 
                        onClick={() => setTab('manual')}
                        className={`flex-1 py-3 text-sm font-medium transition-colors ${tab === 'manual' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-700'}`}
                    >
                        Manual (Búsqueda)
                    </button>
                </div>

                <Form method="post" className="p-6 space-y-4">
                    <input type="hidden" name="petId" value={selectedPetId ?? ""} />
                    <input type="hidden" name="foodType" value={tab === 'manual' ? 'usda' : tab} />
                    <input type="hidden" name="date" value={dateParam} />

                    {actionData?.error && (
                        <p className="text-red-500 text-sm text-center bg-red-50 dark:bg-red-900/20 p-2 rounded-md">{actionData.error}</p>
                    )}

                    {tab === 'manual' && (
                        <div className="space-y-4">
                            <div className="relative">
                                <label htmlFor="usda-search" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Buscar</label>
                                <input 
                                    type="text" 
                                    id="usda-search"
                                    value={usdaSearchTerm}
                                    onChange={(e) => { setUsdaSearchTerm(e.target.value); setSelectedUSDA(null); }}
                                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                                    placeholder="Ej. Pollo, Atun..."
                                    autoComplete="off"
                                />
                                {fetcher.state === "loading" && <div className="absolute right-3 top-9 text-xs text-gray-400">Buscando...</div>}
                                
                                {fetcher.data?.usdaResults && fetcher.data.usdaResults.length > 0 && !selectedUSDA && (
                                    <ul className="absolute z-10 w-full bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-md mt-1 shadow-lg max-h-40 overflow-y-auto">
                                        {fetcher.data.usdaResults.map(food => (
                                            <li 
                                                key={food.fdcId}
                                                onClick={() => { setSelectedUSDA(food); setUsdaSearchTerm(food.description); }}
                                                className="px-3 py-2 cursor-pointer hover:bg-indigo-50 dark:hover:bg-indigo-900/50 text-sm text-gray-800 dark:text-gray-200 border-b border-gray-100 dark:border-gray-600 last:border-0"
                                            >
                                                <div className="font-medium">{food.description}</div>
                                                <div className="text-xs text-gray-500">{food.calories} kcal / 100g</div>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>

                            {selectedUSDA && (
                                <div className="bg-indigo-50 dark:bg-indigo-900/20 p-3 rounded-lg border border-indigo-100 dark:border-indigo-800">
                                    <div className="flex justify-between items-center mb-2">
                                        <span className="text-sm font-bold text-indigo-900 dark:text-indigo-200">Calorías calculadas:</span>
                                        <span className="text-lg font-bold text-indigo-600 dark:text-indigo-400">{calculatedCalories.toFixed(0)} kcal</span>
                                    </div>
                                    
                                    <input type="hidden" name="nombre" value={selectedUSDA.description} />
                                    <input type="hidden" name="calorias" value={calculatedCalories.toFixed(2)} />
                                    <input type="hidden" name="porcion" value={`${gramsInput} gramos`} />
                                    <input type="hidden" name="proteina" value={calculatedProtein.toFixed(2)} />
                                    <input type="hidden" name="grasa" value={calculatedFat.toFixed(2)} />

                                    <div>
                                        <label htmlFor="grams-input" className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">Cantidad consumida (gramos)</label>
                                        <div className="flex items-center gap-2">
                                            <input 
                                                type="number" 
                                                id="grams-input"
                                                value={gramsInput}
                                                onChange={(e) => setGramsInput(Number(e.target.value))}
                                                className="w-full px-3 py-1.5 border border-gray-300 dark:border-gray-600 rounded-md text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                                            />
                                            <span className="text-sm text-gray-500">g</span>
                                        </div>
                                        <div className="mt-2 flex gap-4 text-xs text-gray-500 dark:text-gray-400">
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
                            )}
                        </div>
                    )}

                    {tab === 'product' && (
                        <div className="space-y-4">
                            <div className="relative">
                                <label htmlFor="product-search" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Buscar Producto</label>
                                <input 
                                    type="text" 
                                    id="product-search"
                                    value={searchTerm}
                                    onChange={(e) => { setSearchTerm(e.target.value); setSelectedProduct(null); }}
                                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                                    placeholder="Escribe para buscar..."
                                    autoComplete="off"
                                />
                                {filteredProducts.length > 0 && !selectedProduct && (
                                    <ul className="absolute z-10 w-full bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-md mt-1 shadow-lg max-h-40 overflow-y-auto">
                                        {filteredProducts.map(p => (
                                            <li 
                                                key={p.id}
                                                onClick={() => handleSelectProduct(p)}
                                                className="px-3 py-2 cursor-pointer hover:bg-indigo-50 dark:hover:bg-indigo-900/50 text-sm text-gray-800 dark:text-gray-200"
                                            >
                                                {p.nombre} <span className="text-xs text-gray-400">({p.marca})</span>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                            {selectedProduct && <input type="hidden" name="productId" value={selectedProduct.id} />}
                            <div>
                                <label htmlFor="cantidad" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Cantidad (gramos)</label>
                                <input 
                                    type="number" 
                                    name="cantidad" 
                                    id="cantidad" 
                                    required 
                                    disabled={!selectedProduct}
                                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white disabled:bg-gray-100 dark:disabled:bg-gray-700/50" 
                                    placeholder="0" 
                                />
                            </div>
                        </div>
                    )}

                    <div>
                        <label htmlFor="categoria" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Momento del día</label>
                        <select name="categoria" id="categoria" className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white">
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
                            Guardar
                        </button>
                    </div>
                </Form>
            </div>
        </div>
    );
}