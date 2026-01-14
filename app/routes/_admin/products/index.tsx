import type { LoaderFunctionArgs, ActionFunctionArgs } from "react-router";
import { useLoaderData, Link, Form, useFetcher, useSearchParams, data } from "react-router";
import { useState, useEffect } from "react";
import { getAdminProducts, deleteProduct, updateProduct } from "../../../../server/admin.server";
import { requireUserId } from "../../../../server/auth.server";
import { productoFotos } from "../../../../database/schema";

export async function loader({ request }: LoaderFunctionArgs) {
  await requireUserId(request);
  const url = new URL(request.url);
  const query = url.searchParams.get("q");
  const products = await getAdminProducts(query);
  return { products };
}

export async function action({ request }: ActionFunctionArgs) {
    await requireUserId(request);
    const formData = await request.formData();
    const intent = formData.get("intent");
    const productId = Number(formData.get("productId"));

    if (isNaN(productId)) {
        return data({ error: "Invalid Product ID" }, { status: 400 });
    }

    if (intent === "delete_product") {
        await deleteProduct(productId);
        return { success: true };
    }

    if (intent === "update_stock") {
        const stock = Number(formData.get("stock"));
        if (isNaN(stock) || stock < 0) {
            return data({ error: "Invalid stock amount" }, { status: 400 });
        }
        await updateProduct(productId, { stock });
        return { success: true };
    }
    
    if (intent === "toggle_status") {
        const currentStatus = formData.get("currentStatus") === "true";
        await updateProduct(productId, { activo: !currentStatus });
        return { success: true };
    }

    return data({ error: "Invalid intent" }, { status: 400 });
}


function ProductRow({ product: p, deleteFetcher }: { product: any, deleteFetcher: any }) {
    type ProductWithPhotos = typeof p & { productoFotos?: (typeof productoFotos.$inferSelect)[] };
    const product = p as ProductWithPhotos;

    const stockFetcher = useFetcher();
    const statusFetcher = useFetcher();

    const isDeleting = deleteFetcher.state !== "idle" && deleteFetcher.formData?.get("productId") === String(product.id);
    const isUpdatingStock = stockFetcher.state !== "idle";
    const isTogglingStatus = statusFetcher.state !== "idle";

    const stock = isUpdatingStock ? Number(stockFetcher.formData?.get("stock")) : product.stock;
    const isActive = isTogglingStatus ? !(product.activo) : product.activo;

    return (
        <tr className={`border-b border-gray-200 dark:border-gray-700 ${isDeleting ? 'opacity-50' : ''}`}>
            <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center">
                    <div className="shrink-0 h-10 w-10 bg-gray-100 dark:bg-gray-700 rounded-md flex items-center justify-center overflow-hidden">
                        {product.productoFotos && product.productoFotos.length > 0 ? (
                            <img src={product.productoFotos.find((p: any) => p.principal)?.url || product.productoFotos[0].url} alt="" className="w-full h-full object-cover" />
                        ) : (
                            <span className="text-xl">📦</span>
                        )}
                    </div>
                    <div className="ml-4">
                        <div className="text-sm font-bold text-gray-900 dark:text-white">{product.nombre}</div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">{product.marcaNombre}</div>
                    </div>
                </div>
            </td>
            <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-xs text-gray-500 dark:text-gray-400 font-mono bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded w-fit">
                    {product.codigo}
                </div>
            </td>
            <td className="px-6 py-4 whitespace-nowrap">
                <span className="px-2.5 py-0.5 inline-flex text-xs font-medium rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                    {product.tipoAlimento} • {product.especie}
                </span>
            </td>
            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                {new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' }).format(Number(product.precio))}
            </td>
            <td className="px-6 py-4 whitespace-nowrap">
                <stockFetcher.Form method="post" className="flex items-center gap-2">
                    <input type="hidden" name="intent" value="update_stock" />
                    <input type="hidden" name="productId" value={product.id} />
                    <input
                        type="number"
                        name="stock"
                        defaultValue={stock}
                        className={`w-20 px-2 py-1 rounded-lg border transition-colors text-sm shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 ${stock < 10 ? 'border-red-300 text-red-600 font-bold bg-red-50 dark:bg-red-900/20 dark:border-red-800 dark:text-red-400' : 'border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white'}`}
                        onBlur={(e) => {
                            if (Number(e.currentTarget.value) !== product.stock) {
                                stockFetcher.submit(e.currentTarget.form);
                            }
                        }}
                    />
                </stockFetcher.Form>
            </td>
            <td className="px-6 py-4 whitespace-nowrap">
                <statusFetcher.Form method="post">
                    <input type="hidden" name="intent" value="toggle_status" />
                    <input type="hidden" name="productId" value={product.id} />
                    <input type="hidden" name="currentStatus" value={String(product.activo)} />
                    <button
                        type="submit"
                        className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 ${isActive ? 'bg-indigo-600' : 'bg-gray-200 dark:bg-gray-700'}`}
                    >
                        <span className={`inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${isActive ? 'translate-x-5' : 'translate-x-0'}`} />
                    </button>
                </statusFetcher.Form>
            </td>
            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                <div className="flex items-center justify-end gap-4">
                    <Link to={`${product.id}/edit`} className="text-indigo-600 hover:text-indigo-900 dark:text-indigo-400 dark:hover:text-indigo-300">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                            <path d="M17.414 2.586a2 2 0 00-2.828 0L7 10.172V13h2.828l7.586-7.586a2 2 0 000-2.828z" />
                            <path fillRule="evenodd" d="M2 6a2 2 0 012-2h4a1 1 0 010 2H4v10h10v-4a1 1 0 112 0v4a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" clipRule="evenodd" />
                        </svg>
                    </Link>
                    <deleteFetcher.Form method="post">
                        <input type="hidden" name="intent" value="delete_product" />
                        <input type="hidden" name="productId" value={product.id} />
                        <button type="submit" className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300" disabled={isDeleting}>
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm4 0a1 1 0 012 0v6a1 1 0 11-2 0V8z" clipRule="evenodd" />
                            </svg>
                        </button>
                    </deleteFetcher.Form>
                </div>
            </td>
        </tr>
    );
}


export default function AdminProducts() {
  const { products } = useLoaderData<typeof loader>();
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q");
  const deleteFetcher = useFetcher();
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
      if (deleteFetcher.state === "idle" && deleteFetcher.data?.success) {
          setShowToast(true);
          const timer = setTimeout(() => setShowToast(false), 3000);
          return () => clearTimeout(timer);
      }
  }, [deleteFetcher.state, deleteFetcher.data]);

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Productos</h1>
        <Link
          to="new"
          className="inline-flex items-center justify-center rounded-md border border-transparent bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:ring-offset-gray-800 gap-2"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
          </svg>
          Agregar Producto
        </Link>
      </div>

      <div className="bg-white dark:bg-gray-800 shadow sm:rounded-lg">
        <div className="p-4 border-b border-gray-200 dark:border-gray-700">
            <Form method="get" className="w-full">
                <input
                    type="search"
                    name="q"
                    defaultValue={query ?? ""}
                    placeholder="Buscar por nombre, SKU o marca..."
                    className="block w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-colors"
                />
            </Form>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-gray-50 dark:bg-gray-700/50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Producto</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">SKU</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Categoría</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Precio</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Stock</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Estado</th>
                <th scope="col" className="relative px-6 py-3"><span className="sr-only">Acciones</span></th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {products.map((product) => (
                <ProductRow key={product.id} product={product} deleteFetcher={deleteFetcher} />
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {showToast && (
          <div className="fixed bottom-4 right-4 bg-gray-900 text-white px-4 py-2 rounded-lg shadow-lg transition-opacity duration-300 z-50 flex items-center gap-2 animate-in fade-in slide-in-from-bottom-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>Producto eliminado correctamente</span>
          </div>
      )}
    </div>
  );
}