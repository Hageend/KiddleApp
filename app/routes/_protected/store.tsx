import { useState, useMemo } from "react";
import { useLoaderData, Link, useFetcher, data } from "react-router";
import type { ActionFunctionArgs } from "react-router";
import { getProducts } from "../../../server/store.server";
import { requireUserId } from "../../../server/auth.server";
import { getCartSession, commitCartSession } from "../../../server/cart.server";
import { productoFotos } from "../../../database/schema";

export async function loader({ request }: { request: Request }) {
  const userId = await requireUserId(request);
  if (typeof userId !== "number") return userId;
  
  const products = await getProducts();
  
  const session = await getCartSession(request);
  const cart = session.get("cart") || [];
  const cartCount = cart.reduce((acc: number, item: any) => acc + item.quantity, 0);

  return { products, cartCount };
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

export default function Store() {
  const { products, cartCount } = useLoaderData<typeof loader>();
  const fetcher = useFetcher();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedSpecies, setSelectedSpecies] = useState<"PERRO" | "GATO" | null>(null);
  const [sortBy, setSortBy] = useState("price-asc");

  type ProductWithPhotos = (typeof products)[0] & { productoFotos?: (typeof productoFotos.$inferSelect)[] };

  const categories = useMemo(() => {
    const cats = new Set<string>();
    products.forEach(p => {
        if (p.tipoAlimento) cats.add(p.tipoAlimento);
    });
    return Array.from(cats);
  }, [products]);

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesSearch = (product.nombre || "").toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategories.length === 0 || (product.tipoAlimento && selectedCategories.includes(product.tipoAlimento));
      const matchesSpecies = selectedSpecies === null || product.especie === selectedSpecies;
      return matchesSearch && matchesCategory && matchesSpecies;
    }).sort((a, b) => {
      if (sortBy === "price-asc") return Number(a.precio) - Number(b.precio);
      if (sortBy === "price-desc") return Number(b.precio) - Number(a.precio);
      return 0;
    });
  }, [products, searchQuery, selectedCategories, sortBy, selectedSpecies]);

  const toggleCategory = (category: string) => {
    setSelectedCategories(prev =>
      prev.includes(category) ? prev.filter(c => c !== category) : [...prev, category]
    );
  };

  return (
    <div className="container mx-auto px-4 py-8 pb-24">
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Tienda Kiddle</h1>
        
        <div className="flex items-center gap-4 w-full md:w-auto">
            <div className="relative flex-1 md:w-80">
                <input 
                    type="text" 
                    placeholder="Buscar productos..." 
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 dark:bg-gray-700 dark:text-white"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
                <svg className="w-5 h-5 text-gray-400 absolute left-3 top-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
            </div>

            <Link to="/cart" className="relative p-2 text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
                {cartCount > 0 && (
                    <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-red-600 rounded-full">{cartCount}</span>
                )}
            </Link>
        </div>
      </div>
      
      <div className="flex flex-col lg:flex-row gap-8">
        <aside className="w-full lg:w-64 shrink-0 space-y-8">
            <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm border border-gray-100 dark:border-gray-700">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Mascota</h3>
                <div className="space-y-2">
                    <label className="flex items-center space-x-2 cursor-pointer">
                        <input 
                            type="radio" 
                            name="species"
                            checked={selectedSpecies === null}
                            onChange={() => setSelectedSpecies(null)}
                            className="text-indigo-600 focus:ring-indigo-500"
                        />
                        <span className="text-gray-600 dark:text-gray-300 text-sm">Todos</span>
                    </label>
                    <label className="flex items-center space-x-2 cursor-pointer">
                        <input 
                            type="radio" 
                            name="species"
                            checked={selectedSpecies === "PERRO"}
                            onChange={() => setSelectedSpecies("PERRO")}
                            className="text-indigo-600 focus:ring-indigo-500"
                        />
                        <span className="text-gray-600 dark:text-gray-300 text-sm">Perro</span>
                    </label>
                    <label className="flex items-center space-x-2 cursor-pointer">
                        <input 
                            type="radio" 
                            name="species"
                            checked={selectedSpecies === "GATO"}
                            onChange={() => setSelectedSpecies("GATO")}
                            className="text-indigo-600 focus:ring-indigo-500"
                        />
                        <span className="text-gray-600 dark:text-gray-300 text-sm">Gato</span>
                    </label>
                </div>
            </div>

            <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm border border-gray-100 dark:border-gray-700">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Categorías</h3>
                <div className="space-y-2">
                    {categories.length > 0 ? categories.map(cat => (
                        <label key={cat} className="flex items-center space-x-2 cursor-pointer">
                            <input 
                                type="checkbox" 
                                checked={selectedCategories.includes(cat)}
                                onChange={() => toggleCategory(cat)}
                                className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                            />
                            <span className="text-gray-600 dark:text-gray-300 text-sm">{cat}</span>
                        </label>
                    )) : <p className="text-sm text-gray-500">Sin categorías</p>}
                </div>
            </div>
        </aside>

        <div className="flex-1">
            <div className="flex justify-end mb-6">
                <select 
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="block w-48 pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                >
                    <option value="price-asc">Precio: Menor a Mayor</option>
                    <option value="price-desc">Precio: Mayor a Menor</option>
                </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredProducts.map((p) => {
                    const product = p as ProductWithPhotos;
                    return (
                    <Link 
                        key={product.id ?? "unknown"} 
                        to={`/store/${product.id ?? ""}`}
                        className="group bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col cursor-pointer"
                    >
                        <div className="relative h-48 bg-gray-100 dark:bg-gray-700 flex items-center justify-center overflow-hidden">
                             {product.productoFotos && product.productoFotos.length > 0 ? (
                                <img src={product.productoFotos.find((p: any) => p.principal)?.url || product.productoFotos[0].url} alt={product.nombre} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" />
                             ) : (
                                <span className="text-6xl select-none transform group-hover:scale-110 transition-transform duration-500">📦</span>
                             )}
                             {product.tipoAlimento && (
                                <span className="absolute top-2 right-2 bg-white/90 dark:bg-gray-900/90 backdrop-blur text-xs font-bold px-2 py-1 rounded text-gray-600 dark:text-gray-300">
                                    {product.tipoAlimento}
                                </span>
                             )}
                        </div>

                        <div className="p-4 flex flex-col flex-1">
                            <h3 className="text-lg font-bold text-gray-900 dark:text-white truncate" title={product.nombre || ""}>
                                {product.nombre}
                            </h3>
                            <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                                {product.marca || "Kiddle"}
                            </p>
                            
                            <div className="flex items-center mb-3">
                                {[...Array(5)].map((_, i) => (
                                    <svg key={i} className={`w-4 h-4 ${i < 4 ? 'text-yellow-400' : 'text-gray-300'}`} fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                    </svg>
                                ))}
                                <span className="text-xs text-gray-400 ml-1">(4.0)</span>
                            </div>

                            <div className="flex items-center justify-between mt-auto">
                                <span className="text-xl font-bold text-gray-900 dark:text-white">
                                    ${Number(product.precio).toFixed(2)}
                                </span>
                                <button 
                                    onClick={(e) => {
                                        e.preventDefault();
                                        fetcher.submit({ intent: "add_to_cart", productId: (product.id ?? 0).toString(), quantity: "1" }, { method: "post" });
                                    }}
                                    className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg transition-colors shadow-sm hover:shadow-md"
                                >
                                    Agregar
                                </button>
                            </div>
                        </div>
                    </Link>
                );
                })}
            </div>
            
            {filteredProducts.length === 0 && (
                <div className="text-center py-12 text-gray-500 dark:text-gray-400">
                    No se encontraron productos con los filtros seleccionados.
                </div>
            )}
        </div>
      </div>
    </div>
  );
}
