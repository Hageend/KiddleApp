export function calculateFoodMetrics(foodEntry: any) {
    const name = foodEntry.nombreAlimento || foodEntry.producto?.nombre || 'Alimento desconocido';
    const isProduct = !!foodEntry.producto;
    const productId = foodEntry.producto?.id || foodEntry.producto?.idProducto;
    
    let initialGrams = Number(foodEntry.cantidadConsumida || foodEntry.cantidad || 0);

    if (isProduct && foodEntry.producto) {
        const p = foodEntry.producto;
        let baseKcalPerGram = (Number(p.caloriasPorKg) || 0) / 1000;
        let baseProteinPerGram = (Number(p.proteina || p.proteinas) || 0) / 100;
        let baseFatPerGram = (Number(p.grasa || p.grasas) || 0) / 100;

        if (baseKcalPerGram === 0) {
             const protein = Number(p.proteina || p.proteinas || 0);
             const fats = Number(p.grasa || p.grasas || 0);
             const carbs = Number(p.carbohidratos || 0);
             const totalKcal100g = (protein * 4) + (fats * 9) + (carbs * 4);
             if (totalKcal100g > 0) baseKcalPerGram = totalKcal100g / 100;
        }
        
        if (initialGrams === 0) initialGrams = 100;

        return { baseKcalPerGram, baseProteinPerGram, baseFatPerGram, initialGrams, name, isProduct, productId };
    } else {
        if (initialGrams === 0 && foodEntry.descripcionPorcion) {
            const portionMatch = foodEntry.descripcionPorcion.match(/(\d+(\.\d+)?)\s*gramos/);
            if (portionMatch) {
                initialGrams = Number(portionMatch[1]);
            }
        }

        if (initialGrams > 0 && (Number(foodEntry.caloriasConsumidas) || 0) > 0) {
            const baseKcalPerGram = (Number(foodEntry.caloriasConsumidas) || 0) / initialGrams;
            const baseProteinPerGram = (Number(foodEntry.proteinaConsumida) || 0) / initialGrams;
            const baseFatPerGram = (Number(foodEntry.grasaConsumida) || 0) / initialGrams;
            return { baseKcalPerGram, baseProteinPerGram, baseFatPerGram, initialGrams, name, isProduct, productId: null };
        } else if ((Number(foodEntry.caloriasConsumidas) || 0) > 0) {
            return { baseKcalPerGram: Number(foodEntry.caloriasConsumidas), baseProteinPerGram: Number(foodEntry.proteinaConsumida) || 0, baseFatPerGram: Number(foodEntry.grasaConsumida) || 0, initialGrams: 1, name, isProduct, productId: null };
        }
    }
    return { baseKcalPerGram: 0, baseProteinPerGram: 0, baseFatPerGram: 0, initialGrams: 0, name, isProduct: false, productId: null };
}