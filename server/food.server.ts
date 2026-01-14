import { and, eq, desc, sql } from "drizzle-orm";
import { database } from "~/database/context";
import { alimentosConsumidos, alimentosConsumidosLibre, mascotaPesoRegistros, productos, mascotaAlergias } from "../database/schema";

export async function getFoodLogForDate(petId: number, date: string) {
    const db = database();

    const productFoods = await db.select({
            id: alimentosConsumidos.id,
            cantidad: alimentosConsumidos.cantidad,
            unidad: alimentosConsumidos.unidad,
            hora: alimentosConsumidos.hora,
            producto: productos
        })
        .from(alimentosConsumidos)
        .innerJoin(productos, eq(alimentosConsumidos.productoId, productos.id))
        .where(and(eq(alimentosConsumidos.mascotaId, petId), eq(alimentosConsumidos.fecha, date)));

    const manualFoods = await db.select()
        .from(alimentosConsumidosLibre)
        .where(and(eq(alimentosConsumidosLibre.mascotaId, petId), eq(alimentosConsumidosLibre.fecha, date)));

    const mappedProducts = productFoods.map(log => {
        const quantity = Number(log.cantidad);
        const proteinGrams = (Number(log.producto.proteinas || 0) / 100) * quantity;
        const fatGrams = (Number(log.producto.grasas || 0) / 100) * quantity;
        const carbGrams = (Number(log.producto.carbohidratos || 0) / 100) * quantity;
        
        const calories = (proteinGrams * 4) + (fatGrams * 9) + (carbGrams * 4);

        return {
            id: log.id,
            type: 'product' as const,
            name: log.producto.nombre,
            portion: `${quantity.toFixed(0)} ${log.unidad || 'g'}`,
            calories: Math.round(calories),
            protein: Number(proteinGrams.toFixed(1)),
            fat: Number(fatGrams.toFixed(1)),
            category: log.hora ? (parseInt(log.hora.split(':')[0]) < 12 ? 'Desayuno' : 'Cena') : 'Snack',
        };
    });

    const mappedManual = manualFoods.map(log => ({
        id: log.id,
        type: 'manual' as const,
        name: log.descripcion,
        portion: `${Number(log.cantidad).toFixed(0)} ${log.unidad || 'g'}`,
        calories: Number(log.calorias || 0),
        protein: Number(log.proteinas || 0),
        fat: Number(log.grasas || 0),
        category: log.hora ? (parseInt(log.hora.split(':')[0]) < 12 ? 'Desayuno' : 'Cena') : 'Snack',
    }));

    return [...mappedProducts, ...mappedManual];
}

export async function addManualFoodLogEntry(petId: number, foodData: { nombre: string; calorias: number; categoria: string; porcion: string; proteina?: number; grasa?: number; }, date?: string) {
    const db = database();
    const targetDate = date || new Date().toISOString().split('T')[0];
    
    const cantidadMatch = foodData.porcion.match(/(\d+(\.\d+)?)/);
    const cantidad = cantidadMatch ? cantidadMatch[0] : "100";

    return await db.insert(alimentosConsumidosLibre).values({
        mascotaId: petId,
        fecha: targetDate,
        descripcion: foodData.nombre,
        cantidad: cantidad,
        unidad: 'G',
        calorias: String(foodData.calorias),
        proteinas: foodData.proteina ? String(foodData.proteina) : null,
        grasas: foodData.grasa ? String(foodData.grasa) : null,
        hora: foodData.categoria === 'Desayuno' ? '08:00:00' : (foodData.categoria === 'Cena' ? '20:00:00' : '14:00:00'),
    });
}

async function translate(text: string, langPair: string) {
    try {
        const res = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${langPair}`);
        const data = await res.json();
        if (data.responseStatus === 200) {
            return data.responseData.translatedText;
        }
        return text;
    } catch (e) {
        return text;
    }
}

export async function searchUSDAFoods(query: string, petId?: number) {
    const apiKey = process.env.USDA_API_KEY || "DEMO_KEY";
    
    const toxicFoods = ["chocolate", "cacao", "uvas", "pasas", "cebolla", "ajo", "aguacate", "alcohol", "cafeína", "café", "xilitol", "macadamia"];
    let excludedTerms = [...toxicFoods];

    if (petId) {
        const db = database();
        const allergies = await db.select().from(mascotaAlergias)
            .where(and(eq(mascotaAlergias.mascotaId, petId), eq(mascotaAlergias.tipo, 'ALIMENTO')));
        excludedTerms = [...excludedTerms, ...allergies.map(a => a.descripcion)];
    }

    const englishQuery = await translate(query, "es|en");

    const url = `https://api.nal.usda.gov/fdc/v1/foods/search?api_key=${apiKey}&query=${encodeURIComponent(englishQuery)}&pageSize=5&dataType=Foundation,SR Legacy,Branded`;

    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error("Error conectando con USDA API");
        
        const data = await response.json();
        
        const results = await Promise.all(data.foods.map(async (item: any) => {
            const energyNutrient = item.foodNutrients.find((n: any) => n.nutrientName === "Energy");
            const calories = energyNutrient ? energyNutrient.value : 0;
            
            const proteinNutrient = item.foodNutrients.find((n: any) => n.nutrientId === 1003 || n.nutrientName === "Protein");
            const fatNutrient = item.foodNutrients.find((n: any) => n.nutrientId === 1004 || n.nutrientName === "Total lipid (fat)");

            const spanishDescription = await translate(item.description, "en|es");

            return {
                fdcId: item.fdcId,
                description: spanishDescription,
                originalName: item.description,
                brandOwner: item.brandOwner || "Genérico",
                calories: calories,
                protein: proteinNutrient ? proteinNutrient.value : 0,
                fat: fatNutrient ? fatNutrient.value : 0,
                servingSize: item.servingSize || 100,
                servingSizeUnit: item.servingSizeUnit || "g"
            };
        }));

        const uniqueResults = results.filter((item, index, self) => {
            const lowerDesc = item.description.toLowerCase();
            if (excludedTerms.some(term => lowerDesc.includes(term.toLowerCase()))) {
                return false;
            }

            return index === self.findIndex((t) => (
                t.description.trim().toLowerCase() === item.description.trim().toLowerCase()
            ));
        });

        return uniqueResults;
    } catch (error) {
        console.error("USDA API Error:", error);
        return [];
    }
}

export async function addProductFoodLogEntry(petId: number, foodData: { productId: number; cantidad: number; categoria:string; }, date?: string) {
    const db = database();
    const targetDate = date || new Date().toISOString().split('T')[0];

    return await db.insert(alimentosConsumidos).values({
        mascotaId: petId,
        productoId: foodData.productId,
        fecha: targetDate,
        cantidad: String(foodData.cantidad),
        unidad: 'G',
        hora: foodData.categoria === 'Desayuno' ? '08:00:00' : (foodData.categoria === 'Cena' ? '20:00:00' : '14:00:00'),
    });
}

export async function deleteFoodLogEntry(foodLogId: number, type: 'product' | 'manual') {
    const db = database();
    if (type === 'manual') {
        await db.delete(alimentosConsumidosLibre).where(eq(alimentosConsumidosLibre.id, foodLogId));
    } else {
        await db.delete(alimentosConsumidos).where(eq(alimentosConsumidos.id, foodLogId));
    }
}

export async function getFoodLogEntry(foodLogId: number, type: 'product' | 'manual') {
    const db = database();
    
    if (type === 'manual') {
        const manual = await db.select()
            .from(alimentosConsumidosLibre)
            .where(eq(alimentosConsumidosLibre.id, foodLogId))
            .limit(1)
            .then(res => res[0]);
        
        if (manual) {
            return {
                ...manual,
                nombreAlimento: manual.descripcion,
                caloriasConsumidas: Number(manual.calorias),
                proteinaConsumida: manual.proteinas,
                grasaConsumida: manual.grasas,
                descripcionPorcion: `${manual.cantidad} ${manual.unidad}`,
                horaAlimentacion: manual.hora,
                type: 'manual' as const
            };
        }
        return null;
    }

    const prod = await db.select({
            id: alimentosConsumidos.id,
            cantidad: alimentosConsumidos.cantidad,
            unidad: alimentosConsumidos.unidad,
            hora: alimentosConsumidos.hora,
            producto: productos
        })
        .from(alimentosConsumidos)
        .innerJoin(productos, eq(alimentosConsumidos.productoId, productos.id))
        .where(eq(alimentosConsumidos.id, foodLogId))
        .limit(1)
        .then(res => res[0]);
    
    if (prod) {
        return {
            ...prod,
            cantidadConsumida: prod.cantidad,
            nombreAlimento: prod.producto.nombre,
            caloriasConsumidas: 0,
            proteinaConsumida: null,
            grasaConsumida: null,
            descripcionPorcion: `${prod.cantidad} ${prod.unidad}`,
            horaAlimentacion: prod.hora,
            type: 'product' as const
        };
    }
    
    return null;
}

export async function updateManualFoodLogEntry(foodLogId: number, foodData: { nombre: string; calorias: number; categoria: string; porcion: string; proteina?: number; grasa?: number; }) {
    const db = database();
    
    const cantidadMatch = foodData.porcion.match(/(\d+(\.\d+)?)/);
    const cantidad = cantidadMatch ? cantidadMatch[0] : "100";

    return await db.update(alimentosConsumidosLibre).set({
        descripcion: foodData.nombre,
        calorias: String(foodData.calorias),
        cantidad: cantidad,
        proteinas: foodData.proteina ? String(foodData.proteina) : null,
        grasas: foodData.grasa ? String(foodData.grasa) : null,
        hora: foodData.categoria === 'Desayuno' ? '08:00:00' : '20:00:00',
    }).where(eq(alimentosConsumidosLibre.id, foodLogId));
}

export async function updateProductFoodLogEntry(foodLogId: number, quantity: number, category: string) {
    const db = database();
    return await db.update(alimentosConsumidos).set({
        cantidad: String(quantity),
        hora: category === 'Desayuno' ? '08:00:00' : '20:00:00',
    }).where(eq(alimentosConsumidos.id, foodLogId));
}

export async function copyMealPlan(petId: number, sourceDate: string, targetDate: string) {
    const db = database();
    
    return await db.transaction(async (tx) => {
        const sourceManual = await tx.select()
            .from(alimentosConsumidosLibre)
            .where(and(eq(alimentosConsumidosLibre.mascotaId, petId), eq(alimentosConsumidosLibre.fecha, sourceDate)));
        
        for (const meal of sourceManual) {
            await tx.insert(alimentosConsumidosLibre).values({
                ...meal,
                id: undefined,
                fecha: targetDate
            });
        }
        
        const sourceProducts = await tx.select()
            .from(alimentosConsumidos)
            .where(and(eq(alimentosConsumidos.mascotaId, petId), eq(alimentosConsumidos.fecha, sourceDate)));
        
        for (const meal of sourceProducts) {
            await tx.insert(alimentosConsumidos).values({
                ...meal,
                id: undefined,
                fecha: targetDate
            });
        }
    });
}

export async function updateDailyWeight(petId: number, weight: number, date?: string) {
    const db = database();
    const targetDate = date || new Date().toISOString().split('T')[0];

    await db.delete(mascotaPesoRegistros)
        .where(and(
            eq(mascotaPesoRegistros.mascotaId, petId),
            sql`(${mascotaPesoRegistros.createdAt} AT TIME ZONE 'UTC')::date = ${targetDate}::date`
        ));

    return await db.insert(mascotaPesoRegistros).values({
        mascotaId: petId,
        pesoKg: String(weight),
        createdAt: new Date(`${targetDate}T12:00:00Z`).toISOString()
    });
}

export async function getWeightForDate(petId: number, date: string) {
    const db = database();
    const record = await db.select().from(mascotaPesoRegistros)
        .where(and(
            eq(mascotaPesoRegistros.mascotaId, petId),
            sql`(${mascotaPesoRegistros.createdAt} AT TIME ZONE 'UTC')::date = ${date}::date`
        ))
        .orderBy(desc(mascotaPesoRegistros.createdAt))
        .limit(1)
        .then(res => res[0]);
    return record?.pesoKg ? Number(record.pesoKg) : null;
}

export async function getLatestWeight(petId: number) {
    const db = database();
    const record = await db.select().from(mascotaPesoRegistros)
        .where(eq(mascotaPesoRegistros.mascotaId, petId))
        .orderBy(desc(mascotaPesoRegistros.createdAt))
        .limit(1)
        .then(res => res[0]);
    return record?.pesoKg ? Number(record.pesoKg) : null;
}