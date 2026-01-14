import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { createCookie, redirect } from "react-router";
import { database } from "~/database/context";
import * as schema from "../database/schema";
import { eq } from "drizzle-orm";

const authCookie = createCookie("auth_token", {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  maxAge: 60 * 60 * 24 * 7,
});

const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET) throw new Error("JWT_SECRET environment variable is not set");

export async function registerUser(usuarioData: Omit<typeof schema.clientes.$inferInsert, "contrasenaHash" | "id" | "createdAt" | "updatedAt" | "estado"> & { password: string; telefono?: string | null }) {
  const db = database();
  
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(usuarioData.password, salt);

  try {
    const { password, telefono, ...userData } = usuarioData;
    
    const newUser = await db.transaction(async (tx) => {
      const [user] = await tx.insert(schema.clientes).values({
        ...userData,
        contrasenaHash: hashedPassword,
      }).returning();

      if (telefono) {
        await tx.insert(schema.telefonos).values({
          clienteId: user.id,
          telefono,
          tipo: 'MOVIL',
        });
      }
      return user;
    });
    
    return loginUser(newUser.id);
  } catch (error) {
    throw new Error("El correo ya existe o hubo un error en la BD");
  }
}

export async function login({ correo, password }: { correo: string, password: string }) {
  const db = database();

  const [user] = await db.select().from(schema.clientes)
    .where(eq(schema.clientes.correo, correo))
    .limit(1);

  if (!user) return null;

  const isCorrect = await bcrypt.compare(password, user.contrasenaHash);

  if (!isCorrect) return null;

  return loginUser(user.id);
}

async function loginUser(userId: number) {
  if (!JWT_SECRET) {
    throw new Error("JWT_SECRET no está configurado en el servidor.");
  }

  const token = jwt.sign({ userId }, JWT_SECRET, { expiresIn: "7d" });

  return redirect("/dashboard", {
    headers: {
      "Set-Cookie": await authCookie.serialize(token),
    },
  });
}

export async function getUserId(request: Request) {
  const cookieHeader = request.headers.get("Cookie");
  const token = await authCookie.parse(cookieHeader);

  try {
    if (token && JWT_SECRET) {
      const payload = jwt.verify(token, JWT_SECRET);

      if (typeof payload === "object" && payload !== null && "userId" in payload) {
        return (payload as { userId: number }).userId;
      }
    }
    return null;
  } catch (error) {
    return null;
  }
}

export async function requireUserId(request : Request){
    const userId = await getUserId(request);
  
    if (!userId) {
      return redirect("/login");
    }
  
    return userId;
}

export async function logout() {
  return redirect("/login", {
    headers: {
      "Set-Cookie": await authCookie.serialize("", { maxAge: 0 }),
    },
  });
}