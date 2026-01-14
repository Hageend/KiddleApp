import { useState, useEffect } from "react";
import { useLoaderData, Link, Form, redirect, useFetcher, data, useSearchParams } from "react-router";
import type { LoaderFunctionArgs, ActionFunctionArgs } from "react-router";
import { getPetDashboardData, updatePetProfile } from "../../../server/diet.server";
import { updateDailyWeight, getWeightForDate } from "../../../server/food.server";
import { requireUserId } from "../../../server/auth.server";
import { getCartSession, commitCartSession } from "../../../server/cart.server";

export async function loader({ request, params }: LoaderFunctionArgs) {
    await requireUserId(request);
    const petId = Number(params.petId);
    
    if (isNaN(petId)) {
        throw redirect("/account");
    }

    try {
        const url = new URL(request.url);
        const startDate = url.searchParams.get("startDate") || undefined;
        const endDate = url.searchParams.get("endDate") || undefined;

        const data = await getPetDashboardData(petId, startDate, endDate);
        
        const calculateAge = (dob: string | null) => {
            if (!dob) return 0;
            const birth = new Date(dob);
            const now = new Date();
            let age = now.getFullYear() - birth.getFullYear();
            if (now.getMonth() < birth.getMonth() || (now.getMonth() === birth.getMonth() && now.getDate() < birth.getDate())) age--;
            return age;
        };
        const age = calculateAge(data.pet.fechaNacimiento);
        
        const weightHistory = data.stats.weightHistory || [];
        const currentWeight = weightHistory.length > 0 
            ? Number(weightHistory[weightHistory.length - 1].weight) 
            : (Number(data.pet.pesoInicialKg) || 0);

        const rer = currentWeight > 0 ? 70 * Math.pow(currentWeight, 0.75) : 0;

        return {
            pet: {
                id: data.pet.id,
                name: data.pet.nombre,
                breed: data.pet.raza?.nombre || "Mestizo",
                age: age,
                weight: currentWeight,
                goalWeight: currentWeight,
                status: data.isPlanActive ? "Dieta Activa" : (data.dietPlan.caloriesTotal > 0 ? "Sugerencia" : "Sin Plan"),
                avatar: "🐕",
            },
            stats: {
                calories: { 
                    current: data.stats.currentCalories, 
                    goal: rer > 0 ? rer : (data.dietPlan.caloriesTotal || 2000)
                },
                weightHistory: data.stats.weightHistory,
                recentActivity: data.stats.recentActivity
            },
            profile: {
                basic: { 
                    name: data.pet.nombre, 
                    breed: data.pet.raza?.nombre || "Mestizo", 
                    age: age, 
                    gender: data.pet.sexo || "Desconocido",
                    weight: data.pet.pesoInicialKg,
                    height: data.pet.alturaCm,
                    size: data.pet.tamano,
                    sterilized: data.pet.esterilizado,
                    birthDate: data.pet.fechaNacimiento
                },
                medical: { 
                    allergies: data.allergies?.map(a => a.descripcion).join(', ') || "Ninguna", 
                    conditions: data.health?.diagnostico || "Ninguna",
                    medications: data.health?.observaciones || "Ninguno",
                },
                habits: { 
                    treats: data.habits?.recibePremios ? "Sí" : "No", treatsType: data.habits?.tipoPremios,
                    scraps: data.habits?.recibeSobras ? "Sí" : "No", scrapsType: data.habits?.tipoSobras,
                    mainFood: data.habits?.alimentoPrincipal
                },
                operations: data.operations
            },
            dietPlan: data.dietPlan
        };
    } catch (error) {
        console.error("Error loading pet data:", error);
        throw redirect("/account");
    }
}

export async function action({ request, params }: ActionFunctionArgs) {
    const formData = await request.formData();
    const intent = formData.get("intent");

    if (intent === "add_to_cart") {
        const productId = Number(formData.get("productId"));
        const quantity = 1;
        
        const session = await getCartSession(request);
        const cart = session.get("cart") || [];
        
        const existingItemIndex = cart.findIndex((item: any) => item.productId === productId);
        if (existingItemIndex >= 0) {
            cart[existingItemIndex].quantity += quantity;
        } else {
            cart.push({ productId, quantity });
        }
        
        session.set("cart", cart);
        
        return data({ success: true }, { headers: { "Set-Cookie": await commitCartSession(session) } });
    }

    if (intent === "update_weight") {
        const petId = Number(params.petId);
        const weight = Number(formData.get("weight"));
        const date = formData.get("date") as string;
        const force = formData.get("force") === "true";

        if (!isNaN(weight) && weight > 0) {
            if (!force) {
                const existingWeight = await getWeightForDate(petId, date);
                if (existingWeight !== null) {
                    return { confirm: true, existingWeight, newWeight: weight, date };
                }
            }
            await updateDailyWeight(petId, weight, date);
            return { success: true };
        }
    }

    if (intent === "update_profile") {
        const petId = Number(params.petId);
        const esterilizado = formData.get("esterilizado") === "on";
        const enfermedades = formData.get("enfermedades") as string;
        const medicamentos = formData.get("medicamentos") as string;
        const alergiasAlimento = formData.get("alergiasAlimento") as string;
        const operaciones = JSON.parse(formData.get("operaciones") as string || "[]");

        await updatePetProfile(petId, {
            esterilizado, enfermedades, medicamentos, alergiasAlimento, operaciones
        });
        return { success: true, recommendDietUpdate: true };
    }

    return null;
}

export default function PetDetailView() {
    const { pet, stats, profile, dietPlan } = useLoaderData<typeof loader>();
    const [activeTab, setActiveTab] = useState("progress");

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4 md:p-8 pb-24">
            <div className="max-w-5xl mx-auto mb-8">
                <Link to="/account" className="inline-flex items-center text-sm text-gray-500 hover:text-indigo-600 mb-4 transition-colors">
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
                    Volver a Cuenta
                </Link>
                
                <div className="flex items-center gap-6">
                    <div className="w-20 h-20 bg-indigo-100 dark:bg-indigo-900/50 rounded-full flex items-center justify-center text-4xl shadow-sm border-4 border-white dark:border-gray-800">
                        {pet.avatar}
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                            {pet.name}
                            <span className={`px-3 py-1 text-xs font-bold rounded-full border ${pet.status === 'Dieta Activa' ? 'bg-green-100 text-green-700 border-green-200 dark:bg-green-900/30 dark:text-green-400 dark:border-green-900' : 'bg-yellow-100 text-yellow-700 border-yellow-200 dark:bg-yellow-900/30 dark:text-yellow-400 dark:border-yellow-900'}`}>
                                {pet.status}
                            </span>
                        </h1>
                        <p className="text-gray-500 dark:text-gray-400">{pet.breed} • {pet.age} años</p>
                    </div>
                </div>
            </div>

            <div className="max-w-5xl mx-auto">
                <div className="flex border-b border-gray-200 dark:border-gray-700 mb-6 overflow-x-auto">
                    <button
                        onClick={() => setActiveTab("progress")}
                        className={`flex items-center gap-2 px-6 py-3 border-b-2 font-medium text-sm transition-colors whitespace-nowrap ${
                            activeTab === "progress" 
                                ? "border-indigo-600 text-indigo-600 dark:text-indigo-400" 
                                : "border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                        }`}
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                        Progreso y Salud
                    </button>
                    <button
                        onClick={() => setActiveTab("profile")}
                        className={`flex items-center gap-2 px-6 py-3 border-b-2 font-medium text-sm transition-colors whitespace-nowrap ${
                            activeTab === "profile" 
                                ? "border-indigo-600 text-indigo-600 dark:text-indigo-400" 
                                : "border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                        }`}
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                        Perfil y Ajustes
                    </button>
                    <button
                        onClick={() => setActiveTab("diet")}
                        className={`flex items-center gap-2 px-6 py-3 border-b-2 font-medium text-sm transition-colors whitespace-nowrap ${
                            activeTab === "diet" 
                                ? "border-indigo-600 text-indigo-600 dark:text-indigo-400" 
                                : "border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                        }`}
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                        Plan de Dieta
                    </button>
                </div>

                <div className="animate-in fade-in slide-in-from-bottom-4 duration-300">
                    {activeTab === "progress" && <ProgressTab stats={stats} petId={pet.id} goalWeight={pet.goalWeight} />}
                    {activeTab === "profile" && <ProfileTab profile={profile} petId={pet.id} />}
                    {activeTab === "diet" && <DietTab diet={dietPlan} />}
                </div>
            </div>
        </div>
    );
}

function ProgressTab({ stats, petId, goalWeight = 0 }: { stats: any, petId: number, goalWeight?: number }) {
    const fetcher = useFetcher();
    const [searchParams, setSearchParams] = useSearchParams();
    const percentage = Math.min((stats.calories.current / stats.calories.goal) * 100, 100);
    const isOver = stats.calories.current > stats.calories.goal;
    const color = isOver ? "#ef4444" : "#10b981";
    const [isModalOpen, setIsModalOpen] = useState(false);
    
    const weights = stats.weightHistory.map((h: any) => h.weight);
    const allValues = [...weights, goalWeight];
    const minWeight = allValues.length ? Math.min(...allValues) * 0.95 : 0;
    const maxWeight = allValues.length ? Math.max(...allValues) * 1.05 : 10;
    const range = maxWeight - minWeight || 1;
    
    const chartPoints = stats.weightHistory.map((entry: any, i: number) => {
        const x = (i / (stats.weightHistory.length - 1 || 1)) * 100;
        const y = 100 - ((entry.weight - minWeight) / range) * 100;
        return `${x},${y}`;
    }).join(" ");

    const goalY = 100 - ((goalWeight - minWeight) / range) * 100;

    const startWeight = weights.length > 0 ? weights[0] : 0;
    const endWeight = weights.length > 0 ? weights[weights.length - 1] : 0;
    const trend = endWeight - startWeight;

    let trendColor = "text-blue-500";
    let trendBorder = "border-blue-500";
    let trendFill = "fill-blue-50 dark:fill-blue-900/20";

    if (weights.length > 1) {
        if (trend > 0) {
            trendColor = "text-rose-500";
            trendBorder = "border-rose-500";
            trendFill = "fill-rose-50 dark:fill-rose-900/20";
        } else if (trend < 0) {
            trendColor = "text-emerald-500";
            trendBorder = "border-emerald-500";
            trendFill = "fill-emerald-50 dark:fill-emerald-900/20";
        }
    }

    const setRange = (days: number) => {
        const end = new Date();
        const start = new Date();
        start.setDate(end.getDate() - days);
        setSearchParams(prev => {
            prev.set("startDate", start.toLocaleDateString('en-CA'));
            prev.set("endDate", end.toLocaleDateString('en-CA'));
            return prev;
        }, { preventScrollReset: true });
    };

    useEffect(() => {
        if (fetcher.state === "idle" && fetcher.data?.success) {
            setIsModalOpen(false);
        }
    }, [fetcher.state, fetcher.data]);

    return (
        <div className="grid grid-cols-1 gap-6">
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col">
                <h3 className="font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                    <svg className="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                    Calorías Diarias
                </h3>
                <div className="flex flex-col items-center justify-center py-4 flex-1">
                    <div className="relative w-64 h-32">
                        <svg className="w-full h-full overflow-visible" viewBox="0 0 200 100">
                            <path d="M 20 100 A 80 80 0 0 1 180 100" fill="none" className="stroke-gray-100 dark:stroke-gray-700" strokeWidth="20" strokeLinecap="round" />
                            <path d="M 20 100 A 80 80 0 0 1 180 100" fill="none" stroke={color} strokeWidth="20" strokeLinecap="round" strokeDasharray={Math.PI * 80} strokeDashoffset={Math.PI * 80 - (Math.PI * 80 * percentage) / 100} className="transition-all duration-1000 ease-out" />
                        </svg>
                        <div className="absolute bottom-0 left-0 right-0 text-center translate-y-4">
                            <span className="text-5xl font-bold text-gray-900 dark:text-white">{stats.calories.current}</span>
                            <span className="text-gray-400 text-sm block">/ {Number(stats.calories.goal).toFixed(0)} kcal</span>
                        </div>
                    </div>
                    <p className="mt-8 text-base text-gray-500 dark:text-gray-400 text-center">
                        {isOver ? "Has excedido el límite diario." : "¡Vas muy bien! Mantén el ritmo."}
                    </p>
                </div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-4">
                    <h3 className="font-bold text-gray-900 dark:text-white flex items-center gap-2">
                        <svg className={`w-5 h-5 ${trendColor}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
                        Historial de Peso
                    </h3>
                    <div className="flex bg-gray-100 dark:bg-gray-700 rounded-lg p-1 self-end sm:self-auto">
                        {[
                            { label: '1S', days: 7 },
                            { label: '1M', days: 30 },
                            { label: '3M', days: 90 }
                        ].map((opt) => (
                            <button
                                key={opt.label}
                                onClick={() => setRange(opt.days)}
                                className="px-3 py-1 text-xs font-medium rounded-md text-gray-600 dark:text-gray-300 hover:bg-white dark:hover:bg-gray-600 hover:shadow-sm transition-all focus:bg-white dark:focus:bg-gray-600 focus:shadow-sm"
                            >
                                {opt.label}
                            </button>
                        ))}
                    </div>
                </div>
                <div className="h-32 w-full relative mb-4 flex-1">
                    {stats.weightHistory.length > 0 ? (
                        <>
                            <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible" preserveAspectRatio="none">
                                <line x1="0" y1="0" x2="100" y2="0" stroke="currentColor" className="text-gray-100 dark:text-gray-700" strokeWidth="0.5" vectorEffect="non-scaling-stroke" />
                                <line x1="0" y1="50" x2="100" y2="50" stroke="currentColor" className="text-gray-100 dark:text-gray-700" strokeWidth="0.5" vectorEffect="non-scaling-stroke" />
                                <line x1="0" y1="100" x2="100" y2="100" stroke="currentColor" className="text-gray-100 dark:text-gray-700" strokeWidth="0.5" vectorEffect="non-scaling-stroke" />
                                
                                <line x1="0" y1={goalY} x2="100" y2={goalY} stroke="#10b981" strokeWidth="1" strokeDasharray="4 4" vectorEffect="non-scaling-stroke" />
                                <text x="100" y={goalY - 2} textAnchor="end" fontSize="4" fill="#10b981" className="font-bold">Meta: {goalWeight.toFixed(1)}kg</text>

                                <polygon points={`0,100 ${chartPoints} 100,100`} className={trendFill} />
                                
                                <polyline points={chartPoints} fill="none" stroke="currentColor" strokeWidth="2" className={trendColor} vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>

                            {stats.weightHistory.map((entry: any, i: number) => {
                                const x = (i / (stats.weightHistory.length - 1 || 1)) * 100;
                                const y = 100 - ((entry.weight - minWeight) / range) * 100;
                                return (
                                    <div 
                                        key={i}
                                        className={`absolute w-3 h-3 bg-white border-2 ${trendBorder} rounded-full hover:scale-150 hover:z-10 transition-transform cursor-pointer group`}
                                        style={{ left: `${x}%`, top: `${y}%`, transform: 'translate(-50%, -50%)' }}
                                    >
                                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-gray-900 text-white text-xs rounded px-2 py-1 opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap shadow-lg transition-opacity z-20">
                                            <span className="font-bold">{entry.weight}kg</span>
                                            <div className="text-[10px] opacity-70">{entry.date}</div>
                                            <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 border-4 border-transparent border-t-gray-900"></div>
                                        </div>
                                    </div>
                                );
                            })}
                        </>
                    ) : (
                        <div className="flex items-center justify-center h-full text-gray-400 text-sm">Sin datos registrados</div>
                    )}
                </div>
                <button 
                    onClick={() => setIsModalOpen(true)}
                    className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-colors shadow-md hover:shadow-lg flex items-center justify-center gap-2"
                >
                    <span>⚖️</span> Registrar Peso
                </button>
            </div>

            <div className="md:col-span-2 bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
                <h3 className="font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                    <svg className="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                    Actividad Reciente
                </h3>
                <div className="space-y-3">
                    {stats.recentActivity.map((activity: any) => (
                        <div key={activity.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/30 rounded-xl">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center text-lg shadow-sm">
                                    🍽️
                                </div>
                                <div>
                                    <p className="font-medium text-gray-900 dark:text-white">{activity.item}</p>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">{activity.date}</p>
                                </div>
                            </div>
                            <span className="font-bold text-gray-700 dark:text-gray-300">{activity.calories} kcal</span>
                        </div>
                    ))}
                </div>
            </div>

            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200" onClick={() => setIsModalOpen(false)}>
                    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden p-6 animate-in zoom-in-95 duration-200" onClick={e => e.stopPropagation()}>
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white">Registrar Peso</h3>
                            <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                            </button>
                        </div>
                        
                        {fetcher.data?.confirm ? (
                            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2">
                                <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-xl border border-yellow-100 dark:border-yellow-900/50">
                                    <p className="text-yellow-800 dark:text-yellow-200 text-sm font-medium mb-2">
                                        ⚠️ Ya existe un registro para esta fecha
                                    </p>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-500 dark:text-gray-400">Peso anterior:</span>
                                        <span className="font-bold text-gray-900 dark:text-white">{fetcher.data.existingWeight} kg</span>
                                    </div>
                                    <div className="flex justify-between text-sm mt-1">
                                        <span className="text-gray-500 dark:text-gray-400">Nuevo peso:</span>
                                        <span className="font-bold text-blue-600 dark:text-blue-400">{fetcher.data.newWeight} kg</span>
                                    </div>
                                </div>
                                <div className="flex gap-3">
                                    <button 
                                        onClick={() => setIsModalOpen(false)}
                                        className="flex-1 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 font-bold rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                                    >
                                        Cancelar
                                    </button>
                                    <button 
                                        onClick={() => {
                                            const formData = new FormData();
                                            formData.append("intent", "update_weight");
                                            formData.append("weight", fetcher.data.newWeight);
                                            formData.append("date", fetcher.data.date);
                                            formData.append("force", "true");
                                            fetcher.submit(formData, { method: "post" });
                                        }}
                                        className="flex-1 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-colors shadow-lg"
                                    >
                                        Sobrescribir
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <fetcher.Form method="post" className="space-y-6">
                                <input type="hidden" name="intent" value="update_weight" />
                                
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Fecha</label>
                                    <input 
                                        type="date" 
                                        name="date" 
                                        defaultValue={new Date().toLocaleDateString('en-CA')}
                                        max={new Date().toLocaleDateString('en-CA')}
                                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                                        required 
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">¿Cuál es el peso actual?</label>
                                    <div className="relative">
                                        <input 
                                            type="number" 
                                            step="0.01" 
                                            name="weight" 
                                            placeholder="0.00" 
                                            className="w-full pl-4 pr-12 py-3 border border-gray-300 dark:border-gray-600 rounded-xl dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none text-lg"
                                            required 
                                            autoFocus
                                        />
                                        <span className="absolute right-4 top-3.5 text-gray-500 dark:text-gray-400 font-medium">kg</span>
                                    </div>
                                </div>

                                <div className="pt-2">
                                    <button 
                                        type="submit" 
                                        className="w-full py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl disabled:opacity-70 disabled:cursor-not-allowed"
                                        disabled={fetcher.state !== "idle"}
                                    >
                                        {fetcher.state !== "idle" ? "Guardando..." : "Guardar Registro"}
                                    </button>
                                </div>
                            </fetcher.Form>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}

function ProfileTab({ profile, petId }: { profile: any, petId: number }) {
    const [isEditOpen, setIsEditOpen] = useState(false);
    const fetcher = useFetcher();
    const [operations, setOperations] = useState<{tipo: string, fecha: string}[]>([]);
    const [showToast, setShowToast] = useState(false);

    useEffect(() => {
        if (isEditOpen) {
            setOperations(profile.operations.map((op: any) => ({
                tipo: op.tipoOperacion || "",
                fecha: op.fecha || ""
            })));
        }
    }, [isEditOpen, profile]);

    useEffect(() => {
        if (fetcher.state === "idle" && fetcher.data?.success) {
            setIsEditOpen(false);
            if (fetcher.data.recommendDietUpdate) {
                setShowToast(true);
                setTimeout(() => setShowToast(false), 6000);
            }
        }
    }, [fetcher.state, fetcher.data]);

    return (
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden relative">
            <div className="px-6 pt-6 flex justify-between items-center">
                <h3 className="font-bold text-gray-900 dark:text-white text-lg">Detalles del Perfil</h3>
                <button onClick={() => setIsEditOpen(true)} className="text-sm font-medium text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 flex items-center gap-1 bg-indigo-50 dark:bg-indigo-900/20 px-3 py-1.5 rounded-lg transition-colors">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                    Editar
                </button>
            </div>
            <div className="p-6 space-y-6">
                <AccordionItem title="Información Básica" defaultOpen>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <InputGroup label="Nombre" value={profile.basic.name} />
                        <InputGroup label="Raza" value={profile.basic.breed} />
                        <InputGroup label="Edad" value={`${profile.basic.age} años`} />
                        <InputGroup label="Sexo" value={profile.basic.gender} />
                        <InputGroup label="Peso Inicial" value={profile.basic.weight ? `${profile.basic.weight} kg` : "N/A"} />
                        <InputGroup label="Altura" value={profile.basic.height ? `${profile.basic.height} cm` : "N/A"} />
                        <InputGroup label="Tamaño" value={profile.basic.size || "N/A"} />                        
                        <InputGroup label="Esterilizado" value={profile.basic.sterilized ? "Sí" : "No"} />
                        <InputGroup label="Fecha Nacimiento" value={profile.basic.birthDate || "N/A"} />
                    </div>
                </AccordionItem>

                <AccordionItem title="Historial Médico">
                    <div className="space-y-4">
                        <InputGroup label="Condiciones / Enfermedades" value={profile.medical.conditions} />
                        <InputGroup label="Medicamentos" value={profile.medical.medications} />
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <InputGroup label="Alergias" value={profile.medical.allergies} />
                        </div>
                    </div>
                </AccordionItem>

                <AccordionItem title="Cirugías y Operaciones">
                    {profile.operations && profile.operations.length > 0 ? (
                        <div className="space-y-3">
                            {profile.operations.map((op: any, i: number) => (
                                <div key={i} className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700/30 rounded-lg border border-gray-100 dark:border-gray-600">
                                    <span className="font-medium text-gray-900 dark:text-white">{op.tipoOperacion || "Operación"}</span>
                                    <span className="text-sm text-gray-500 dark:text-gray-400">{op.fecha || "Fecha desconocida"}</span>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-gray-500 dark:text-gray-400 text-sm italic">No hay cirugías registradas.</p>
                    )}
                </AccordionItem>

                <AccordionItem title="Hábitos Alimenticios">
                    <div className="space-y-4">
                        <InputGroup label="Alimento Principal" value={profile.habits.mainFood || "No especificado"} />
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-t border-gray-100 dark:border-gray-700 pt-4">
                            <div>
                                <h4 className="font-bold text-sm text-gray-700 dark:text-gray-300 mb-2">Premios</h4>
                                <InputGroup label="¿Recibe?" value={profile.habits.treats} />
                                {profile.habits.treats === "Sí" && (
                                    <div className="mt-2"><InputGroup label="Tipo" value={profile.habits.treatsType || "N/A"} /></div>
                                )}
                            </div>
                            <div>
                                <h4 className="font-bold text-sm text-gray-700 dark:text-gray-300 mb-2">Sobras</h4>
                                <InputGroup label="¿Recibe?" value={profile.habits.scraps} />
                                {profile.habits.scraps === "Sí" && (
                                    <div className="mt-2"><InputGroup label="Tipo" value={profile.habits.scrapsType || "N/A"} /></div>
                                )}
                            </div>
                        </div>
                    </div>
                </AccordionItem>
            </div>

            {showToast && (
                <div className="fixed bottom-24 left-1/2 -translate-x-1/2 bg-gray-900 text-white px-6 py-3 rounded-xl shadow-lg animate-in fade-in slide-in-from-bottom-4 z-50 flex items-center gap-4 w-max max-w-[90vw]">
                    <span className="text-sm">Perfil actualizado.</span>
                    <Link to={`/pets/${petId}/diet/request`} className="text-indigo-300 hover:text-indigo-200 font-bold text-sm underline whitespace-nowrap">
                        Reajustar Dieta
                    </Link>
                </div>
            )}

            {isEditOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={() => setIsEditOpen(false)}>
                    <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden p-8 animate-in zoom-in-95" onClick={e => e.stopPropagation()}>
                        <div className="flex justify-between items-start mb-6">
                            <div>
                                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Editar Perfil</h3>
                                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Actualiza la información de salud y actividad.</p>
                            </div>
                            <button onClick={() => setIsEditOpen(false)} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                            </button>
                        </div>

                        <fetcher.Form method="post" className="space-y-5">
                            <input type="hidden" name="intent" value="update_profile" />
                            <input type="hidden" name="operaciones" value={JSON.stringify(operations)} />
                            
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                <div className="flex items-end pb-1">
                                    <label className="flex items-center gap-3 p-2.5 w-full bg-gray-50 dark:bg-gray-700/50 border border-gray-200 dark:border-gray-600 rounded-xl cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                                        <div className="relative flex items-center">
                                            <input type="checkbox" name="esterilizado" defaultChecked={profile.basic.sterilized} className="peer h-5 w-5 cursor-pointer appearance-none rounded-md border border-gray-300 dark:border-gray-500 transition-all checked:border-indigo-500 checked:bg-indigo-500" />
                                            <svg className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white opacity-0 peer-checked:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
                                        </div>
                                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">¿Está Esterilizado?</span>
                                    </label>
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">🏥 Condiciones Médicas</label>
                                <textarea name="enfermedades" defaultValue={profile.medical.conditions !== "Ninguna" ? profile.medical.conditions : ""} className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700/50 border border-gray-200 dark:border-gray-600 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all resize-none" rows={2} placeholder="Ej. Diabetes, Artritis..." />
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">💊 Medicamentos</label>
                                <textarea name="medicamentos" defaultValue={profile.medical.medications !== "Ninguno" ? profile.medical.medications : ""} className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700/50 border border-gray-200 dark:border-gray-600 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all resize-none" rows={2} placeholder="Ej. Insulina 2u..." />
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                <div className="space-y-1.5">
                                    <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">⚠️ Alergias</label>
                                    <input type="text" name="alergiasAlimento" defaultValue={profile.medical.allergies !== "Ninguna" ? profile.medical.allergies : ""} className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-700/50 border border-gray-200 dark:border-gray-600 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all" placeholder="Ej. Pollo, Res..." />
                                </div>
                            </div>

                            <div className="space-y-3 pt-2 border-t border-gray-100 dark:border-gray-700">
                                <div className="flex justify-between items-center">
                                    <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">🏥 Cirugías</label>
                                    <button 
                                        type="button" 
                                        onClick={() => setOperations([...operations, {tipo: "", fecha: ""}])}
                                        className="text-xs font-bold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/20 px-2 py-1 rounded transition-colors"
                                    >
                                        + Agregar
                                    </button>
                                </div>
                                {operations.map((op, idx) => (
                                    <div key={idx} className="flex gap-2 items-start">
                                        <input 
                                            type="text" 
                                            placeholder="Tipo de operación" 
                                            value={op.tipo}
                                            onChange={e => {
                                                const newOps = [...operations];
                                                newOps[idx].tipo = e.target.value;
                                                setOperations(newOps);
                                            }}
                                            className="flex-1 px-3 py-2 bg-gray-50 dark:bg-gray-700/50 border border-gray-200 dark:border-gray-600 rounded-lg text-sm dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
                                        />
                                        <input 
                                            type="date" 
                                            value={op.fecha}
                                            onChange={e => {
                                                const newOps = [...operations];
                                                newOps[idx].fecha = e.target.value;
                                                setOperations(newOps);
                                            }}
                                            className="w-32 px-3 py-2 bg-gray-50 dark:bg-gray-700/50 border border-gray-200 dark:border-gray-600 rounded-lg text-sm dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
                                        />
                                        <button 
                                            type="button" 
                                            onClick={() => {
                                                const newOps = [...operations];
                                                newOps.splice(idx, 1);
                                                setOperations(newOps);
                                            }}
                                            className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                                        >
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                                        </button>
                                    </div>
                                ))}
                                {operations.length === 0 && (
                                    <p className="text-xs text-gray-400 italic">Sin cirugías registradas.</p>
                                )}
                            </div>

                            <div className="pt-6 flex gap-3">
                                <button type="button" onClick={() => setIsEditOpen(false)} className="flex-1 py-3 border border-gray-200 dark:border-gray-600 rounded-xl text-gray-700 dark:text-gray-300 font-bold hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">Cancelar</button>
                                <button type="submit" disabled={fetcher.state !== "idle"} className="flex-1 py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 shadow-lg shadow-indigo-200 dark:shadow-none transition-all disabled:opacity-70 transform active:scale-95">
                                    {fetcher.state !== "idle" ? "Guardando..." : "Guardar Cambios"}
                                </button>
                            </div>
                        </fetcher.Form>
                    </div>
                </div>
            )}
        </div>
    );
}

function DietTab({ diet }: { diet: any }) {
    const fetcher = useFetcher();
    return (
        <div className="space-y-6">
            <div className="bg-linear-to-r from-indigo-600 to-purple-600 rounded-2xl p-6 text-white shadow-lg">
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                    Resumen del Plan
                </h3>
                <div className="grid grid-cols-3 gap-4 text-center">
                    <div className="bg-white/10 rounded-xl p-3 backdrop-blur-sm">
                        <div className="text-2xl font-bold">{diet.caloriesTotal}</div>
                        <div className="text-xs opacity-80">kcal/día</div>
                    </div>
                    <div className="bg-white/10 rounded-xl p-3 backdrop-blur-sm">
                        <div className="text-2xl font-bold">{diet.proteinTotal}%</div>
                        <div className="text-xs opacity-80">Proteína</div>
                    </div>
                    <div className="bg-white/10 rounded-xl p-3 backdrop-blur-sm">
                        <div className="text-2xl font-bold">{diet.fatTotal}%</div>
                        <div className="text-xs opacity-80">Grasa</div>
                    </div>
                </div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-6">
                <h3 className="font-bold text-gray-900 dark:text-white mb-4">Alimentos Recomendados</h3>
                <div className="divide-y divide-gray-100 dark:divide-gray-700">
                    {diet.recommendedFoods.map((food: any, i: number) => (
                        <div key={i} className="py-3 flex justify-between items-center group">
                            <Link to={`/store/${food.id}`} className="flex items-center gap-3 hover:bg-gray-50 dark:hover:bg-gray-700/50 -mx-2 px-2 py-2 rounded-lg transition-colors flex-1 min-w-0">
                                <div className="w-10 h-10 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg flex items-center justify-center text-lg shrink-0">
                                    {food.type === 'Húmedo' ? '🥫' : '🍖'}
                                </div>
                                <div className="min-w-0">
                                    <p className="font-medium text-indigo-600 dark:text-indigo-400 group-hover:underline line-clamp-1">{food.name}</p>
                                    <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-2">
                                        <span className="font-bold text-gray-900 dark:text-gray-300">${Number(food.price).toFixed(2)}</span>
                                        <span>•</span>
                                        <span>{food.amount} diarios</span>
                                    </p>
                                </div>
                            </Link>
                            <div className="flex flex-col items-end gap-2 ml-2">
                                {i === 0 && diet.recommendedFoods.length > 1 && (
                                    <span className="text-[10px] font-bold text-green-600 bg-green-50 dark:bg-green-900/20 px-2 py-0.5 rounded-full">Mejor opción</span>
                                )}
                                <fetcher.Form method="post">
                                    <input type="hidden" name="intent" value="add_to_cart" />
                                    <input type="hidden" name="productId" value={food.id} />
                                    <button type="submit" className="p-2 bg-indigo-50 text-indigo-600 hover:bg-indigo-100 dark:bg-indigo-900/30 dark:text-indigo-400 dark:hover:bg-indigo-900/50 rounded-lg transition-colors" title="Agregar al carrito">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                                    </button>
                                </fetcher.Form>
                            </div>
                        </div>
                    ))}
                    {diet.recommendedFoods.length === 0 && (
                        <p className="text-gray-500 dark:text-gray-400 text-sm py-2 text-center">No hay alimentos asignados a este plan.</p>
                    )}
                </div>
            </div>
        </div>
    );
}

function AccordionItem({ title, children, defaultOpen = false }: { title: string, children: React.ReactNode, defaultOpen?: boolean }) {
    const [isOpen, setIsOpen] = useState(defaultOpen);

    return (
        <div className="border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden">
            <button 
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/30 hover:bg-gray-100 dark:hover:bg-gray-700/50 transition-colors text-left"
            >
                <span className="font-bold text-gray-900 dark:text-white">{title}</span>
                {isOpen ? (
                    <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 15l7-7 7 7" /></svg>
                ) : (
                    <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                )}
            </button>
            {isOpen && (
                <div className="p-4 bg-white dark:bg-gray-800 border-t border-gray-100 dark:border-gray-700 animate-in slide-in-from-top-2">
                    {children}
                </div>
            )}
        </div>
    );
}

function InputGroup({ label, value }: { label: string, value: string | number }) {
    return (
        <div>
            <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1 uppercase tracking-wider">{label}</label>
            <div className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/30 text-gray-900 dark:text-white">
                {value || "N/A"}
            </div>
        </div>
    );
} 