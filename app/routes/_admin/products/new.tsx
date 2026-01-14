import type { ActionFunctionArgs, LoaderFunctionArgs } from "react-router";
import { useLoaderData, useNavigate, redirect, useNavigation } from "react-router";
import { getBrands, createProduct, productEnums } from "../../../../server/admin.server";
import { requireUserId } from "../../../../server/auth.server";
import { ProductForm } from "../ProductForm";
import { database } from "../../../../database/context";
import { productoFotos } from "../../../../database/schema";
import { writeFile, mkdir } from "fs/promises";
import { join } from "path";

async function saveImage(file: File) {
    if (!file || file.size === 0 || typeof file === 'string') return null;
    const buffer = Buffer.from(await file.arrayBuffer());
    const fileName = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9.-]/g, "_")}`;
    const uploadDir = join(process.cwd(), "public", "uploads");
    await mkdir(uploadDir, { recursive: true });
    await writeFile(join(uploadDir, fileName), buffer);
    return `/uploads/${fileName}`;
}

export async function loader({ request }: LoaderFunctionArgs) {
    const userId = await requireUserId(request);
    if (typeof userId !== "number") return userId;
    const brands = await getBrands();
    return { brands, enums: productEnums };
}

export async function action({ request }: ActionFunctionArgs) {
    const userId = await requireUserId(request);
    if (typeof userId !== "number") return userId;
    const formData = await request.formData();
    const imagen = formData.get("imagen") as File;
    formData.delete("imagen");

    const data = Object.fromEntries(formData);
    
    const productData = {
        ...data,
        marcaId: Number(data.marcaId),
        precio: String(data.precio),
        stock: Number(data.stock),
        cantidad: Number(data.cantidad) || 1,
        unidad: data.unidad || 'PIEZA',
        proteinas: data.proteinas ? String(data.proteinas) : null,
        grasas: data.grasas ? String(data.grasas) : null,
        carbohidratos: data.carbohidratos ? String(data.carbohidratos) : null,
        fibra: data.fibra ? String(data.fibra) : null,
    };

    const newProduct = await createProduct(productData as any);

    if (newProduct && imagen && imagen.size > 0) {
        const url = await saveImage(imagen);
        if (url) {
            const db = database();
            await db.insert(productoFotos).values({
                productoId: newProduct.id,
                url: url,
                principal: true,
                orden: 1
            });
        }
    }

    return redirect("/admin/products");
}

export default function NewProduct() {
    const { brands, enums } = useLoaderData<typeof loader>();
    const navigate = useNavigate();
    const navigation = useNavigation();
    const isSubmitting = navigation.state === "submitting";

    return (
        <div className="fixed inset-0 bg-gray-900/50 backdrop-blur-sm z-40" onClick={() => navigate('/admin/products')}>
            <div 
                className="fixed top-0 right-0 h-full w-full max-w-2xl bg-white dark:bg-gray-800 shadow-xl z-50"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
                    <h2 className="text-lg font-medium text-gray-900 dark:text-white">Agregar Nuevo Producto</h2>
                    <div className="flex items-center gap-2">
                        <button 
                            type="submit" 
                            form="product-form"
                            disabled={isSubmitting}
                            className="rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:opacity-50"
                        >
                            {isSubmitting ? "Guardando..." : "Guardar"}
                        </button>
                        <button onClick={() => navigate('/admin/products')} className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700">
                            <span className="text-xl" role="img" aria-label="Close">❌</span>
                        </button>
                    </div>
                </div>
                <ProductForm brands={brands} enums={enums} />
            </div>
        </div>
    );
}