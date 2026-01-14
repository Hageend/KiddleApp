import { desc, eq, and, ne, getTableColumns } from "drizzle-orm";
import { database } from "~/database/context";
import { productos, marcas } from "../database/schema";

export async function getProducts() {
  const db = database();
  
  const productsList = await db.select({
      ...getTableColumns(productos),
      marca: marcas.nombre
  })
  .from(productos)
  .leftJoin(marcas, eq(productos.marcaId, marcas.id))
  .orderBy(desc(productos.id));
  
  return productsList;
}

export async function getProductById(id: number) {
  const db = database();
  const [product] = await db.select({
      ...getTableColumns(productos),
      marca: marcas.nombre
  })
  .from(productos)
  .leftJoin(marcas, eq(productos.marcaId, marcas.id))
  .where(eq(productos.id, id)).limit(1);
  return product;
}

export async function getRelatedProducts(category: string | null, excludeId: number) {
  const db = database();
  
  const whereClause = category 
    ? and(eq(productos.tipoAlimento, category as any), ne(productos.id, excludeId))
    : ne(productos.id, excludeId);

  return await db.select({
      ...getTableColumns(productos),
      marca: marcas.nombre
  })
    .from(productos)
    .leftJoin(marcas, eq(productos.marcaId, marcas.id))
    .where(whereClause)
    .limit(4);
}
