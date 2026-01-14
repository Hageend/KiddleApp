import { eq, desc, and, getTableColumns } from "drizzle-orm";
import { database } from "~/database/context";
import { pedidos, pedidoItems, productos, direcciones, mascotas, razas, clientes, telefonos, marcas } from "../database/schema";

export async function getUserProfile(userId: number) {
    const db = database();
    const userResult = await db.select({
        ...getTableColumns(clientes),
        telefono: telefonos.telefono
    })
    .from(clientes)
    .leftJoin(telefonos, eq(clientes.id, telefonos.clienteId))
    .where(eq(clientes.id, userId))
    .limit(1);

    if (!userResult.length) {
        return null;
    }
    return userResult[0];
}

export async function getUserOrders(userId: number) {
    const db = database();
    const orders = await db
        .select()
        .from(pedidos)
        .where(eq(pedidos.clienteId, userId))
        .orderBy(desc(pedidos.createdAt));

    const ordersWithDetails = await Promise.all(orders.map(async (order) => {
        const details = await db
            .select({
                idProducto: pedidoItems.productoId,
                cantidad: pedidoItems.cantidad,
                precioUnitario: pedidoItems.precioUnitario,
                nombreProducto: productos.nombre,
                marca: marcas.nombre
            })
            .from(pedidoItems)
            .innerJoin(productos, eq(pedidoItems.productoId, productos.id))
            .leftJoin(marcas, eq(productos.marcaId, marcas.id))
            .where(eq(pedidoItems.pedidoId, order.id));
        
        return { ...order, items: details };
    }));

    return ordersWithDetails;
}

export async function getUserPets(userId: number) {
    const db = database();
    return await db
        .select({
            idMascota: mascotas.id,
            nombre: mascotas.nombre,
            raza: razas.nombre,
            peso: mascotas.pesoInicialKg,
            genero: mascotas.sexo,
            fechaNacimiento: mascotas.fechaNacimiento
        })
        .from(mascotas)
        .leftJoin(razas, eq(mascotas.razaId, razas.id))
        .where(eq(mascotas.clienteId, userId));
}

export async function deleteAddress(userId: number, addressId: number) {
    const db = database();
    await db.delete(direcciones).where(and(eq(direcciones.id, addressId), eq(direcciones.clienteId, userId)));
}