import { Form, useNavigation, Link} from "react-router";
import { useState } from "react";
import type { getBrands, productEnums } from "../../../server/admin.server";
import type { getProductById } from "../../../server/store.server";
import { productoFotos } from "../../../database/schema";

type Product = Awaited<ReturnType<typeof getProductById>>;
type Brands = Awaited<ReturnType<typeof getBrands>>;
type Enums = typeof productEnums;

interface ProductFormProps {
  product?: Product;
  brands: Brands;
  enums: Enums;
}

const Input = ({ className, ...props }: React.InputHTMLAttributes<HTMLInputElement>) => (
    <input {...props} className={`block w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-colors ${className || ''}`} />
);

const Select = ({ className, ...props }: React.SelectHTMLAttributes<HTMLSelectElement>) => (
    <select {...props} className={`block w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-colors ${className || ''}`} />
);

const TextArea = ({ className, ...props }: React.TextareaHTMLAttributes<HTMLTextAreaElement>) => (
    <textarea {...props} className={`block w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-colors ${className || ''}`} />
);

const Label = ({ children, htmlFor }: { children: React.ReactNode, htmlFor: string }) => (
    <label htmlFor={htmlFor} className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{children}</label>
);

export function ProductForm({ product, brands, enums }: ProductFormProps) {
    const navigation = useNavigation();
    const [activeTab, setActiveTab] = useState<'general' | 'classification' | 'nutrition'>('general');
    const isSubmitting = navigation.state === "submitting";
    const [isDragging, setIsDragging] = useState(false);
    
    type ProductWithPhotos = Product & { productoFotos?: (typeof productoFotos.$inferSelect)[] };

    const getInitialImage = () => {
        const photos = (product as ProductWithPhotos)?.productoFotos;
        if (Array.isArray(photos) && photos.length > 0) {
            return photos.find((p: any) => p.principal)?.url || photos[0].url;
        }
        return null;
    };

    const [preview, setPreview] = useState<string | null>(getInitialImage());

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => setPreview(reader.result as string);
            reader.readAsDataURL(file);
        }
    };

    return (
        <Form method="post" id="product-form" className="flex flex-col h-full" encType="multipart/form-data">
            <div className="flex border-b border-gray-200 dark:border-gray-700 px-6">
                <button
                    type="button"
                    onClick={() => setActiveTab('general')}
                    className={`py-4 px-4 text-sm font-medium border-b-2 transition-colors ${activeTab === 'general' ? 'border-indigo-500 text-indigo-600 dark:text-indigo-400' : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'}`}
                >
                    General e Inventario
                </button>
                <button
                    type="button"
                    onClick={() => setActiveTab('classification')}
                    className={`py-4 px-4 text-sm font-medium border-b-2 transition-colors ${activeTab === 'classification' ? 'border-indigo-500 text-indigo-600 dark:text-indigo-400' : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'}`}
                >
                    Clasificación
                </button>
                <button
                    type="button"
                    onClick={() => setActiveTab('nutrition')}
                    className={`py-4 px-4 text-sm font-medium border-b-2 transition-colors ${activeTab === 'nutrition' ? 'border-indigo-500 text-indigo-600 dark:text-indigo-400' : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'}`}
                >
                    Análisis Nutricional
                </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
                
                <div className={activeTab === 'general' ? 'block space-y-6' : 'hidden'}>
                    <div className="mt-6 grid grid-cols-1 gap-y-6 sm:grid-cols-6 sm:gap-x-6">
                        <div className="sm:col-span-4">
                            <Label htmlFor="nombre">Nombre del Producto</Label>
                            <Input type="text" name="nombre" id="nombre" defaultValue={product?.nombre} required />
                        </div>
                        <div className="sm:col-span-2">
                            <Label htmlFor="codigo">SKU / Código</Label>
                            <Input type="text" name="codigo" id="codigo" defaultValue={product?.codigo} required />
                        </div>
                        <div className="sm:col-span-3">
                            <Label htmlFor="marcaId">Marca</Label>
                            <Select name="marcaId" id="marcaId" defaultValue={product?.marcaId ?? ""} required>
                                <option value="" disabled>Selecciona una marca</option>
                                {brands.map(brand => <option key={brand.id} value={brand.id}>{brand.nombre}</option>)}
                            </Select>
                        </div>
                        <div className="sm:col-span-3">
                            <Label htmlFor="precio">Precio</Label>
                            <Input type="number" name="precio" id="precio" defaultValue={product?.precio ?? ""} step="0.01" required />
                        </div>
                        <div className="sm:col-span-3">
                            <Label htmlFor="stock">Cantidad en Stock</Label>
                            <Input type="number" name="stock" id="stock" defaultValue={product?.stock ?? 0} required />
                        </div>
                        <div className="sm:col-span-3">
                            <Label htmlFor="cantidad">Contenido Neto</Label>
                            <div className="flex gap-2">
                                <Input type="number" name="cantidad" id="cantidad" defaultValue={product?.cantidad ?? 1} step="0.01" required className="flex-1" placeholder="Ej. 1.5" />
                                <Select name="unidad" id="unidad" defaultValue={product?.unidad ?? "PIEZA"} className="w-28">
                                    <option value="KG">KG</option>
                                    <option value="G">G</option>
                                    <option value="L">L</option>
                                    <option value="ML">ML</option>
                                    <option value="LB">LB</option>
                                    <option value="OZ">OZ</option>
                                    <option value="PIEZA">PZA</option>
                                </Select>
                            </div>
                        </div>
                         <div className="sm:col-span-3">
                            <Label htmlFor="tipoEmpaque">Tipo de Empaque</Label>
                            <Select name="tipoEmpaque" id="tipoEmpaque" defaultValue={product?.tipoEmpaque ?? ""}>
                                <option value="">N/A</option>
                                {enums.tipoEmpaque.map(e => <option key={e} value={e}>{e}</option>)}
                            </Select>
                        </div>
                        <div className="sm:col-span-6">
                            <Label htmlFor="image">Imagen del Producto</Label>
                            <div className={`mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-dashed rounded-lg transition-colors cursor-pointer relative ${isDragging ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20' : 'border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700/50'}`}>
                                <input 
                                    type="file" 
                                    name="imagen" 
                                    id="image" 
                                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" 
                                    accept="image/*" 
                                    onChange={handleFileChange}
                                    onDragEnter={() => setIsDragging(true)}
                                    onDragLeave={() => setIsDragging(false)}
                                    onDrop={() => setIsDragging(false)}
                                />
                                <div className="space-y-1 text-center">
                                    {preview ? (
                                        <img src={preview} alt="Vista previa" className="mx-auto h-48 object-contain rounded-md" />
                                    ) : (
                                        <>
                                            <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
                                                <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                            <div className="flex text-sm text-gray-600 dark:text-gray-400 justify-center">
                                                <span className="relative cursor-pointer bg-white dark:bg-gray-800 rounded-md font-medium text-indigo-600 hover:text-indigo-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-indigo-500">
                                                    Subir un archivo
                                                </span>
                                                <p className="pl-1">o arrastrar y soltar</p>
                                            </div>
                                        </>
                                    )}
                                    <p className="text-xs text-gray-500 dark:text-gray-400">PNG, JPG, GIF hasta 10MB</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className={activeTab === 'classification' ? 'block space-y-6' : 'hidden'}>
                    <div className="mt-6 grid grid-cols-1 gap-y-6 sm:grid-cols-6 sm:gap-x-6">
                        <div className="sm:col-span-2">
                            <Label htmlFor="especie">Especie</Label>
                            <Select name="especie" id="especie" defaultValue={product?.especie ?? ""} required>
                                {enums.especie.map(e => <option key={e} value={e}>{e}</option>)}
                            </Select>
                        </div>
                        <div className="sm:col-span-2">
                            <Label htmlFor="edadRecomendada">Edad Recomendada</Label>
                            <Select name="edadRecomendada" id="edadRecomendada" defaultValue={product?.edadRecomendada ?? ""}>
                                <option value="">Todas las edades</option>
                                {enums.edadRecomendada.map(e => <option key={e} value={e}>{e}</option>)}
                            </Select>
                        </div>
                        <div className="sm:col-span-2">
                            <Label htmlFor="tamanoRecomendado">Tamaño Recomendado</Label>
                            <Select name="tamanoRecomendado" id="tamanoRecomendado" defaultValue={product?.tamanoRecomendado ?? ""}>
                                <option value="">Todos los tamaños</option>
                                {enums.tamanoRecomendado.map(e => <option key={e} value={e}>{e}</option>)}
                            </Select>
                        </div>
                        <div className="sm:col-span-3">
                            <Label htmlFor="tipoAlimento">Tipo de Alimento</Label>
                             <Select name="tipoAlimento" id="tipoAlimento" defaultValue={product?.tipoAlimento ?? ""}>
                                <option value="">N/A</option>
                                {enums.tipoAlimento.map(e => <option key={e} value={e}>{e}</option>)}
                            </Select>
                        </div>
                        <div className="sm:col-span-3">
                            <Label htmlFor="saborPrincipal">Sabor Principal</Label>
                            <Input type="text" name="saborPrincipal" id="saborPrincipal" defaultValue={product?.saborPrincipal ?? ""} />
                        </div>
                    </div>
                </div>

                 <div className={activeTab === 'nutrition' ? 'block space-y-6' : 'hidden'}>
                    <div className="mt-6 grid grid-cols-2 gap-y-6 sm:grid-cols-4 sm:gap-x-6">
                        <div>
                            <Label htmlFor="proteinas">Proteína (%)</Label>
                            <Input type="number" name="proteinas" id="proteinas" defaultValue={product?.proteinas ?? ""} step="0.1" />
                        </div>
                        <div>
                            <Label htmlFor="grasas">Grasa (%)</Label>
                            <Input type="number" name="grasas" id="grasas" defaultValue={product?.grasas ?? ""} step="0.1" />
                        </div>
                        <div>
                            <Label htmlFor="fibra">Fibra (%)</Label>
                            <Input type="number" name="fibra" id="fibra" defaultValue={product?.fibra ?? ""} step="0.1" />
                        </div>
                        <div>
                            <Label htmlFor="carbohidratos">Carbohidratos (%)</Label>
                            <Input type="number" name="carbohidratos" id="carbohidratos" defaultValue={product?.carbohidratos ?? ""} step="0.1" />
                        </div>
                        <div className="sm:col-span-4">
                            <Label htmlFor="descripcion">Descripción / Características</Label>
                            <TextArea name="descripcion" id="descripcion" rows={4} defaultValue={product?.descripcion ?? ""} />
                        </div>
                    </div>
                </div>
            </div>

            <div className="shrink-0 border-t border-gray-200 dark:border-gray-700 px-4 py-5 sm:px-6">
                <div className="flex justify-end space-x-3">
                    <Link to="/admin/products" className="rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 py-2 px-4 text-sm font-medium text-gray-700 dark:text-gray-200 shadow-sm hover:bg-gray-50 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-colors">
                        Cancelar
                    </Link>
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="inline-flex justify-center rounded-lg border border-transparent bg-indigo-600 py-2 px-4 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50 transition-colors"
                    >
                        {isSubmitting ? "Guardando..." : (product ? "Guardar Cambios" : "Agregar Producto")}
                    </button>
                </div>
            </div>
        </Form>
    );
}