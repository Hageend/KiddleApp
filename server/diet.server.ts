import { eq, and, desc, gte, lte, type SQL } from "drizzle-orm";
import { database } from "~/database/context";
import { 
    mascotas, 
    dietas, 
    dietaItems, 
    productos,
    mascotaOperaciones,
    mascotaCondiciones,
    alimentosConsumidos,
    razas,
    mascotaAlergias,
    mascotaPesoRegistros,
    veterinarios,
    alimentosConsumidosLibre
} from "../database/schema";

export type DietRequestData = {
    idMascota: number;
    objetivo: 'MANTENIMIENTO' | 'BAJAR_PESO' | 'SUBIR_PESO';
    pesoActual?: number;
    alimentoPrincipal: string;
    cantidadDiaria?: number;
    recibeSobras: boolean;
    tipoSobras?: string;
    cantidadSobras?: number;
    recibePremios: boolean;
    tipoPremios?: string;
    cantidadPremios?: number;
    enfermedades?: string;
    medicamentos?: string;
    alergiasAlimento?: string;
    sintomasAlergia?: string;
    operaciones: { tipo: string; fecha: string }[];
};

export async function getPetDietProfile(petId: number) {
    const db = database();
    const petHabits = null; 
    
    const petHealth = await db.select().from(mascotaCondiciones)
        .where(eq(mascotaCondiciones.mascotaId, petId))
        .limit(1)
        .then(res => res[0]);
    return { petHabits, petHealth };
}

function calculateMonths(dob: string | null) {
    if (!dob) return 0;
    const birth = new Date(dob);
    const now = new Date();
    let months = (now.getFullYear() - birth.getFullYear()) * 12;
    months -= birth.getMonth();
    months += now.getMonth();
    if (now.getDate() < birth.getDate()) months--;
    return Math.max(0, months);
}

async function findBestProductsForPet(db: any, pet: any, health: { alergiasAlimento?: string | null, enfermedades?: string | null } | null | undefined, limit: number = 1) {
    const candidateProducts = await db.select().from(productos)
        .where(eq(productos.especie, pet.especie));

    if (candidateProducts.length === 0) return [];

    const months = calculateMonths(pet.fechaNacimiento);
    const age = Math.floor(months / 12);
    const lifeStage = age < 1 ? "Cachorro" : (age >= 7 ? "Senior" : "Adulto");
    const size = pet.tamano || "MEDIANO";
    
    const allergies = (health?.alergiasAlimento || "").toLowerCase().split(',').map((s: string) => s.trim()).filter(Boolean);
    const healthIssues = (health?.enfermedades || "").toLowerCase();

    const scoredProducts = [];
    for (const prod of candidateProducts as any[]) {
        let score = 0;
        const prodText = `${prod.nombre} ${prod.saborPrincipal}`.toLowerCase();

        const hasAllergen = allergies.some((allergen: string) => prodText.includes(allergen));
        if (hasAllergen) continue;

        const prodLifeStage = (prod.edadRecomendada || "").toLowerCase();
        if (prodLifeStage.includes(lifeStage.toLowerCase()) || prodLifeStage.includes("todas")) {
            score += 20;
        } else {
            score -= 20;
        }

        const prodSize = (prod.tamanoRecomendado || "").toLowerCase();
        if (prodSize.includes(size.toLowerCase()) || prodSize.includes("todos") || prodSize.includes("estándar")) {
            score += 10;
        }

        if (healthIssues) {
            const keywords = ["renal", "urinario", "piel", "sensible", "peso", "digestivo", "articulaciones"];
            const prodConditions = (prod.descripcion || "").toLowerCase();
            if (keywords.some(kw => healthIssues.includes(kw) && (prodConditions.includes(kw) || prodText.includes(kw)))) {
                score += 40;
            }
        }

        if (Number(prod.proteinas || 0) > 0 && Number(prod.grasas || 0) > 0) {
            score += 50;
        }

        scoredProducts.push({ product: prod, score });
    }

    scoredProducts.sort((a, b) => b.score - a.score);
    let results = scoredProducts.map(p => p.product);

    if (results.length === 0) {
        const fallback = candidateProducts.find((p: any) => (p.nombre).toLowerCase().includes("hipoalergénico")) || candidateProducts[0];
        if (fallback) results.push(fallback);
    }

    return results.slice(0, limit);
}

export async function createDietPlan(petId: number, formData: DietRequestData) {
    const db = database();

    const petData = await db.select({
            mascota: mascotas,
            raza: razas
        })
        .from(mascotas)
        .innerJoin(razas, eq(mascotas.razaId, razas.id))
        .where(eq(mascotas.id, petId))
        .limit(1)
        .then(res => res[0] ? { ...res[0].mascota, raza: res[0].raza } : null);

    if (!petData) {
        throw new Error("Mascota no encontrada");
    }

    let weight = formData.pesoActual;

    if (!weight || weight <= 0) {
        const latestWeightRecord = await db.select()
            .from(mascotaPesoRegistros)
            .where(eq(mascotaPesoRegistros.mascotaId, petId))
            .orderBy(desc(mascotaPesoRegistros.createdAt))
            .limit(1)
            .then(res => res[0]);

        weight = latestWeightRecord ? Number(latestWeightRecord.pesoKg) : (Number(petData.pesoInicialKg) || 10);
    }
    
    if (formData.pesoActual && formData.pesoActual > 0) {
         await db.insert(mascotaPesoRegistros).values({
             mascotaId: petId,
             pesoKg: formData.pesoActual.toString(),
             metodoMedicion: 'Báscula (Plan Dieta)',
             contexto: 'Generación de Dieta'
         });
    }
    
    const months = calculateMonths(petData.fechaNacimiento);
    const isPuppy = months < 12;
    const species = petData.raza?.especie || 'PERRO';

    const rer = 70 * Math.pow(weight, 0.75);
    
    let factor = 1.2;
    
    if (species === 'GATO') {
        if (isPuppy) {
            if (months < 4) factor = 2.5;
            else if (months < 7) factor = 2.0;
            else factor = 1.4;
        } else {
            factor = petData.esterilizado ? 1.3 : 1.5;
        }
    } else {
        // PERRO
        if (isPuppy) {
            if (months < 4) factor = 3.0;
            else if (months < 6) factor = 2.5;
            else factor = 2.0;
        } else {
            factor = petData.esterilizado ? 1.7 : 1.9;
        }
    }

    if (formData.objetivo === 'BAJAR_PESO') {
        factor *= 0.85;
    } else if (formData.objetivo === 'SUBIR_PESO') {
        factor *= 1.15;
    }

    const targetCalories = Math.round((rer * factor) / 10) * 10;

    const healthData = { alergiasAlimento: formData.alergiasAlimento, enfermedades: formData.enfermedades };
    const suitableProducts = await findBestProductsForPet(db, petData, healthData, 1);

    if (suitableProducts.length === 0) {
        throw new Error("No se encontró un producto adecuado. Intente con menos restricciones.");
    }

    const vet = await db.select().from(veterinarios).limit(1).then(res => res[0]);
    let veterinarioId = vet?.id;

    return await db.transaction(async (tx) => {
        if (!veterinarioId) {
             const [newVet] = await tx.insert(veterinarios).values({
                 nombre: "Sistema",
                 primerApellido: "Kiddle",
                 cedulaProfesional: "000000",
                 especialidad: "General",
                 correo: "sistema@kiddle.com",
                 telefono: "0000000000"
             }).returning();
             veterinarioId = newVet.id;
        }

        await tx.delete(mascotaCondiciones).where(eq(mascotaCondiciones.mascotaId, petId));
        if (formData.enfermedades) {
            await tx.insert(mascotaCondiciones).values({
                mascotaId: petId,
                diagnostico: formData.enfermedades,
                observaciones: `Medicamentos: ${formData.medicamentos || 'Ninguno'}`,
                gravedad: 'MEDIA'
            });
        }

        await tx.delete(mascotaOperaciones).where(eq(mascotaOperaciones.mascotaId, petId));
        if (formData.operaciones && formData.operaciones.length > 0) {
            for (const op of formData.operaciones) {
                await tx.insert(mascotaOperaciones).values({
                    mascotaId: petId,
                    tipoOperacion: op.tipo,
                    fecha: op.fecha,
                });
            }
        }

        await tx.update(dietas)
            .set({ estado: 'COMPLETADA' })
            .where(eq(dietas.mascotaId, petId));
            
        const objetivoTexto = formData.objetivo === 'SUBIR_PESO' ? "Ganancia de peso controlada" : (formData.objetivo === 'BAJAR_PESO' ? "Pérdida de peso" : "Mantenimiento");

        const [newDiet] = await tx.insert(dietas).values({
            mascotaId: petId,
            veterinarioId: veterinarioId,
            fechaInicio: new Date().toISOString().split('T')[0],
            fechaFin: new Date(Date.now() + 30*24*60*60*1000).toISOString().split('T')[0],
            objetivos: objetivoTexto,
            estado: 'ACTIVA',
            comentarios: `Cálculo: Peso ${weight}kg | RER ${Math.round(rer)} | Factor ${factor.toFixed(2)} (${species}) | Meta ${targetCalories} kcal.`
        }).returning();

        let totalCalories = 0;
        let totalProteinGrams = 0;
        let totalFatGrams = 0;

        for (const prod of suitableProducts) {
            const p = Number(prod.proteinas || 0);
            const f = Number(prod.grasas || 0);
            const c = Number(prod.carbohidratos || 0);
            const kcalPer100g = (p * 4) + (f * 9) + (c * 4);
            const caloriesPerGram = kcalPer100g > 0 ? kcalPer100g / 100 : 4;

            const recommendedGrams = targetCalories / caloriesPerGram;
            const itemCalories = recommendedGrams * caloriesPerGram;
            
            const itemProteinGrams = recommendedGrams * (p / 100);
            const itemFatGrams = recommendedGrams * (f / 100);
            const itemCarbsGrams = recommendedGrams * (c / 100);
            const itemFiberGrams = recommendedGrams * (Number(prod.fibra || 0) / 100);

            await tx.insert(dietaItems).values({
                dietaId: newDiet.id,
                productoId: prod.id,
                cantidad: recommendedGrams.toFixed(2),
                frecuencia: 'DIARIA',
                orden: 1,
                calorias: itemCalories.toFixed(2),
                proteinas: prod.proteinas || '0',
                grasas: prod.grasas || '0',
                carbohidratos: prod.carbohidratos || '0',
                fibra: prod.fibra || '0'
            });

            totalCalories += itemCalories;
            totalProteinGrams += itemProteinGrams;
            totalFatGrams += itemFatGrams;
        }

        const proteinaTotal = totalCalories > 0 ? ((totalProteinGrams * 4) / totalCalories) * 100 : 0;
        const grasaTotal = totalCalories > 0 ? ((totalFatGrams * 9) / totalCalories) * 100 : 0;

        return {
            ...newDiet,
            caloriasTotales: totalCalories.toFixed(0),
            proteinaTotal: proteinaTotal.toFixed(1),
            grasaTotal: grasaTotal.toFixed(1)
        };
    });
}

export async function getDietPlan(petId: number) {
    const db = database();
    const activeDiet = await db.select().from(dietas)
        .where(and(eq(dietas.mascotaId, petId), eq(dietas.estado, 'ACTIVA')))
        .orderBy(desc(dietas.id))
        .limit(1)
        .then(res => res[0]);
    
    if (!activeDiet) return null;

    const items = await db.select().from(dietaItems).where(eq(dietaItems.dietaId, activeDiet.id));
    
    const caloriasTotales = items.reduce((sum, item) => sum + Number(item.calorias || 0), 0);
    const proteinaGrams = items.reduce((sum, item) => sum + (Number(item.cantidad || 0) * Number(item.proteinas || 0) / 100), 0);
    const grasaGrams = items.reduce((sum, item) => sum + (Number(item.cantidad || 0) * Number(item.grasas || 0) / 100), 0);

    const proteinaTotal = caloriasTotales > 0 ? ((proteinaGrams * 4) / caloriasTotales) * 100 : 0;
    const grasaTotal = caloriasTotales > 0 ? ((grasaGrams * 9) / caloriasTotales) * 100 : 0;

    return {
        ...activeDiet,
        caloriasTotales: caloriasTotales.toFixed(0),
        proteinaTotal: proteinaTotal.toFixed(1),
        grasaTotal: grasaTotal.toFixed(1)
    };
}

function calculateCalories(meal: any): number {
    if (meal.calorias) return Number(meal.calorias);
    
    if (meal.producto && meal.cantidad) {
        const p = meal.producto;
        const amount = Number(meal.cantidad);

        if (p.proteinas || p.grasas || p.carbohidratos) {
            const proteinGrams = (Number(p.proteinas || 0) / 100) * amount;
            const fatGrams = (Number(p.grasas || 0) / 100) * amount;
            const carbGrams = (Number(p.carbohidratos || 0) / 100) * amount;
            return Math.round((proteinGrams * 4) + (fatGrams * 9) + (carbGrams * 4));
        }
        const kcalPerKg = 3500;
        return Math.round((kcalPerKg / 1000) * amount);
    }
    return 0;
}

export async function getPetDashboardData(petId: number, startDate?: string, endDate?: string) {
    const db = database();

    const pet = await db.select({
            mascota: mascotas,
            raza: razas
        })
        .from(mascotas)
        .innerJoin(razas, eq(mascotas.razaId, razas.id))
        .where(eq(mascotas.id, petId))
        .limit(1)
        .then(res => res[0] ? { ...res[0].mascota, raza: res[0].raza } : null);

    if (!pet) throw new Error("Mascota no encontrada");

    const habits = {
        alimentoPrincipal: null as string | null,
        recibeSobras: false,
        tipoSobras: null as string | null,
        recibePremios: false,
        tipoPremios: null as string | null
    };

    const health = await db.select().from(mascotaCondiciones)
        .where(eq(mascotaCondiciones.mascotaId, petId))
        .limit(1)
        .then(res => res[0]);

    const allergies = await db.select().from(mascotaAlergias)
        .where(and(eq(mascotaAlergias.mascotaId, petId), eq(mascotaAlergias.tipo, 'ALIMENTO')));

    const operations = await db.select().from(mascotaOperaciones)
        .where(eq(mascotaOperaciones.mascotaId, petId));

    const activeDiet = await db.select().from(dietas)
        .where(and(eq(dietas.mascotaId, petId), eq(dietas.estado, 'ACTIVA')))
        .orderBy(desc(dietas.id))
        .limit(1)
        .then(res => res[0]);

    let dietPlanData = {
        caloriesTotal: 0,
        proteinTotal: 0,
        fatTotal: 0,
        recommendedFoods: [] as { id: number; name: string; amount: string }[]
    };

    if (activeDiet) {
        const foods = await db.select({
            id: productos.id,
            name: productos.nombre,
            amount: dietaItems.cantidad,
            price: productos.precio,
            type: productos.tipoAlimento,
            calories: dietaItems.calorias,
            protein: dietaItems.proteinas,
            fat: dietaItems.grasas
        })
        .from(dietaItems)
        .innerJoin(productos, eq(dietaItems.productoId, productos.id))
        .where(eq(dietaItems.dietaId, activeDiet.id));

        const caloriesTotal = foods.reduce((sum, f) => sum + Number(f.calories || 0), 0);
        const proteinGrams = foods.reduce((sum, f) => sum + (Number(f.amount || 0) * Number(f.protein || 0) / 100), 0);
        const fatGrams = foods.reduce((sum, f) => sum + (Number(f.amount || 0) * Number(f.fat || 0) / 100), 0);
        
        const proteinTotal = caloriesTotal > 0 ? ((proteinGrams * 4) / caloriesTotal) * 100 : 0;
        const fatTotal = caloriesTotal > 0 ? ((fatGrams * 9) / caloriesTotal) * 100 : 0;

        dietPlanData = {
            caloriesTotal: Math.round(caloriesTotal),
            proteinTotal: Number(proteinTotal.toFixed(1)),
            fatTotal: Number(fatTotal.toFixed(1)),
            recommendedFoods: foods.map(f => ({ 
                id: f.id, name: f.name, amount: `${f.amount}g`, price: f.price, type: f.type 
            }))
        };
    } else {
        const healthProfile = {
            enfermedades: health?.diagnostico,
            alergiasAlimento: allergies.map(a => a.descripcion).join(', ')
        };
        const suitableProducts = await findBestProductsForPet(db, pet, healthProfile, 3);
        
        if (suitableProducts.length > 0) {
            const latestWeightRecord = await db.select()
                .from(mascotaPesoRegistros)
                .where(eq(mascotaPesoRegistros.mascotaId, petId))
                .orderBy(desc(mascotaPesoRegistros.createdAt))
                .limit(1)
                .then(res => res[0]);

            const weight = latestWeightRecord ? Number(latestWeightRecord.pesoKg) : (Number(pet.pesoInicialKg) || 5);
            const months = calculateMonths(pet.fechaNacimiento);
            const isPuppy = months < 12;
            const species = pet.raza?.especie || 'PERRO';
            const rer = 70 * Math.pow(weight, 0.75);
            
            let factor = 1.2;
            if (species === 'GATO') {
                if (isPuppy) {
                    factor = months < 6 ? 2.5 : 2.0;
                } else {
                    factor = pet.esterilizado ? 1.3 : 1.5;
                }
            } else {
                if (isPuppy) {
                    factor = months < 4 ? 3.0 : (months < 6 ? 2.5 : 2.0);
                } else {
                    factor = pet.esterilizado ? 1.7 : 1.9;
                }
            }
            const targetCalories = Math.round((rer * factor) / 10) * 10;
            
            const primaryProduct = suitableProducts[0];

            dietPlanData = {
                caloriesTotal: targetCalories,
                proteinTotal: Number(primaryProduct.proteinas),
                fatTotal: Number(primaryProduct.grasas),
                recommendedFoods: suitableProducts.map((prod: any) => {
                    const p = Number(prod.proteinas || 0);
                    const f = Number(prod.grasas || 0);
                    const c = Number(prod.carbohidratos || 0);
                    const kcalPer100g = (p * 4) + (f * 9) + (c * 4);
                    const caloriesPerGram = kcalPer100g > 0 ? kcalPer100g / 100 : 4;

                    const recommendedGrams = targetCalories / caloriesPerGram;
                    return { 
                        id: prod.id, 
                        name: prod.nombre, 
                        amount: `${recommendedGrams.toFixed(0)}g`,
                        price: prod.precio,
                        type: prod.tipoAlimento
                    };
                })
            };
        }
    }

    let whereCondition: SQL | undefined = eq(alimentosConsumidos.mascotaId, petId);
    let whereConditionLibre: SQL | undefined = eq(alimentosConsumidosLibre.mascotaId, petId);
    let limit = 14;
    
    let weightWhere: SQL | undefined = eq(mascotaPesoRegistros.mascotaId, petId);
    let weightLimit = 7;

    if (startDate && endDate) {
        const endObj = new Date(endDate);
        endObj.setDate(endObj.getDate() + 1);
        const adjustedEndDate = endObj.toISOString().split('T')[0];

        whereCondition = and(
            eq(alimentosConsumidos.mascotaId, petId),
            gte(alimentosConsumidos.fecha, startDate),
            lte(alimentosConsumidos.fecha, endDate)
        );
        whereConditionLibre = and(
            eq(alimentosConsumidosLibre.mascotaId, petId),
            gte(alimentosConsumidosLibre.fecha, startDate),
            lte(alimentosConsumidosLibre.fecha, endDate)
        );
        limit = 100;

        weightWhere = and(
            eq(mascotaPesoRegistros.mascotaId, petId),
            gte(mascotaPesoRegistros.createdAt, startDate),
            lte(mascotaPesoRegistros.createdAt, adjustedEndDate + 'T23:59:59')
        );
        weightLimit = 365;
    }

    const logs = await db.select({
            id: alimentosConsumidos.id,
            fecha: alimentosConsumidos.fecha,
            hora: alimentosConsumidos.hora,
            cantidad: alimentosConsumidos.cantidad,
            unidad: alimentosConsumidos.unidad,
            producto: productos
        })
        .from(alimentosConsumidos)
        .innerJoin(productos, eq(alimentosConsumidos.productoId, productos.id))
        .where(whereCondition)
        .orderBy(desc(alimentosConsumidos.fecha))
        .limit(limit);

    const logsLibre = await db.select().from(alimentosConsumidosLibre)
        .where(whereConditionLibre)
        .orderBy(desc(alimentosConsumidosLibre.fecha))
        .limit(limit);

    const weightRecords = await db.select().from(mascotaPesoRegistros)
        .where(weightWhere)
        .orderBy(desc(mascotaPesoRegistros.createdAt))
        .limit(weightLimit);

    const weightHistory = weightRecords.map(w => ({
        date: new Date(w.createdAt).toLocaleDateString('es-MX', { month: 'short', day: 'numeric', timeZone: 'America/Mexico_City' }),
        weight: Number(w.pesoKg)
    })).reverse();

    const allLogs = [
        ...logs.map(l => ({ 
            id: l.id, 
            fecha: l.fecha, 
            hora: l.hora,
            calories: calculateCalories(l),
            item: l.producto?.nombre || "Alimento"
        })),
        ...logsLibre.map(l => ({ 
            id: l.id, 
            fecha: l.fecha, 
            hora: l.hora,
            calories: Number(l.calorias || 0),
            item: l.descripcion
        }))
    ].sort((a, b) => {
        const timeA = new Date(`${a.fecha}T${a.hora || '00:00:00'}`).getTime();
        const timeB = new Date(`${b.fecha}T${b.hora || '00:00:00'}`).getTime();
        return timeB - timeA;
    });

    const recentActivity = allLogs.slice(0, 5).map(meal => ({
        id: meal.id,
        date: new Date(meal.fecha || new Date()).toLocaleDateString('es-MX', { weekday: 'short', day: 'numeric', timeZone: 'UTC' }),
        item: meal.item,
        calories: meal.calories
    }));

    const today = new Date().toLocaleDateString('en-CA', { timeZone: 'America/Mexico_City' });
    const todayLogs = allLogs.filter(l => l.fecha === today);
    let currentCalories = 0;
    
    currentCalories = todayLogs.reduce((sum, meal) => sum + meal.calories, 0);

    return {
        pet,
        habits,
        allergies,
        health,
        operations,
        dietPlan: dietPlanData,
        isPlanActive: !!activeDiet,
        stats: { currentCalories, weightHistory, recentActivity }
    };
}

export async function updatePetProfile(petId: number, data: {
    esterilizado: boolean;
    enfermedades?: string;
    medicamentos?: string;
    alergiasAlimento?: string;
    operaciones?: { tipo: string; fecha: string }[];
}) {
    const db = database();

    return await db.transaction(async (tx) => {
        await tx.update(mascotas)
            .set({
                esterilizado: data.esterilizado
            })
            .where(eq(mascotas.id, petId));

        const existingHealth = await tx.select().from(mascotaCondiciones)
            .where(eq(mascotaCondiciones.mascotaId, petId))
            .limit(1)
            .then(res => res[0]);

        const healthData = {
            diagnostico: data.enfermedades || "Sin diagnóstico",
            observaciones: data.medicamentos || "",
            gravedad: 'LEVE' as const
        };

        if (existingHealth) {
            await tx.update(mascotaCondiciones)
                .set(healthData)
                .where(eq(mascotaCondiciones.mascotaId, petId));
        } else {
            await tx.insert(mascotaCondiciones).values({
                mascotaId: petId,
                ...healthData
            });
        }

        if (data.operaciones) {
            await tx.delete(mascotaOperaciones).where(eq(mascotaOperaciones.mascotaId, petId));
            for (const op of data.operaciones) {
                if (op.tipo) {
                    await tx.insert(mascotaOperaciones).values({
                        mascotaId: petId,
                        tipoOperacion: op.tipo,
                        fecha: op.fecha || new Date().toISOString().split('T')[0],
                    });
                }
            }
        }

        if (data.alergiasAlimento) {
            await tx.delete(mascotaAlergias).where(and(eq(mascotaAlergias.mascotaId, petId), eq(mascotaAlergias.tipo, 'ALIMENTO')));
            const allergies = data.alergiasAlimento.split(',').map(a => a.trim()).filter(Boolean);
            for (const allergy of allergies) {
                await tx.insert(mascotaAlergias).values({
                    mascotaId: petId,
                    tipo: 'ALIMENTO',
                    descripcion: allergy,
                    gravedad: 'LEVE'
                });
            }
        }
    });
}

export async function addFoodLog(petId: number, data: {
    productoId?: number;
    nombreLibre?: string;
    cantidad: number;
    unidad?: string;
    calorias?: number;
    fecha: string;
    hora: string;
}) {
    const db = database();

    if (data.productoId) {
        await db.insert(alimentosConsumidos).values({
            mascotaId: petId,
            productoId: data.productoId,
            cantidad: data.cantidad.toString(),
            unidad: (data.unidad as any) || 'G',
            fecha: data.fecha,
            hora: data.hora
        });
    } else if (data.nombreLibre) {
        await db.insert(alimentosConsumidosLibre).values({
            mascotaId: petId,
            descripcion: data.nombreLibre,
            cantidad: data.cantidad.toString(),
            unidad: (data.unidad as any) || 'G',
            calorias: (data.calorias || 0).toString(),
            fecha: data.fecha,
            hora: data.hora
        });
    }
}