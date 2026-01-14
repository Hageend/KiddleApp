import { useState } from "react";
import { useLoaderData, Form, redirect, useNavigation, useActionData, useNavigate, useSubmit } from "react-router";
import type { LoaderFunctionArgs, ActionFunctionArgs } from "react-router";
import { requireUserId } from "../../../server/auth.server";
import { createDietPlan, getPetDashboardData } from "../../../server/diet.server";

export async function loader({ request, params }: LoaderFunctionArgs) {
    await requireUserId(request);
    const petId = Number(params.petId);
    if (isNaN(petId)) throw redirect("/dashboard");
    const dashboardData = await getPetDashboardData(petId);
    const weightHistory = dashboardData.stats.weightHistory;
    const currentWeight = weightHistory.length > 0 
        ? weightHistory[weightHistory.length - 1].weight 
        : (Number(dashboardData.pet.pesoInicialKg) || 0);

    return { petId, currentWeight };
}

export async function action({ request, params }: ActionFunctionArgs) {
    const petId = Number(params.petId);
    if (isNaN(petId)) throw redirect("/dashboard");

    const formData = await request.formData();
    const dietRequestData = {
        idMascota: petId,
        objetivo: formData.get("objetivo") as 'MANTENIMIENTO' | 'BAJAR_PESO' | 'SUBIR_PESO',
        pesoActual: Number(formData.get("pesoActual")),
        alimentoPrincipal: formData.get("alimentoPrincipal") as string,
        cantidadDiaria: Number(formData.get("cantidadDiaria")),
        recibeSobras: formData.get("recibeSobras") === "true",
        tipoSobras: formData.get("tipoSobras") as string,
        cantidadSobras: Number(formData.get("cantidadSobras")),
        recibePremios: formData.get("recibePremios") === "true",
        tipoPremios: formData.get("tipoPremios") as string,
        cantidadPremios: Number(formData.get("cantidadPremios")),
        enfermedades: formData.get("enfermedades") as string,
        medicamentos: formData.get("medicamentos") as string,
        alergiasAlimento: formData.get("alergiasAlimento") as string,
        sintomasAlergia: formData.get("sintomasAlergia") as string,
        operaciones: JSON.parse(formData.get("operaciones") as string || "[]"),
    };

    try {
        const newDiet = await createDietPlan(petId, dietRequestData);
        return { success: true, diet: newDiet };
    } catch (error) {
        return { error: (error as Error).message };
    }
}

export default function HealthCheckupWizard() {
    const { petId, currentWeight } = useLoaderData<typeof loader>();
    const actionData = useActionData<typeof action>();
    const navigation = useNavigation();
    const navigate = useNavigate();
    const submit = useSubmit();
    
    const isSubmitting = navigation.state === "submitting";
    const [step, setStep] = useState(1);
    const [validationError, setValidationError] = useState<string | null>(null);
    const [formData, setFormData] = useState({
        objetivo: "MANTENIMIENTO",
        pesoActual: currentWeight || "",
        recibeSobras: false,
        tipoSobras: "",
        cantidadSobras: 1,
        recibePremios: false,
        tipoPremios: "",
        cantidadPremios: 1,
        alimentoPrincipal: "",
        cantidadDiaria: "",
        hasDiseases: false,
        enfermedades: "",
        hasMeds: false,
        medicamentos: "",
        hasAllergies: false,
        alergiasAlimento: "",
        sintomasAlergia: "",
        operaciones: [] as { id: number, tipo: string, fecha: string }[]
    });

    const updateForm = (key: string, value: any) => {
        setFormData(prev => ({ ...prev, [key]: value }));
        if (validationError) setValidationError(null);
    };

    const addSurgery = () => {
        setFormData(prev => ({
            ...prev,
            operaciones: [...prev.operaciones, { id: Date.now(), tipo: "", fecha: "" }]
        }));
    };

    const updateSurgery = (id: number, field: string, value: string) => {
        setFormData(prev => ({
            ...prev,
            operaciones: prev.operaciones.map(op => op.id === id ? { ...op, [field]: value } : op)
        }));
    };

    const removeSurgery = (id: number) => {
        setFormData(prev => ({
            ...prev,
            operaciones: prev.operaciones.filter(op => op.id !== id)
        }));
    };

    const handleFinalSubmit = () => {
        const data = new FormData();
        Object.entries(formData).forEach(([key, value]) => {
            if (key === 'operaciones') {
                data.append(key, JSON.stringify(value));
            } else {
                data.append(key, String(value));
            }
        });
        submit(data, { method: "post" });
    };

    const handleNext = () => {
        if (step === 1) {
            if (!formData.pesoActual) return setValidationError("El peso actual es obligatorio para el cálculo.");
            if (!formData.alimentoPrincipal.trim()) return setValidationError("El alimento principal es obligatorio.");
            if (!formData.cantidadDiaria) return setValidationError("La cantidad diaria es obligatoria.");
            if (formData.recibeSobras && !formData.tipoSobras.trim()) return setValidationError("Por favor especifica el tipo de sobras.");
            if (formData.recibePremios && !formData.tipoPremios.trim()) return setValidationError("Por favor especifica el tipo de premios.");
        }
        if (step === 2) {
            if (formData.hasDiseases && !formData.enfermedades.trim()) return setValidationError("Por favor describe las enfermedades.");
            if (formData.hasMeds && !formData.medicamentos.trim()) return setValidationError("Por favor indica los medicamentos.");
            if (formData.hasAllergies && !formData.alergiasAlimento.trim()) return setValidationError("Por favor indica las alergias.");
        }
        setValidationError(null);
        setStep(step + 1);
    };

    if (actionData?.success) {
        return (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-md">
                <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-md p-8 text-center animate-in zoom-in duration-300">
                    <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
                        <span className="text-4xl">🎉</span>
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">¡Plan Generado!</h2>
                    <p className="text-gray-500 dark:text-gray-400 mb-6">
                        Hemos creado una dieta personalizada de <strong>{Number(actionData.diet.caloriasTotales).toFixed(0)} kcal/día</strong>.
                    </p>
                    <div className="grid grid-cols-2 gap-4 mb-8">
                        <div className="bg-gray-50 dark:bg-gray-700 p-3 rounded-lg">
                            <div className="text-xs text-gray-500 dark:text-gray-400 uppercase">Proteína</div>
                            <div className="font-bold text-gray-900 dark:text-white">{actionData.diet.proteinaTotal}%</div>
                        </div>
                        <div className="bg-gray-50 dark:bg-gray-700 p-3 rounded-lg">
                            <div className="text-xs text-gray-500 dark:text-gray-400 uppercase">Grasa</div>
                            <div className="font-bold text-gray-900 dark:text-white">{actionData.diet.grasaTotal}%</div>
                        </div>
                    </div>
                    <button onClick={() => navigate("/dashboard")} className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition-colors">
                        Ver Plan Completo
                    </button>
                </div>
            </div>
        );
    }

    if (isSubmitting) {
        return (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-md">
                <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8 flex flex-col items-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mb-4"></div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">Generando Dieta...</h3>
                    <p className="text-sm text-gray-500">Analizando historial médico y hábitos.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="fixed inset-0 z-40 flex items-center justify-center p-4 bg-gray-900/50 backdrop-blur-sm overflow-y-auto">
            <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl w-full max-w-2xl flex flex-col max-h-[90vh] overflow-hidden">
                <div className="p-8 border-b border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 sticky top-0 z-10">
                    <div className="flex justify-between items-center mb-6">
                        <div>
                            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Chequeo de Salud</h2>
                            <p className="text-sm text-gray-500 dark:text-gray-400">Paso {step} de 3</p>
                        </div>
                        <button onClick={() => navigate("/dashboard")} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                        </button>
                    </div>
                    
                    <div className="relative h-2 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                        <div 
                            className="absolute top-0 left-0 h-full bg-indigo-600 transition-all duration-500 ease-out rounded-full" 
                            style={{ width: `${(step / 3) * 100}%` }}
                        ></div>
                    </div>
                    
                    <div className="flex justify-between mt-4 text-xs font-medium text-gray-400 dark:text-gray-500">
                        <span className={step >= 1 ? "text-indigo-600 dark:text-indigo-400" : ""}>Hábitos</span>
                        <span className={step >= 2 ? "text-indigo-600 dark:text-indigo-400" : ""}>Salud</span>
                        <span className={step >= 3 ? "text-indigo-600 dark:text-indigo-400" : ""}>Cirugías</span>
                    </div>

                    {(actionData?.error || validationError) && (
                        <div className="mt-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-800 text-red-600 dark:text-red-300 rounded-xl text-sm flex items-start gap-3 animate-in slide-in-from-top-2">
                            <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                            <div>
                                <span className="font-bold block mb-1">Atención</span>
                                {actionData?.error || validationError}
                            </div>
                        </div>
                    )}
                </div>

                <div className="p-8 overflow-y-auto flex-1 custom-scrollbar">
                    {step === 1 && (
                        <div className="space-y-8 animate-in slide-in-from-right duration-300 fade-in">
                            <div className="space-y-3">
                                <label className="block text-base font-semibold text-gray-900 dark:text-white">
                                    🎯 Objetivo de la Dieta
                                </label>
                                <div className="grid grid-cols-3 gap-3">
                                    {[
                                        { id: 'BAJAR_PESO', label: 'Bajar Peso', icon: '📉' },
                                        { id: 'MANTENIMIENTO', label: 'Mantener', icon: '⚖️' },
                                        { id: 'SUBIR_PESO', label: 'Subir Peso', icon: '📈' }
                                    ].map((opt) => (
                                        <button
                                            key={opt.id}
                                            type="button"
                                            onClick={() => updateForm('objetivo', opt.id)}
                                            className={`p-3 rounded-xl border text-sm font-medium transition-all flex flex-col items-center gap-2 ${formData.objetivo === opt.id ? 'border-indigo-600 bg-indigo-50 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300' : 'border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700'}`}
                                        >
                                            <span className="text-xl">{opt.icon}</span>
                                            {opt.label}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="space-y-3">
                                <label className="block text-base font-semibold text-gray-900 dark:text-white">
                                    ⚖️ Peso Actual (kg)
                                </label>
                                <input 
                                    type="number"
                                    step="0.1"
                                    value={formData.pesoActual}
                                    onChange={(e) => updateForm("pesoActual", e.target.value)}
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700/50 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                                    required
                                />
                                <p className="text-xs text-gray-500">Este peso se usará para calcular las calorías exactas.</p>
                            </div>

                            <div className="space-y-3">
                                <label className="block text-base font-semibold text-gray-900 dark:text-white">
                                    🥣 Alimento Principal Actual
                                </label>
                                <textarea 
                                    value={formData.alimentoPrincipal}
                                    onChange={(e) => updateForm("alimentoPrincipal", e.target.value)}
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700/50 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all resize-none" 
                                    placeholder="Ej. Croquetas Marca X..."
                                    rows={2}
                                    autoFocus
                                    required
                                />
                            </div>

                            <div className="space-y-3">
                                <label className="block text-base font-semibold text-gray-900 dark:text-white">
                                    ⚖️ Cantidad Diaria (gramos)
                                </label>
                                <input 
                                    type="number"
                                    value={formData.cantidadDiaria}
                                    onChange={(e) => updateForm("cantidadDiaria", e.target.value)}
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700/50 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                                    placeholder="Ej. 200"
                                    required
                                />
                            </div>
                            
                            <div className={`p-5 rounded-2xl border transition-all duration-200 ${formData.recibeSobras ? 'bg-indigo-50 border-indigo-200 dark:bg-indigo-900/20 dark:border-indigo-800' : 'bg-white border-gray-200 dark:bg-gray-800 dark:border-gray-700'}`}>
                                <div className="flex items-center justify-between cursor-pointer" onClick={() => updateForm("recibeSobras", !formData.recibeSobras)}>
                                    <div className="flex items-center gap-3">
                                        <span className="text-2xl">🍕</span>
                                        <span className="font-semibold text-gray-900 dark:text-white">¿Recibe sobras de comida?</span>
                                    </div>
                                    <div className={`w-12 h-6 rounded-full p-1 transition-colors duration-200 ease-in-out ${formData.recibeSobras ? 'bg-indigo-600' : 'bg-gray-300 dark:bg-gray-600'}`}>
                                        <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-200 ease-in-out ${formData.recibeSobras ? 'translate-x-6' : 'translate-x-0'}`}></div>
                                    </div>
                                </div>
                                
                                {formData.recibeSobras && (
                                    <div className="mt-4 pt-4 border-t border-indigo-100 dark:border-indigo-800/50 space-y-4 animate-in slide-in-from-top-2 fade-in">
                                        <div>
                                            <label className="block text-xs font-bold text-indigo-900 dark:text-indigo-300 uppercase tracking-wider mb-1.5">Tipo de sobras</label>
                                            <input 
                                                type="text" 
                                                placeholder="Ej. Pollo, Arroz, Pan..." 
                                                className="w-full px-4 py-2 rounded-lg border border-indigo-200 dark:border-indigo-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none"
                                                value={formData.tipoSobras}
                                                onChange={(e) => updateForm("tipoSobras", e.target.value)}
                                                required
                                            />
                                        </div>
                                        <div>
                                            <div className="flex justify-between mb-2">
                                                <label className="text-xs font-bold text-indigo-900 dark:text-indigo-300 uppercase tracking-wider">Frecuencia</label>
                                                <span className="text-xs font-medium text-indigo-600 dark:text-indigo-400 bg-indigo-100 dark:bg-indigo-900/50 px-2 py-0.5 rounded-full">
                                                    {formData.cantidadSobras}/10
                                                </span>
                                            </div>
                                            <input 
                                                type="range" min="1" max="10" 
                                                value={formData.cantidadSobras}
                                                onChange={(e) => updateForm("cantidadSobras", Number(e.target.value))}
                                                className="w-full h-2 bg-indigo-200 dark:bg-indigo-900 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                                            />
                                            <div className="flex justify-between text-[10px] text-indigo-400 mt-1">
                                                <span>Rara vez</span>
                                                <span>Muy frecuente</span>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>

                            <div className={`p-5 rounded-2xl border transition-all duration-200 ${formData.recibePremios ? 'bg-amber-50 border-amber-200 dark:bg-amber-900/20 dark:border-amber-800' : 'bg-white border-gray-200 dark:bg-gray-800 dark:border-gray-700'}`}>
                                <div className="flex items-center justify-between cursor-pointer" onClick={() => updateForm("recibePremios", !formData.recibePremios)}>
                                    <div className="flex items-center gap-3">
                                        <span className="text-2xl">🦴</span>
                                        <span className="font-semibold text-gray-900 dark:text-white">¿Recibe premios/treats?</span>
                                    </div>
                                    <div className={`w-12 h-6 rounded-full p-1 transition-colors duration-200 ease-in-out ${formData.recibePremios ? 'bg-amber-500' : 'bg-gray-300 dark:bg-gray-600'}`}>
                                        <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-200 ease-in-out ${formData.recibePremios ? 'translate-x-6' : 'translate-x-0'}`}></div>
                                    </div>
                                </div>
                                
                                {formData.recibePremios && (
                                    <div className="mt-4 pt-4 border-t border-amber-100 dark:border-amber-800/50 space-y-4 animate-in slide-in-from-top-2 fade-in">
                                        <div>
                                            <label className="block text-xs font-bold text-amber-900 dark:text-amber-300 uppercase tracking-wider mb-1.5">Tipo de premios</label>
                                            <input 
                                                type="text" 
                                                placeholder="Ej. Galletas, Huesos..." 
                                                className="w-full px-4 py-2 rounded-lg border border-amber-200 dark:border-amber-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-amber-500 outline-none"
                                                value={formData.tipoPremios}
                                                onChange={(e) => updateForm("tipoPremios", e.target.value)}
                                                required
                                            />
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {step === 2 && (
                        <div className="space-y-6 animate-in slide-in-from-right duration-300 fade-in">
                            {[
                                { id: "hasDiseases", label: "¿Enfermedades conocidas?", icon: "🏥", field: "enfermedades", placeholder: "Describe la enfermedad..." },
                                { id: "hasMeds", label: "¿Toma medicamentos?", icon: "💊", field: "medicamentos", placeholder: "Nombre y dosis..." },
                                { id: "hasAllergies", label: "¿Alergias alimentarias?", icon: "⚠️", field: "alergiasAlimento", placeholder: "Pollo, Res, Granos..." }
                            ].map((item) => (
                                <div key={item.id} className="border border-gray-200 dark:border-gray-700 rounded-2xl p-5 transition-all duration-200 bg-white dark:bg-gray-800">
                                    <div className="flex items-center justify-between mb-2">
                                        <div className="flex items-center gap-3">
                                            <span className="text-2xl">{item.icon}</span>
                                            <span className="font-semibold text-gray-900 dark:text-white">{item.label}</span>
                                        </div>
                                        <div className="flex bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
                                            <button 
                                                onClick={() => updateForm(item.id, false)}
                                                className={`px-4 py-1.5 text-xs font-medium rounded-md transition-all ${!formData[item.id as keyof typeof formData] ? 'bg-white dark:bg-gray-600 shadow-sm text-gray-900 dark:text-white' : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'}`}
                                            >No</button>
                                            <button 
                                                onClick={() => updateForm(item.id, true)}
                                                className={`px-4 py-1.5 text-xs font-medium rounded-md transition-all ${formData[item.id as keyof typeof formData] ? 'bg-indigo-600 text-white shadow-sm' : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'}`}
                                            >Sí</button>
                                        </div>
                                    </div>
                                    {formData[item.id as keyof typeof formData] && (
                                        <div className="mt-4 animate-in slide-in-from-top-2 fade-in">
                                            <textarea 
                                                className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all resize-none dark:bg-gray-800 dark:text-white"
                                                placeholder={item.placeholder}
                                                value={formData[item.field as keyof typeof formData] as string}
                                                onChange={(e) => updateForm(item.field, e.target.value)}
                                                rows={2}
                                                autoFocus
                                                required
                                            />
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}

                    {step === 3 && (
                        <div className="space-y-6 animate-in slide-in-from-right duration-300 fade-in">
                            <div className="text-center py-6 bg-gray-50 dark:bg-gray-800/50 rounded-2xl border border-gray-100 dark:border-gray-700">
                                <div className="w-16 h-16 bg-white dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm text-3xl">
                                    🩺
                                </div>
                                <h3 className="text-lg font-bold text-gray-900 dark:text-white">Historial Quirúrgico</h3>
                                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 max-w-xs mx-auto">
                                    Registra cualquier operación relevante para ajustar el plan nutricional.
                                </p>
                            </div>

                            <div className="space-y-3">
                                {formData.operaciones.map((op) => (
                                    <div key={op.id} className="flex flex-col sm:flex-row gap-3 items-start sm:items-center bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm animate-in slide-in-from-bottom-2">
                                        <div className="flex-1 w-full sm:w-auto">
                                            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1 block">Tipo de Cirugía</label>
                                            <input 
                                                type="text" 
                                                placeholder="Ej. Esterilización" 
                                                className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700/50 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none text-sm"
                                                value={op.tipo}
                                                onChange={(e) => updateSurgery(op.id, "tipo", e.target.value)}
                                            />
                                        </div>
                                        <div className="w-full sm:w-40">
                                            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1 block">Fecha</label>
                                            <input 
                                                type="date" 
                                                className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700/50 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none text-sm"
                                                value={op.fecha}
                                                onChange={(e) => updateSurgery(op.id, "fecha", e.target.value)}
                                            />
                                        </div>
                                        <button 
                                            onClick={() => removeSurgery(op.id)} 
                                            className="self-end sm:self-center p-2 text-red-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                                            title="Eliminar"
                                        >
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                                        </button>
                                    </div>
                                ))}
                            </div>

                            <button 
                                onClick={addSurgery}
                                className="w-full py-4 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-300 dark:hover:border-indigo-700 hover:bg-indigo-50 dark:hover:bg-indigo-900/10 transition-all flex items-center justify-center gap-2 font-medium"
                            >
                                <span className="text-xl font-light">+</span> Agregar Cirugía
                            </button>
                        </div>
                    )}
                </div>

                <div className="p-6 border-t border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50 flex justify-between items-center">
                    {step > 1 ? (
                        <button 
                            onClick={() => setStep(step - 1)} 
                            className="px-6 py-3 text-gray-600 dark:text-gray-300 font-medium hover:bg-white dark:hover:bg-gray-700 rounded-xl transition-all shadow-sm hover:shadow border border-transparent hover:border-gray-200 dark:hover:border-gray-600"
                        >
                            Atrás
                        </button>
                    ) : (
                        <div></div>
                    )}
                    
                    {step < 3 ? (
                        <button 
                            onClick={handleNext} 
                            className="px-8 py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-all shadow-lg hover:shadow-indigo-200 dark:hover:shadow-none transform active:scale-95 flex items-center gap-2"
                        >
                            Siguiente
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
                        </button>
                    ) : (
                        <button 
                            onClick={handleFinalSubmit} 
                            className="px-8 py-3 bg-emerald-600 text-white font-bold rounded-xl hover:bg-emerald-700 transition-all shadow-lg hover:shadow-emerald-200 dark:hover:shadow-none transform active:scale-95 flex items-center gap-2"
                        >
                            <span>✨</span> Generar Dieta
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}