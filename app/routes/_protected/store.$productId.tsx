import { useState } from "react";
import { useLoaderData, Link, redirect, useFetcher, data } from "react-router";
import type { LoaderFunctionArgs, ActionFunctionArgs } from "react-router";
import { getProductById, getRelatedProducts } from "../../../server/store.server";
import { requireUserId } from "../../../server/auth.server";
import { getCartSession, commitCartSession } from "../../../server/cart.server";
import { productoFotos } from "../../../database/schema";

export async function loader({ request, params }: LoaderFunctionArgs) {
  const userId = await requireUserId(request);
  if (typeof userId !== "number") return userId;
  const productId = Number(params.productId);
  
  if (isNaN(productId)) throw redirect("/store");

  const product = await getProductById(productId);
  if (!product) throw redirect("/store");

  const relatedProducts = await getRelatedProducts(product.tipoAlimento, product.id);

  return { product, relatedProducts };
}

export async function action({ request }: ActionFunctionArgs) {
    const formData = await request.formData();
    const intent = formData.get("intent");

    if (intent === "add_to_cart") {
        const productId = Number(formData.get("productId"));
        const quantity = Number(formData.get("quantity"));
        
        const session = await getCartSession(request);
        const cart = session.get("cart") || [];
        
        const existingItemIndex = cart.findIndex((item: any) => item.productId === productId);
        if (existingItemIndex >= 0) {
            cart[existingItemIndex].quantity += quantity;
        } else {
            cart.push({ productId, quantity });
        }
        
        session.set("cart", cart);
        
        return data({ success: true }, { headers: { "Set-Cookie": await commitCartSession(session) } });
    }
    return null;
}

export default function ProductDetail() {
  const { product, relatedProducts } = useLoaderData<typeof loader>();
  const fetcher = useFetcher();
  const [quantity, setQuantity] = useState(1);

  const inStock = (product.stock || 0) > 0;
  
  type ProductWithPhotos = typeof product & { productoFotos?: (typeof productoFotos.$inferSelect)[] };
  const p = product as ProductWithPhotos;

  return (
    <div className="container mx-auto px-4 py-8 pb-24">
      <div className="mb-4">
        <Link to="/store" className="inline-flex items-center text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
            Regresar
        </Link>
      </div>
      <nav className="text-sm mb-6 text-gray-500 dark:text-gray-400">
        <Link to="/store" className="hover:text-indigo-600 dark:hover:text-indigo-400">Tienda</Link>
        <span className="mx-2">/</span>
        <span className="text-gray-900 dark:text-white font-medium">{product.nombre}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        <div className="space-y-4">
          <div className="aspect-square bg-gray-100 dark:bg-gray-700 rounded-2xl overflow-hidden flex items-center justify-center shadow-sm">
            {p.productoFotos && p.productoFotos.length > 0 ? (
                <img src={p.productoFotos.find((photo) => photo.principal)?.url || p.productoFotos[0].url} alt={product.nombre} className="w-full h-full object-cover" />
            ) : (
                <span className="text-9xl select-none">📦</span>
            )}
          </div>
          {p.productoFotos && p.productoFotos.length > 1 && (
              <div className="grid grid-cols-4 gap-4">
                {p.productoFotos.map((photo) => (
                  <div key={photo.id} className="aspect-square bg-gray-50 dark:bg-gray-800 rounded-lg cursor-pointer hover:ring-2 hover:ring-indigo-500 transition-all flex items-center justify-center overflow-hidden">
                    <img src={photo.url} alt="Thumbnail" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
          )}
        </div>

        <div className="flex flex-col">
          <div className="mb-6">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">
              {product.nombre}
            </h1>
            {product.marca && (
              <p className="text-lg text-indigo-600 dark:text-indigo-400 font-medium">
                {product.marca}
              </p>
            )}
          </div>

          <div className="flex items-center gap-4 mb-8">
            <span className="text-3xl font-bold text-gray-900 dark:text-white">
              ${Number(product.precio).toFixed(2)}
            </span>
            <span className={`px-3 py-1 rounded-full text-sm font-bold ${
              inStock 
                ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400" 
                : "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400"
            }`}>
              {inStock ? "En Stock" : "Agotado"}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-4 mb-8 border-y border-gray-100 dark:border-gray-700 py-6">
            <div className="text-center">
              <div className="text-gray-400 mb-1 text-xs uppercase tracking-wider">Edad</div>
              <div className="font-medium text-gray-900 dark:text-white">{product.edadRecomendada || "Todas"}</div>
            </div>
            <div className="text-center border-l border-gray-100 dark:border-gray-700">
              <div className="text-gray-400 mb-1 text-xs uppercase tracking-wider">Tamaño</div>
              <div className="font-medium text-gray-900 dark:text-white">{product.tamanoRecomendado || "Estándar"}</div>
            </div>
            <div className="text-center border-l border-gray-100 dark:border-gray-700">
              <div className="text-gray-400 mb-1 text-xs uppercase tracking-wider">Sabor</div>
              <div className="font-medium text-gray-900 dark:text-white">{product.saborPrincipal || "Original"}</div>
            </div>
          </div>

          <div className="mt-auto flex flex-col sm:flex-row gap-4">
            <div className="flex items-center border border-gray-300 dark:border-gray-600 rounded-lg w-max">
              <button 
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-4 py-3 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-l-lg"
                disabled={!inStock}
              >
                -
              </button>
              <input 
                type="number" 
                value={quantity} 
                readOnly 
                className="w-12 text-center bg-transparent border-none focus:ring-0 text-gray-900 dark:text-white font-medium [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
              />
              <button 
                onClick={() => setQuantity(quantity + 1)}
                className="px-4 py-3 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-r-lg"
                disabled={!inStock}
              >
                +
              </button>
            </div>
            
            <fetcher.Form method="post" className="flex-1">
                <input type="hidden" name="intent" value="add_to_cart" />
                <input type="hidden" name="productId" value={(product.id ?? "").toString()} />
                <input type="hidden" name="quantity" value={quantity.toString()} />
                <button 
                  type="submit"
                  className={`w-full px-8 py-3 rounded-lg font-bold text-lg shadow-sm transition-all ${
                    inStock 
                      ? "bg-indigo-600 hover:bg-indigo-700 text-white hover:shadow-md active:scale-95" 
                      : "bg-gray-300 dark:bg-gray-700 text-gray-500 cursor-not-allowed"
                  }`}
                  disabled={!inStock || fetcher.state !== "idle"}
                >
                  {fetcher.state !== "idle" ? "Agregando..." : (inStock ? "Agregar al Carrito" : "Sin Stock")}
                </button>
            </fetcher.Form>
          </div>
        </div>
      </div>

      <div className="mb-16 bg-white dark:bg-gray-800 rounded-2xl p-6 sm:p-8 shadow-sm border border-gray-100 dark:border-gray-700">
        <div className="prose dark:prose-invert max-w-none">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Descripción</h3>
          
          <h4 className="text-lg font-semibold mb-2">Características</h4>
          <ul className="list-disc pl-5 space-y-2 text-gray-600 dark:text-gray-300">
            {product.descripcion 
              ? product.descripcion.split('.').filter(Boolean).map((item, idx) => (
                  <li key={idx}>{item.trim()}.</li>
                ))
              : <li>Producto de alta calidad para tu mascota.</li>
            }
          </ul>
        </div>

        {(product.proteinas || product.grasas || product.fibra || product.carbohidratos) && (
          <>
            <hr className="my-8 border-gray-200 dark:border-gray-700" />
            <div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Información Nutrimental</h3>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                <thead className="bg-gray-50 dark:bg-gray-700/50">
                  <tr>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Nutriente</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Cantidad / Porcentaje</th>
                  </tr>
                </thead>
                <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                  {[
                    { label: "Proteína", value: product.proteinas ? `${product.proteinas}%` : null },
                    { label: "Grasa", value: product.grasas ? `${product.grasas}%` : null },
                    { label: "Fibra", value: product.fibra ? `${product.fibra}%` : null },
                    { label: "Carbohidratos", value: product.carbohidratos ? `${product.carbohidratos}%` : null },
                  ].filter(row => row.value).map((row, idx) => (
                    <tr key={idx}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">{row.label}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">{row.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          </>
        )}
      </div>

      {relatedProducts.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">También te podría gustar</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((related) => (
              <Link 
                key={related.id ?? "unknown"} 
                to={`/store/${related.id ?? ""}`}
                className="group bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden hover:shadow-lg transition-all"
              >
                <div className="relative h-40 bg-gray-100 dark:bg-gray-700 flex items-center justify-center overflow-hidden">
                  <span className="text-4xl select-none transform group-hover:scale-110 transition-transform">📦</span>
                </div>
                <div className="p-4">
                  <h3 className="text-base font-bold text-gray-900 dark:text-white truncate">{related.nombre}</h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">{related.marca}</p>
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-indigo-600 dark:text-indigo-400">${Number(related.precio).toFixed(2)}</span>
                    <span className="text-xs text-indigo-600 hover:underline">Ver detalles</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}