import { eq } from "drizzle-orm";
import { database } from "~/database/context";
import { mascotas as mascotaTable, razas as razaTable } from "../database/schema";

export async function getBreeds(especie?: "PERRO" | "GATO") {
    const db = database();
    try {
        if (especie) {
            return await db.select().from(razaTable).where(eq(razaTable.especie, especie));
        }
        const breeds = await db.select().from(razaTable);
        return breeds;
    } catch (error) {
        console.error("No se pudieron obtener las razas:", error);
        return [];
    }
}

export async function registerPet(petData: Omit<typeof mascotaTable.$inferInsert, "clienteId" | "id" | "createdAt" | "updatedAt" | "estado">, userId: number) {
    const db = database();

    try {
        const [newPet] = await db.insert(mascotaTable).values({
            ...petData,
            clienteId: userId,
        }).returning();
        return newPet;
    } catch (error) {
        throw new Error("No se pudo registrar la mascota. Verifica los datos.");
    }
}
