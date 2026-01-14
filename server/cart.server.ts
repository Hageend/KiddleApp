import { eq, desc, inArray } from "drizzle-orm";
import { database } from "~/database/context";
import { direcciones, pedidos, pedidoItems, productos, marcas } from "../database/schema";
import { createCookieSessionStorage } from "react-router";

type NewAddress = typeof direcciones.$inferInsert;

const sessionSecret = process.env.SESSION_SECRET;
if (!sessionSecret && process.env.NODE_ENV === "production") {
  throw new Error("SESSION_SECRET must be set in production");
}

export const cartSessionStorage = createCookieSessionStorage({
  cookie: {
    name: "kiddle_cart",
    secure: process.env.NODE_ENV === "production",
    secrets: [sessionSecret!],
    sameSite: "lax",
    path: "/",
    httpOnly: true,
    maxAge: 60 * 60 * 24 * 7, // 1 semana
  },
});

export async function getCartSession(request: Request) {
  return cartSessionStorage.getSession(request.headers.get("Cookie"));
}

export async function commitCartSession(session: any) {
  return cartSessionStorage.commitSession(session);
}

export async function getUserAddresses(userId: number) {
  const db = database();
  return await db
    .select()
    .from(direcciones)
    .where(eq(direcciones.clienteId, userId))
    .orderBy(desc(direcciones.id));
}

export async function createAddress(userId: number, addressData: Omit<NewAddress, "clienteId" | "id">) {
  const db = database();
  return await db
    .insert(direcciones)
    .values({
      ...addressData,
      clienteId: userId,
    })
    .returning();
}

export async function createOrder(
  userId: number, 
  addressId: number, 
  items: { productId: number; quantity: number; price: number }[]
) {
  const db = database();
  // Calcular total
  const subtotal = items.reduce((acc, item) => acc + (Number(item.price) * item.quantity), 0);
  const tax = subtotal * 0.16;
  const total = subtotal + tax;

  return await db.transaction(async (tx) => {
    const [newOrder] = await tx
      .insert(pedidos)
      .values({
        clienteId: userId,
        direccionEnvioId: addressId,
        total: total.toString(),
        subtotal: subtotal.toString(),
        estado: "PENDIENTE",
        fechaEntregaEstimada: new Date().toISOString().split('T')[0],
      })
      .returning();

    if (!newOrder) throw new Error("Error al crear el pedido");

    for (const item of items) {
      await tx.insert(pedidoItems).values({
        pedidoId: newOrder.id,
        productoId: item.productId,
        cantidad: item.quantity,
        precioUnitario: item.price.toString(),
        subtotal: (Number(item.price) * item.quantity).toString(),
      });
    }

    return newOrder;
  });
}

export async function getCartItems(request: Request) {
  const session = await getCartSession(request);
  const cart = session.get("cart") || [];

  if (cart.length === 0) return [];

  const productIds = cart.map((item: any) => item.productId);
  const db = database();
  
  const products = await db
    .select({
        id: productos.id,
        nombre: productos.nombre,
        precio: productos.precio,
        marca: marcas.nombre,
    })
    .from(productos)
    .leftJoin(marcas, eq(productos.marcaId, marcas.id))
    .where(inArray(productos.id, productIds));

  return products.map(p => ({
    id: p.id.toString(),
    productId: p.id,
    nombre: p.nombre,
    precio: Number(p.precio),
    cantidad: cart.find((item: any) => item.productId === p.id)?.quantity || 0,
    imagen: "📦",
    marca: p.marca || "Genérico"
  }));
}
