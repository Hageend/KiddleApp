import { relations } from "drizzle-orm/relations";
import { clientes, telefonos, direcciones, preferenciasNotificacion, notificaciones, mascotas, razas, mascotaAlergias, mascotaCondiciones, mascotaOperaciones, mascotaVacunas, mascotaEventosMedicos, documentosMedicos, planesEjercicio, veterinarios, ejerciciosCatalogo, planEjercicioItems, ejercicioEjecuciones, planEjercicioProgreso, mascotaEstadoAnimo, estadoAnimoResumen, mascotaHecesRegistros, mascotaPesoRegistros, hecesResumen, pesoResumen, parametrosAlertaAnimo, parametrosAlertaPeso, parametrosAlertaHeces, alertas, recomendacionesClinicas, productos, productoFotos, etiquetasClinicas, marcas, vistosRecientemente, dietas, dietaItems, proveedores, comprasProveedor, alimentosConsumidos, dietaProgreso, alimentosConsumidosLibre, carritos, pedidos, envios, pagos, facturas, devoluciones, soporteTickets, resenasBase, productoResenas, dietaResenas, planEjercicioResenas, veterinarioResenas, soporteResenas, roles, permisosGranulares, tablasSistema, promocionProductos, promociones, favoritos, carritoItems, comprasProveedorItems, pedidoItems } from "./schema";

export const telefonosRelations = relations(telefonos, ({one}) => ({
	cliente: one(clientes, {
		fields: [telefonos.clienteId],
		references: [clientes.id]
	}),
}));

export const clientesRelations = relations(clientes, ({many}) => ({
	telefonos: many(telefonos),
	direcciones: many(direcciones),
	preferenciasNotificacions: many(preferenciasNotificacion),
	notificaciones: many(notificaciones),
	mascotas: many(mascotas),
	vistosRecientementes: many(vistosRecientemente),
	carritos: many(carritos),
	pedidos: many(pedidos),
	pagos: many(pagos),
	soporteTickets: many(soporteTickets),
	resenasBases: many(resenasBase),
	favoritos: many(favoritos),
}));

export const direccionesRelations = relations(direcciones, ({one, many}) => ({
	cliente: one(clientes, {
		fields: [direcciones.clienteId],
		references: [clientes.id]
	}),
	pedidos: many(pedidos),
}));

export const preferenciasNotificacionRelations = relations(preferenciasNotificacion, ({one}) => ({
	cliente: one(clientes, {
		fields: [preferenciasNotificacion.clienteId],
		references: [clientes.id]
	}),
}));

export const notificacionesRelations = relations(notificaciones, ({one}) => ({
	cliente: one(clientes, {
		fields: [notificaciones.clienteId],
		references: [clientes.id]
	}),
}));

export const mascotasRelations = relations(mascotas, ({one, many}) => ({
	cliente: one(clientes, {
		fields: [mascotas.clienteId],
		references: [clientes.id]
	}),
	raza: one(razas, {
		fields: [mascotas.razaId],
		references: [razas.id]
	}),
	mascotaAlergias: many(mascotaAlergias),
	mascotaCondiciones: many(mascotaCondiciones),
	mascotaOperaciones: many(mascotaOperaciones),
	mascotaVacunas: many(mascotaVacunas),
	mascotaEventosMedicos: many(mascotaEventosMedicos),
	documentosMedicos: many(documentosMedicos),
	planesEjercicios: many(planesEjercicio),
	ejercicioEjecuciones: many(ejercicioEjecuciones),
	mascotaEstadoAnimos: many(mascotaEstadoAnimo),
	estadoAnimoResumen: many(estadoAnimoResumen),
	mascotaHecesRegistros: many(mascotaHecesRegistros),
	mascotaPesoRegistros: many(mascotaPesoRegistros),
	hecesResumen: many(hecesResumen),
	pesoResumen: many(pesoResumen),
	parametrosAlertaAnimos: many(parametrosAlertaAnimo),
	parametrosAlertaPesos: many(parametrosAlertaPeso),
	parametrosAlertaHeces: many(parametrosAlertaHeces),
	alertas: many(alertas),
	alimentosConsumidos: many(alimentosConsumidos),
	dietas: many(dietas),
	alimentosConsumidosLibres: many(alimentosConsumidosLibre),
}));

export const razasRelations = relations(razas, ({many}) => ({
	mascotas: many(mascotas),
	productos: many(productos),
}));

export const mascotaAlergiasRelations = relations(mascotaAlergias, ({one}) => ({
	mascota: one(mascotas, {
		fields: [mascotaAlergias.mascotaId],
		references: [mascotas.id]
	}),
}));

export const mascotaCondicionesRelations = relations(mascotaCondiciones, ({one}) => ({
	mascota: one(mascotas, {
		fields: [mascotaCondiciones.mascotaId],
		references: [mascotas.id]
	}),
}));

export const mascotaOperacionesRelations = relations(mascotaOperaciones, ({one}) => ({
	mascota: one(mascotas, {
		fields: [mascotaOperaciones.mascotaId],
		references: [mascotas.id]
	}),
}));

export const mascotaVacunasRelations = relations(mascotaVacunas, ({one}) => ({
	mascota: one(mascotas, {
		fields: [mascotaVacunas.mascotaId],
		references: [mascotas.id]
	}),
}));

export const mascotaEventosMedicosRelations = relations(mascotaEventosMedicos, ({one}) => ({
	mascota: one(mascotas, {
		fields: [mascotaEventosMedicos.mascotaId],
		references: [mascotas.id]
	}),
}));

export const documentosMedicosRelations = relations(documentosMedicos, ({one}) => ({
	mascota: one(mascotas, {
		fields: [documentosMedicos.mascotaId],
		references: [mascotas.id]
	}),
}));

export const planesEjercicioRelations = relations(planesEjercicio, ({one, many}) => ({
	mascota: one(mascotas, {
		fields: [planesEjercicio.mascotaId],
		references: [mascotas.id]
	}),
	veterinario: one(veterinarios, {
		fields: [planesEjercicio.veterinarioId],
		references: [veterinarios.id]
	}),
	planEjercicioItems: many(planEjercicioItems),
	planEjercicioProgresos: many(planEjercicioProgreso),
	planEjercicioResenas: many(planEjercicioResenas),
}));

export const veterinariosRelations = relations(veterinarios, ({many}) => ({
	planesEjercicios: many(planesEjercicio),
	parametrosAlertaAnimos: many(parametrosAlertaAnimo),
	parametrosAlertaPesos: many(parametrosAlertaPeso),
	parametrosAlertaHeces: many(parametrosAlertaHeces),
	alertas: many(alertas),
	recomendacionesClinicas: many(recomendacionesClinicas),
	dietas: many(dietas),
	veterinarioResenas: many(veterinarioResenas),
}));

export const planEjercicioItemsRelations = relations(planEjercicioItems, ({one}) => ({
	ejerciciosCatalogo: one(ejerciciosCatalogo, {
		fields: [planEjercicioItems.ejercicioId],
		references: [ejerciciosCatalogo.id]
	}),
	planesEjercicio: one(planesEjercicio, {
		fields: [planEjercicioItems.planId],
		references: [planesEjercicio.id]
	}),
}));

export const ejerciciosCatalogoRelations = relations(ejerciciosCatalogo, ({many}) => ({
	planEjercicioItems: many(planEjercicioItems),
	ejercicioEjecuciones: many(ejercicioEjecuciones),
}));

export const ejercicioEjecucionesRelations = relations(ejercicioEjecuciones, ({one}) => ({
	ejerciciosCatalogo: one(ejerciciosCatalogo, {
		fields: [ejercicioEjecuciones.ejercicioId],
		references: [ejerciciosCatalogo.id]
	}),
	mascota: one(mascotas, {
		fields: [ejercicioEjecuciones.mascotaId],
		references: [mascotas.id]
	}),
}));

export const planEjercicioProgresoRelations = relations(planEjercicioProgreso, ({one}) => ({
	planesEjercicio: one(planesEjercicio, {
		fields: [planEjercicioProgreso.planId],
		references: [planesEjercicio.id]
	}),
}));

export const mascotaEstadoAnimoRelations = relations(mascotaEstadoAnimo, ({one}) => ({
	mascota: one(mascotas, {
		fields: [mascotaEstadoAnimo.mascotaId],
		references: [mascotas.id]
	}),
}));

export const estadoAnimoResumenRelations = relations(estadoAnimoResumen, ({one}) => ({
	mascota: one(mascotas, {
		fields: [estadoAnimoResumen.mascotaId],
		references: [mascotas.id]
	}),
}));

export const mascotaHecesRegistrosRelations = relations(mascotaHecesRegistros, ({one}) => ({
	mascota: one(mascotas, {
		fields: [mascotaHecesRegistros.mascotaId],
		references: [mascotas.id]
	}),
}));

export const mascotaPesoRegistrosRelations = relations(mascotaPesoRegistros, ({one}) => ({
	mascota: one(mascotas, {
		fields: [mascotaPesoRegistros.mascotaId],
		references: [mascotas.id]
	}),
}));

export const hecesResumenRelations = relations(hecesResumen, ({one}) => ({
	mascota: one(mascotas, {
		fields: [hecesResumen.mascotaId],
		references: [mascotas.id]
	}),
}));

export const pesoResumenRelations = relations(pesoResumen, ({one}) => ({
	mascota: one(mascotas, {
		fields: [pesoResumen.mascotaId],
		references: [mascotas.id]
	}),
}));

export const parametrosAlertaAnimoRelations = relations(parametrosAlertaAnimo, ({one}) => ({
	mascota: one(mascotas, {
		fields: [parametrosAlertaAnimo.mascotaId],
		references: [mascotas.id]
	}),
	veterinario: one(veterinarios, {
		fields: [parametrosAlertaAnimo.veterinarioId],
		references: [veterinarios.id]
	}),
}));

export const parametrosAlertaPesoRelations = relations(parametrosAlertaPeso, ({one}) => ({
	mascota: one(mascotas, {
		fields: [parametrosAlertaPeso.mascotaId],
		references: [mascotas.id]
	}),
	veterinario: one(veterinarios, {
		fields: [parametrosAlertaPeso.veterinarioId],
		references: [veterinarios.id]
	}),
}));

export const parametrosAlertaHecesRelations = relations(parametrosAlertaHeces, ({one}) => ({
	mascota: one(mascotas, {
		fields: [parametrosAlertaHeces.mascotaId],
		references: [mascotas.id]
	}),
	veterinario: one(veterinarios, {
		fields: [parametrosAlertaHeces.veterinarioId],
		references: [veterinarios.id]
	}),
}));

export const alertasRelations = relations(alertas, ({one, many}) => ({
	mascota: one(mascotas, {
		fields: [alertas.mascotaId],
		references: [mascotas.id]
	}),
	veterinario: one(veterinarios, {
		fields: [alertas.veterinarioId],
		references: [veterinarios.id]
	}),
	recomendacionesClinicas: many(recomendacionesClinicas),
}));

export const recomendacionesClinicasRelations = relations(recomendacionesClinicas, ({one}) => ({
	alerta: one(alertas, {
		fields: [recomendacionesClinicas.alertaId],
		references: [alertas.id]
	}),
	veterinario: one(veterinarios, {
		fields: [recomendacionesClinicas.veterinarioId],
		references: [veterinarios.id]
	}),
}));

export const productoFotosRelations = relations(productoFotos, ({one}) => ({
	producto: one(productos, {
		fields: [productoFotos.productoId],
		references: [productos.id]
	}),
}));

export const productosRelations = relations(productos, ({one, many}) => ({
	productoFotos: many(productoFotos),
	etiquetasClinica: one(etiquetasClinicas, {
		fields: [productos.etiquetasClinicasId],
		references: [etiquetasClinicas.id]
	}),
	marca: one(marcas, {
		fields: [productos.marcaId],
		references: [marcas.id]
	}),
	raza: one(razas, {
		fields: [productos.razaId],
		references: [razas.id]
	}),
	vistosRecientementes: many(vistosRecientemente),
	dietaItems: many(dietaItems),
	alimentosConsumidos: many(alimentosConsumidos),
	productoResenas: many(productoResenas),
	promocionProductos: many(promocionProductos),
	favoritos: many(favoritos),
	carritoItems: many(carritoItems),
	comprasProveedorItems: many(comprasProveedorItems),
	pedidoItems: many(pedidoItems),
}));

export const etiquetasClinicasRelations = relations(etiquetasClinicas, ({many}) => ({
	productos: many(productos),
}));

export const marcasRelations = relations(marcas, ({many}) => ({
	productos: many(productos),
}));

export const vistosRecientementeRelations = relations(vistosRecientemente, ({one}) => ({
	cliente: one(clientes, {
		fields: [vistosRecientemente.clienteId],
		references: [clientes.id]
	}),
	producto: one(productos, {
		fields: [vistosRecientemente.productoId],
		references: [productos.id]
	}),
}));

export const dietaItemsRelations = relations(dietaItems, ({one}) => ({
	dieta: one(dietas, {
		fields: [dietaItems.dietaId],
		references: [dietas.id]
	}),
	producto: one(productos, {
		fields: [dietaItems.productoId],
		references: [productos.id]
	}),
}));

export const dietasRelations = relations(dietas, ({one, many}) => ({
	dietaItems: many(dietaItems),
	mascota: one(mascotas, {
		fields: [dietas.mascotaId],
		references: [mascotas.id]
	}),
	veterinario: one(veterinarios, {
		fields: [dietas.veterinarioId],
		references: [veterinarios.id]
	}),
	dietaProgresos: many(dietaProgreso),
	dietaResenas: many(dietaResenas),
}));

export const comprasProveedorRelations = relations(comprasProveedor, ({one, many}) => ({
	proveedore: one(proveedores, {
		fields: [comprasProveedor.proveedorId],
		references: [proveedores.id]
	}),
	comprasProveedorItems: many(comprasProveedorItems),
}));

export const proveedoresRelations = relations(proveedores, ({many}) => ({
	comprasProveedors: many(comprasProveedor),
}));

export const alimentosConsumidosRelations = relations(alimentosConsumidos, ({one}) => ({
	mascota: one(mascotas, {
		fields: [alimentosConsumidos.mascotaId],
		references: [mascotas.id]
	}),
	producto: one(productos, {
		fields: [alimentosConsumidos.productoId],
		references: [productos.id]
	}),
}));

export const dietaProgresoRelations = relations(dietaProgreso, ({one}) => ({
	dieta: one(dietas, {
		fields: [dietaProgreso.dietaId],
		references: [dietas.id]
	}),
}));

export const alimentosConsumidosLibreRelations = relations(alimentosConsumidosLibre, ({one}) => ({
	mascota: one(mascotas, {
		fields: [alimentosConsumidosLibre.mascotaId],
		references: [mascotas.id]
	}),
}));

export const carritosRelations = relations(carritos, ({one, many}) => ({
	cliente: one(clientes, {
		fields: [carritos.clienteId],
		references: [clientes.id]
	}),
	carritoItems: many(carritoItems),
}));

export const enviosRelations = relations(envios, ({one}) => ({
	pedido: one(pedidos, {
		fields: [envios.pedidoId],
		references: [pedidos.id]
	}),
}));

export const pedidosRelations = relations(pedidos, ({one, many}) => ({
	envios: many(envios),
	cliente: one(clientes, {
		fields: [pedidos.clienteId],
		references: [clientes.id]
	}),
	direccione: one(direcciones, {
		fields: [pedidos.direccionEnvioId],
		references: [direcciones.id]
	}),
	pagos: many(pagos),
	facturas: many(facturas),
	devoluciones: many(devoluciones),
	pedidoItems: many(pedidoItems),
}));

export const pagosRelations = relations(pagos, ({one}) => ({
	cliente: one(clientes, {
		fields: [pagos.clienteId],
		references: [clientes.id]
	}),
	pedido: one(pedidos, {
		fields: [pagos.pedidoId],
		references: [pedidos.id]
	}),
}));

export const facturasRelations = relations(facturas, ({one}) => ({
	pedido: one(pedidos, {
		fields: [facturas.pedidoId],
		references: [pedidos.id]
	}),
}));

export const devolucionesRelations = relations(devoluciones, ({one}) => ({
	pedido: one(pedidos, {
		fields: [devoluciones.pedidoId],
		references: [pedidos.id]
	}),
}));

export const soporteTicketsRelations = relations(soporteTickets, ({one, many}) => ({
	cliente: one(clientes, {
		fields: [soporteTickets.clienteId],
		references: [clientes.id]
	}),
	soporteResenas: many(soporteResenas),
}));

export const resenasBaseRelations = relations(resenasBase, ({one}) => ({
	cliente: one(clientes, {
		fields: [resenasBase.clienteId],
		references: [clientes.id]
	}),
}));

export const productoResenasRelations = relations(productoResenas, ({one}) => ({
	producto: one(productos, {
		fields: [productoResenas.productoId],
		references: [productos.id]
	}),
}));

export const dietaResenasRelations = relations(dietaResenas, ({one}) => ({
	dieta: one(dietas, {
		fields: [dietaResenas.dietaId],
		references: [dietas.id]
	}),
}));

export const planEjercicioResenasRelations = relations(planEjercicioResenas, ({one}) => ({
	planesEjercicio: one(planesEjercicio, {
		fields: [planEjercicioResenas.planEjercicioId],
		references: [planesEjercicio.id]
	}),
}));

export const veterinarioResenasRelations = relations(veterinarioResenas, ({one}) => ({
	veterinario: one(veterinarios, {
		fields: [veterinarioResenas.veterinarioId],
		references: [veterinarios.id]
	}),
}));

export const soporteResenasRelations = relations(soporteResenas, ({one}) => ({
	soporteTicket: one(soporteTickets, {
		fields: [soporteResenas.soporteTicketId],
		references: [soporteTickets.id]
	}),
}));

export const permisosGranularesRelations = relations(permisosGranulares, ({one}) => ({
	role: one(roles, {
		fields: [permisosGranulares.rolId],
		references: [roles.id]
	}),
	tablasSistema: one(tablasSistema, {
		fields: [permisosGranulares.tablaId],
		references: [tablasSistema.id]
	}),
}));

export const rolesRelations = relations(roles, ({many}) => ({
	permisosGranulares: many(permisosGranulares),
}));

export const tablasSistemaRelations = relations(tablasSistema, ({many}) => ({
	permisosGranulares: many(permisosGranulares),
}));

export const promocionProductosRelations = relations(promocionProductos, ({one}) => ({
	producto: one(productos, {
		fields: [promocionProductos.productoId],
		references: [productos.id]
	}),
	promocione: one(promociones, {
		fields: [promocionProductos.promocionId],
		references: [promociones.id]
	}),
}));

export const promocionesRelations = relations(promociones, ({many}) => ({
	promocionProductos: many(promocionProductos),
}));

export const favoritosRelations = relations(favoritos, ({one}) => ({
	cliente: one(clientes, {
		fields: [favoritos.clienteId],
		references: [clientes.id]
	}),
	producto: one(productos, {
		fields: [favoritos.productoId],
		references: [productos.id]
	}),
}));

export const carritoItemsRelations = relations(carritoItems, ({one}) => ({
	carrito: one(carritos, {
		fields: [carritoItems.carritoId],
		references: [carritos.id]
	}),
	producto: one(productos, {
		fields: [carritoItems.productoId],
		references: [productos.id]
	}),
}));

export const comprasProveedorItemsRelations = relations(comprasProveedorItems, ({one}) => ({
	comprasProveedor: one(comprasProveedor, {
		fields: [comprasProveedorItems.compraId],
		references: [comprasProveedor.id]
	}),
	producto: one(productos, {
		fields: [comprasProveedorItems.productoId],
		references: [productos.id]
	}),
}));

export const pedidoItemsRelations = relations(pedidoItems, ({one}) => ({
	pedido: one(pedidos, {
		fields: [pedidoItems.pedidoId],
		references: [pedidos.id]
	}),
	producto: one(productos, {
		fields: [pedidoItems.productoId],
		references: [productos.id]
	}),
}));