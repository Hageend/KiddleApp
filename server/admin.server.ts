import { database } from "~/database/context";
import { productos, marcas, productoTipoAlimentoEnum, productoEdadEnum, tamanoEnum, especieEnum, productoTipoEmpaqueEnum, pedidos, clientes } from "../database/schema";
import { eq, desc, getTableColumns, like, or, and, sql } from "drizzle-orm";

type NewProduct = typeof productos.$inferInsert;
type UpdateProductData = Partial<Omit<NewProduct, "id" | "createdAt" | "updatedAt">>;

export async function createProduct(data: NewProduct) {
    const db = database();
    const [newProduct] = await db.insert(productos).values(data).returning();
    return newProduct;
}

export async function getAdminProducts(query?: string | null) {
    const db = database();
    
    const queryBuilder = db.select({
        ...getTableColumns(productos),
        marcaNombre: marcas.nombre
    })
    .from(productos)
    .leftJoin(marcas, eq(productos.marcaId, marcas.id));

    if (query) {
        const search = `%${query}%`;
        return await queryBuilder
            .where(or(
                like(productos.nombre, search), 
                like(productos.codigo, search),
                like(marcas.nombre, search)
            ))
            .orderBy(desc(productos.id));
    }
    
    return await queryBuilder.orderBy(desc(productos.id));
}

export async function updateProduct(id: number, data: UpdateProductData) {
    const db = database();
    const [updatedProduct] = await db.update(productos).set(data).where(eq(productos.id, id)).returning();
    return updatedProduct;
}

export async function deleteProduct(id: number) {
    const db = database();
    const [deletedProduct] = await db.delete(productos).where(eq(productos.id, id)).returning();
    return deletedProduct;
}

export async function getBrands() {
    const db = database();
    return await db.select().from(marcas).orderBy(marcas.nombre);
}

export const productEnums = {
    especie: especieEnum.enumValues,
    edadRecomendada: productoEdadEnum.enumValues,
    tamanoRecomendado: tamanoEnum.enumValues,
    tipoAlimento: productoTipoAlimentoEnum.enumValues,
    tipoEmpaque: productoTipoEmpaqueEnum.enumValues,
};

export async function getAdminOrders() {
    const db = database();
    return await db.select({
        id: pedidos.id,
        total: pedidos.total,
        estado: pedidos.estado,
        createdAt: pedidos.createdAt,
        clienteNombre: clientes.nombre,
        clienteApellido: clientes.primerApellido,
    })
    .from(pedidos)
    .leftJoin(clientes, eq(pedidos.clienteId, clientes.id))
    .orderBy(desc(pedidos.createdAt));
}

export async function getAdminCustomers() {
    const db = database();
    return await db.select({
        id: clientes.id,
        nombre: clientes.nombre,
        primerApellido: clientes.primerApellido,
        correo: clientes.correo,
        estado: clientes.estado,
        createdAt: clientes.createdAt,
        orderCount: sql<number>`(select count(*) from ${pedidos} where ${pedidos.clienteId} = ${clientes.id})`.mapWith(Number),
    })
    .from(clientes)
    .orderBy(desc(clientes.createdAt));
}
