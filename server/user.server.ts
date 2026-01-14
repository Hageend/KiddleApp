import { eq } from "drizzle-orm";
import { database } from "~/database/context";
import { mascotas as mascotaTable, clientes as usuarioTable } from "../database/schema";

export async function findUserById(id: number) {
  const db = database();
  const [usuario] = await db.select({
      id: usuarioTable.id,
      nombre: usuarioTable.nombre,
      primerApellido: usuarioTable.primerApellido,
      correo: usuarioTable.correo,
      createdAt: usuarioTable.createdAt,
    })
    .from(usuarioTable)
    .where(eq(usuarioTable.id, id))
    .limit(1);

  if (!usuario) return null;

  return usuario;
}

export async function findPets(id:number) {
  const db = database();
  const mascotas = await db.select()
    .from(mascotaTable)
    .where(eq(mascotaTable.clienteId, id));
  return mascotas;
}