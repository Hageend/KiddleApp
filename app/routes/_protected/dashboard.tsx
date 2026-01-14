import { useLoaderData, useRouteLoaderData, Link, Outlet, useNavigate, useFetcher } from "react-router";
import type { loader as protectedLoader } from "~/layouts/_protected";
import { requireUserId } from "../../../server/auth.server";
import { findPets } from "../../../server/user.server";
import { getDietPlan } from "../../../server/diet.server";
import { getFoodLogForDate, copyMealPlan, deleteFoodLogEntry } from "../../../server/food.server";
import type { ActionFunctionArgs, LoaderFunctionArgs } from "react-router";
import { useRef, useState, useEffect } from "react";

export async function loader({ request, params }: LoaderFunctionArgs) {
  const userId = await requireUserId(request);
  if (typeof userId !== "number") throw userId;

  const mascotas = await findPets(userId);

  if (mascotas.length === 0) {
    return { mascotas: [], plansMap: {}, foodLog: [], selectedPetId: null, selectedDate: new Date().toISOString().split('T')[0] };
  }

  const url = new URL(request.url);
  const petIdParam = url.searchParams.get("petId");
  const selectedPetId = petIdParam ? Number(petIdParam) : mascotas[0].id;
  const dateParam = url.searchParams.get("date");
  const today = new Date().toLocaleDateString('en-CA', { timeZone: 'America/Mexico_City' });
  const selectedDate = dateParam || today;
  
  const dietPlans = await Promise.all(
    mascotas.map(p => getDietPlan(p.id).catch(() => null))
  );
  const foodLog = await getFoodLogForDate(selectedPetId, selectedDate);
  
  const plansMap = mascotas.reduce((acc, pet, i) => ({ ...acc, [pet.id]: dietPlans[i] }), {} as Record<number, any>);

  return { mascotas, plansMap, foodLog, selectedPetId, selectedDate };
}

export async function action({ request }: ActionFunctionArgs) {
    const formData = await request.formData();
    const intent = formData.get("intent");

    if (intent === "paste_meal_plan") {
        const petId = Number(formData.get("petId"));
        const sourceDate = formData.get("sourceDate") as string;
        const targetDate = formData.get("targetDate") as string;
        
        if (petId && sourceDate && targetDate) {
            await copyMealPlan(petId, sourceDate, targetDate);
            return { success: true, intent: "paste_meal_plan" };
        }
    }

    if (intent === "delete_food_log") {
        const foodLogId = Number(formData.get("foodLogId"));
        const type = formData.get("type");
        if (foodLogId && (type === "product" || type === "manual")) {
            await deleteFoodLogEntry(foodLogId, type);
            return { success: true, intent: "delete_food_log" };
        }
    }
    return null;
}

export default function Dashboard() {
  const { usuario } = useRouteLoaderData("_protected") as Awaited<ReturnType<typeof protectedLoader>>;
  const { mascotas, plansMap, foodLog, selectedPetId, selectedDate } = useLoaderData<typeof loader>();
  const navigate = useNavigate();
  const fetcher = useFetcher();
  const dateInputRef = useRef<HTMLInputElement>(null);

  const [copiedDate, setCopiedDate] = useState<string | null>(null);
  const [toast, setToast] = useState<{ message: string; show: boolean }>({ message: '', show: false });

  useEffect(() => {
    if (fetcher.state === 'idle' && fetcher.data?.success) {
      if (fetcher.data.intent === 'paste_meal_plan') {
        setToast({ message: 'Menú pegado con éxito!', show: true });
        setCopiedDate(null);
      } else if (fetcher.data.intent === 'delete_food_log') {
        setToast({ message: 'Registro eliminado.', show: true });
      }
      
      const timer = setTimeout(() => {
        setToast({ message: '', show: false });
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [fetcher.state, fetcher.data]);
  
  const selectedPet = mascotas.find(p => p.id === selectedPetId);
  const currentPlan = selectedPetId ? plansMap[selectedPetId] : null;

  const petWeight = selectedPet ? Number(selectedPet.pesoInicialKg) : 0;
  const rer = petWeight > 0 ? 70 * Math.pow(petWeight, 0.75) : 0;

  const planCalories = currentPlan ? Number(currentPlan.caloriasTotales) : 0;
  const calorieGoal = planCalories > 0 ? planCalories : (rer || 900);
  const currentCalories = foodLog.reduce((sum, entry) => sum + (entry.calories || 0), 0);
  
  const tolerancePercentage = 0.10;
  const toleranceMargin = calorieGoal * tolerancePercentage;
  const maxAcceptable = calorieGoal + toleranceMargin;
  
  const isOverLimit = currentCalories > maxAcceptable;
  const isInTolerance = currentCalories > calorieGoal && currentCalories <= maxAcceptable;

  const maxGaugeValue = maxAcceptable;
  const percentage = Math.min((currentCalories / maxGaugeValue) * 100, 100);
  
  let progressColor = "#4f46e5";
  let statusText = "En Camino";
  let statusBadgeClass = "bg-emerald-100 text-emerald-600";

  if (isOverLimit) {
      progressColor = "#ef4444";
      statusText = "Límite Excedido";
      statusBadgeClass = "bg-red-100 text-red-600";
  } else if (isInTolerance) {
      progressColor = "#f59e0b";
      statusText = "En Tolerancia";
      statusBadgeClass = "bg-amber-100 text-amber-700";
  }

  const currentProtein = foodLog.reduce((sum, entry) => sum + (entry.protein || 0), 0);
  const currentFat = foodLog.reduce((sum, entry) => sum + (entry.fat || 0), 0);

  const proteinPercentage = currentPlan ? Number(currentPlan.proteinaTotal) : 25;
  const fatPercentage = currentPlan ? Number(currentPlan.grasaTotal) : 15;
  
  const proteinGoalGrams = (calorieGoal * (proteinPercentage / 100)) / 4;
  const fatGoalGrams = (calorieGoal * (fatPercentage / 100)) / 9;
  
  const radius = 80;
  const arcLength = Math.PI * radius;
  const strokeDashoffset = arcLength - (arcLength * percentage) / 100;

  const goalRatio = calorieGoal / maxGaugeValue;
  const goalAngle = Math.PI * (1 - goalRatio);
  const markerX1 = 100 + 72 * Math.cos(goalAngle);
  const markerY1 = 100 - 72 * Math.sin(goalAngle);
  const markerX2 = 100 + 88 * Math.cos(goalAngle);
  const markerY2 = 100 - 88 * Math.sin(goalAngle);

  const groupedFoodLog = foodLog.reduce((acc, log) => {
    const category = log.category || 'Snacks';
    if (!acc[category]) {
      acc[category] = { id: category, category, items: [] };
    }
    acc[category].items.push({ id: log.id, name: log.name, portion: log.portion, calories: log.calories || 0, protein: log.protein || 0, fat: log.fat || 0, type: log.type });
    return acc;
  }, {} as Record<string, { id: string; category: string; items: {id: number, name: string, portion: string, calories: number, protein: number, fat: number, type: 'product' | 'manual'}[] }>);

  const today = new Date().toLocaleDateString('en-CA', { timeZone: 'America/Mexico_City' });
  const isToday = selectedDate === today;
  
  const displayDateObj = new Date(selectedDate + 'T12:00:00');
  
  const formattedDate = displayDateObj.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  const formattedDateCapitalized = formattedDate.charAt(0).toUpperCase() + formattedDate.slice(1);

  let dayLabel = "Resumen Diario";
  if (currentPlan?.fechaCreacion) {
      const startDate = new Date(currentPlan.fechaCreacion + 'T12:00:00');
      const diffTime = displayDateObj.getTime() - startDate.getTime();
      const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
      
      if (diffDays >= 0) {
          dayLabel = `Día ${diffDays + 1} del Plan`;
      }
  }

  const changeDate = (days: number) => {
      const date = new Date(selectedDate + 'T12:00:00');
      date.setDate(date.getDate() + days);
      const newDateStr = date.toISOString().split('T')[0];
      navigate(`/dashboard?petId=${selectedPetId}&date=${newDateStr}`);
  };

  const handleCalendarClick = () => {
      dateInputRef.current?.showPicker();
  };

  if (mascotas.length === 0) {
    return (
        <div className="flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] p-8 text-center bg-gray-50 dark:bg-gray-900">
            <div className="bg-indigo-100 p-6 rounded-full mb-6">
                <span className="text-4xl">🐕</span>
            </div>
            <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-2">¡Bienvenido, {usuario.nombre}!</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-8 max-w-md">Aún no tienes mascotas registradas. Agrega a tu compañero para comenzar a cuidar su salud.</p>
            <Link to="/register_pet" className="px-8 py-4 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                Registrar mi primera mascota
            </Link>
        </div>
    );
  }

  return (
    <div className="flex flex-col md:flex-row min-h-[calc(100vh-4rem)] bg-gray-50 dark:bg-gray-900">
      <aside className="w-full md:w-24 bg-white dark:bg-gray-800 border-b md:border-b-0 md:border-r border-gray-200 dark:border-gray-700 flex md:flex-col items-center py-4 px-2 gap-4 overflow-x-auto md:overflow-y-auto md:overflow-x-hidden shrink-0 z-10">
        {mascotas.map((pet) => (
          <button
            key={pet.id}
            onClick={() => navigate(`/dashboard?petId=${pet.id}`)}
            className={`relative group flex flex-col items-center justify-center p-2 rounded-xl transition-all min-w-16 ${
              selectedPetId === pet.id 
                ? "bg-indigo-50 text-indigo-600 ring-2 ring-indigo-500 ring-offset-2 dark:bg-indigo-900/50 dark:text-indigo-300 dark:ring-offset-gray-800" 
                : "hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-500 dark:text-gray-400"
            }`}
          >
            <div className={`w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold shadow-sm ${
                selectedPetId === pet.id ? "bg-indigo-100 dark:bg-indigo-800" : "bg-gray-200 dark:bg-gray-700"
            }`}>
               {pet.nombre.charAt(0).toUpperCase()}
            </div>
            <span className="text-xs font-medium mt-1 truncate max-w-[60px]">{pet.nombre}</span>
          </button>
        ))}
        
        <Link to="/register_pet" className="flex flex-col items-center justify-center p-2 rounded-xl text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-indigo-600 transition-all min-w-16">
            <div className="w-12 h-12 rounded-full border-2 border-dashed border-gray-300 dark:border-gray-600 flex items-center justify-center">
                <span className="text-2xl">+</span>
            </div>
            <span className="text-xs font-medium mt-1">Añadir</span>
        </Link>
      </aside>

      <main className="flex-1 flex flex-col relative">
        <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4 flex items-center justify-between sticky top-0 z-10 shadow-sm">
            <button 
                onClick={() => changeDate(-1)}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full text-gray-500 dark:text-gray-400 transition-colors"
            >
                <span>&lt;</span>
            </button>
            <div 
                className="flex flex-col items-center relative group cursor-pointer"
                onClick={handleCalendarClick}
            >
                <h2 className="text-lg font-bold text-gray-800 dark:text-gray-100 flex items-center gap-2">
                    {dayLabel}
                </h2>
                <div className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400 font-medium group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    <span>{formattedDateCapitalized}</span>
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5">
                        <path fillRule="evenodd" d="M5.75 2a.75.75 0 01.75.75V4h7V2.75a.75.75 0 011.5 0V4h.25A2.75 2.75 0 0118 6.75v8.5A2.75 2.75 0 0115.25 18H4.75A2.75 2.75 0 012 15.25v-8.5A2.75 2.75 0 014.75 4H5V2.75A.75.75 0 015.75 2zm-1 5.5c-.69 0-1.25.56-1.25 1.25v6.5c0 .69.56 1.25 1.25 1.25h10.5c.69 0 1.25-.56 1.25-1.25v-6.5c0-.69-.56-1.25-1.25-1.25H4.75z" clipRule="evenodd" />
                    </svg>
                </div>
                <input 
                    ref={dateInputRef}
                    type="date" 
                    value={selectedDate}
                    onChange={(e) => {
                        if (e.target.value) navigate(`/dashboard?petId=${selectedPetId}&date=${e.target.value}`);
                    }}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
                />
            </div>
            <button 
                onClick={() => changeDate(1)}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full text-gray-500 dark:text-gray-400 transition-colors"
            >
                <span>&gt;</span>
            </button>
        </header>

        <div className="flex-1 p-4 md:p-8 pb-24 max-w-5xl mx-auto w-full space-y-8">
            
            <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 p-8 relative overflow-hidden">
                <div className="absolute top-4 right-4">
                    <div className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold ${statusBadgeClass}`}>
                        {statusText}
                    </div>
                </div>
                
                <h3 className="text-center text-gray-500 dark:text-gray-400 font-medium mb-6 uppercase tracking-wider text-xs">Ingesta Diaria de Calorías</h3>
                
                <div className="flex justify-center mb-2">
                    <div className="relative w-64 h-32">
                        <svg className="w-full h-full overflow-visible" viewBox="0 0 200 100">
                            <path d="M 20 100 A 80 80 0 0 1 180 100" fill="none" className="stroke-gray-100 dark:stroke-gray-700" strokeWidth="20" strokeLinecap="round" />
                            <path d="M 20 100 A 80 80 0 0 1 180 100" fill="none" stroke={progressColor} strokeWidth="20" strokeLinecap="round" strokeDasharray={arcLength} strokeDashoffset={strokeDashoffset} className="transition-all duration-1000 ease-out" />
                            
                            <line x1={markerX1} y1={markerY1} x2={markerX2} y2={markerY2} stroke="currentColor" className="text-gray-400 dark:text-gray-500 opacity-50" strokeWidth="2" strokeDasharray="2 2" />
                        </svg>
                        
                        <div className="absolute bottom-0 left-0 right-0 text-center translate-y-2">
                            <span className="text-4xl font-bold text-gray-900 dark:text-white" style={{ color: progressColor }}>{currentCalories.toFixed(0)}</span>
                            <span className="text-gray-400 text-sm font-medium block">/ {Number(calorieGoal).toFixed(0)} kcal</span>
                        </div>
                    </div>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-6">
                    <div>
                        <div className="flex justify-between text-xs mb-1">
                            <span className="font-bold text-gray-600 dark:text-gray-300">Proteína</span>
                            <span className="text-gray-500">{currentProtein.toFixed(0)} / {proteinGoalGrams.toFixed(0)}g</span>
                        </div>
                        <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
                            <div 
                                className="bg-blue-500 h-full rounded-full transition-all duration-500" 
                                style={{ width: `${Math.min((currentProtein / proteinGoalGrams) * 100, 100)}%` }}
                            ></div>
                        </div>
                    </div>
                    <div>
                        <div className="flex justify-between text-xs mb-1">
                            <span className="font-bold text-gray-600 dark:text-gray-300">Grasa</span>
                            <span className="text-gray-500">{currentFat.toFixed(0)} / {fatGoalGrams.toFixed(0)}g</span>
                        </div>
                        <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
                            <div 
                                className="bg-yellow-500 h-full rounded-full transition-all duration-500" 
                                style={{ width: `${Math.min((currentFat / fatGoalGrams) * 100, 100)}%` }}
                            ></div>
                        </div>
                    </div>
                </div>
            </div>

            {selectedPetId && !currentPlan && (
                <div className="bg-linear-to-r from-indigo-600 to-purple-600 rounded-2xl shadow-lg p-6 text-white flex flex-col sm:flex-row justify-between items-center gap-4">
                    <div>
                        <h3 className="text-lg font-bold mb-1 flex items-center gap-2">
                            <span>🥗</span> Plan de Nutrición Inteligente
                        </h3>
                        <p className="text-indigo-100 text-sm">
                            Genera una dieta personalizada basada en las necesidades de {selectedPet?.nombre}.
                        </p>
                    </div>
                    <Link 
                        to={`/pets/${selectedPetId}/diet/request`}
                        className="px-6 py-2 bg-white text-indigo-600 font-bold rounded-xl text-sm hover:bg-indigo-50 transition-colors shadow-sm whitespace-nowrap"
                    >
                        Solicitar Dieta
                    </Link>
                </div>
            )}
            
            {currentPlan && (
                <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-6">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="font-bold text-gray-900 dark:text-white flex items-center gap-2">
                            <span>📋</span> Plan Nutricional Activo
                        </h3>
                        <Link to={`/pets/${selectedPetId}/diet/request`} className="text-sm text-indigo-600 hover:underline">
                            Actualizar
                        </Link>
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                        <div className="bg-gray-50 dark:bg-gray-700 p-3 rounded-xl text-center">
                            <div className="text-xs text-gray-500 dark:text-gray-400 uppercase font-bold">Proteína</div>
                            <div className="text-lg font-bold text-indigo-600 dark:text-indigo-400">
                                {proteinGoalGrams.toFixed(0)}g
                                <span className="block text-xs font-normal text-gray-500 dark:text-gray-400">
                                    {Number(currentPlan.proteinaTotal || 0).toFixed(1)}%
                                </span>
                            </div>
                        </div>
                        <div className="bg-gray-50 dark:bg-gray-700 p-3 rounded-xl text-center">
                            <div className="text-xs text-gray-500 dark:text-gray-400 uppercase font-bold">Grasa</div>
                            <div className="text-lg font-bold text-indigo-600 dark:text-indigo-400">
                                {fatGoalGrams.toFixed(0)}g
                                <span className="block text-xs font-normal text-gray-500 dark:text-gray-400">
                                    {Number(currentPlan.grasaTotal || 0).toFixed(1)}%
                                </span>
                            </div>
                        </div>
                        <div className="bg-gray-50 dark:bg-gray-700 p-3 rounded-xl text-center">
                            <div className="text-xs text-gray-500 dark:text-gray-400 uppercase font-bold">Calorías</div>
                            <div className="text-lg font-bold text-indigo-600 dark:text-indigo-400">{Number(currentPlan.caloriasTotales).toFixed(0)}</div>
                            <span className="block text-xs font-normal text-gray-500 dark:text-gray-400">kcal/día</span>
                        </div>
                    </div>
                </div>
            )}

            <div className="space-y-6">
                <div className="flex items-center justify-between px-1 flex-wrap gap-2">
                    <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100">Registro de Comidas</h3>
                    <div className="flex items-center gap-2">
                        {copiedDate && copiedDate !== selectedDate ? (
                            <fetcher.Form method="post">
                                <input type="hidden" name="intent" value="paste_meal_plan" />
                                <input type="hidden" name="petId" value={selectedPetId ?? ""} />
                                <input type="hidden" name="sourceDate" value={copiedDate} />
                                <input type="hidden" name="targetDate" value={selectedDate} />
                                <button 
                                    type="submit"
                                    className="text-xs font-bold bg-indigo-100 text-indigo-700 px-3 py-1.5 rounded-lg hover:bg-indigo-200 transition-colors flex items-center gap-1"
                                >
                                    <span>📋</span> Pegar menú del {new Date(copiedDate).toLocaleDateString()}
                                </button>
                            </fetcher.Form>
                        ) : (
                            <button 
                                onClick={() => setCopiedDate(selectedDate)}
                                className="text-xs font-medium text-gray-500 hover:text-indigo-600 dark:text-gray-400 transition-colors"
                                title="Copiar menú de hoy"
                            >
                                {copiedDate === selectedDate ? "Copiado ✓" : "Copiar Día"}
                            </button>
                        )}
                        <span className="text-sm font-medium text-gray-500 bg-gray-100 dark:bg-gray-700 dark:text-gray-300 px-2 py-1 rounded-md">{foodLog.length} ítems</span>
                    </div>
                </div>

                {Object.values(groupedFoodLog).map((meal) => (
                    <div key={meal.id} className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden hover:shadow-md transition-shadow">
                        <div className="bg-gray-50/50 dark:bg-gray-700/50 px-6 py-3 border-b border-gray-100 dark:border-gray-700 flex items-center gap-3">
                            <div className="p-1.5 bg-white dark:bg-gray-800 rounded-lg shadow-sm text-indigo-500">
                                <span>🍽️</span>
                            </div>
                            <h4 className="font-bold text-gray-700 dark:text-gray-200">{meal.category || 'Snacks'}</h4>
                        </div>
                        <div className="divide-y divide-gray-50 dark:divide-gray-700">
                            {meal.items.map((item) => (
                                <div key={item.id} className="px-6 py-4 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors group">
                                    <div>
                                        <p className="font-medium text-gray-900 dark:text-gray-100 group-hover:text-indigo-600 transition-colors">{item.name}</p>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">{item.portion || 'N/A'}</p>
                                    </div>
                                    <div className="flex items-center gap-2 sm:gap-4">
                                        <div className="text-right">
                                            <span className="font-bold text-gray-700 dark:text-gray-200">{item.calories.toFixed(0)}</span>
                                            <span className="text-xs text-gray-400 ml-1">kcal</span>
                                        </div>
                                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <Link to={`edit_food/${item.id}?date=${selectedDate}&type=${item.type}`} className="p-1.5 text-gray-400 hover:text-blue-600 rounded-md hover:bg-blue-100 dark:hover:bg-gray-700">
                                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor"><path d="M17.414 2.586a2 2 0 00-2.828 0L7 10.172V13h2.828l7.586-7.586a2 2 0 000-2.828z" /><path fillRule="evenodd" d="M2 6a2 2 0 012-2h4a1 1 0 010 2H4v10h10v-4a1 1 0 112 0v4a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" clipRule="evenodd" /></svg>
                                            </Link>
                                            <fetcher.Form method="post">
                                                <input type="hidden" name="intent" value="delete_food_log" />
                                                <input type="hidden" name="foodLogId" value={item.id} />
                                                <input type="hidden" name="type" value={item.type} />
                                                <button type="submit" className="p-1.5 text-gray-400 hover:text-red-600 rounded-md hover:bg-red-100 dark:hover:bg-gray-700">
                                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm4 0a1 1 0 012 0v6a1 1 0 11-2 0V8z" clipRule="evenodd" /></svg>
                                                </button>
                                            </fetcher.Form>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>

        <div className="fixed bottom-8 right-8">
            <Link to={`add_food?petId=${selectedPetId}&date=${selectedDate}`} className="group flex items-center justify-center w-14 h-14 bg-indigo-600 text-white rounded-full shadow-lg hover:bg-indigo-700 hover:scale-110 transition-all focus:outline-none focus:ring-4 focus:ring-indigo-300 z-50">
                <span className="text-3xl font-light">+</span>
                <span className="absolute right-full mr-4 bg-gray-900 text-white text-xs font-bold px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-xl translate-x-2 group-hover:translate-x-0">
                    Añadir Comida
                </span>
            </Link>
        </div>

        <div className="fixed bottom-24 right-8 z-40">
            <Link to={`/pet/${selectedPetId}`} className="group flex items-center justify-center w-12 h-12 bg-white dark:bg-gray-800 text-indigo-600 dark:text-indigo-400 rounded-full shadow-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500">
                <span className="text-2xl">🐾</span>
                <span className="absolute right-full mr-4 bg-gray-900 text-white text-xs font-bold px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-xl translate-x-2 group-hover:translate-x-0">
                    Ver Perfil
                </span>
            </Link>
        </div>

        <Outlet context={{ selectedPetId }} />

        {toast.show && (
            <div className="fixed bottom-20 right-8 bg-gray-900 text-white px-4 py-2 rounded-lg shadow-lg transition-opacity duration-300 z-50 flex items-center gap-2 animate-in fade-in slide-in-from-bottom-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-400" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="font-medium">{toast.message}</span>
            </div>
        )}
      </main>
    </div>
  );
}