import { pgTable, check, serial, varchar, text, index, unique, timestamp, foreignKey, integer, boolean, date, numeric, smallint, time, primaryKey, pgEnum } from "drizzle-orm/pg-core"
import { sql } from "drizzle-orm"

export const alergiaTipoEnum = pgEnum("alergia_tipo_enum", ['ALIMENTO', 'MEDICAMENTO', 'AMBIENTE'])
export const alertaEstadoEnum = pgEnum("alerta_estado_enum", ['PENDIENTE', 'ATENDIDA', 'CERRADA'])
export const alertaTipoEnum = pgEnum("alerta_tipo_enum", ['ANIMO', 'PESO', 'HECES'])
export const animoCategoriaEnum = pgEnum("animo_categoria_enum", ['POSITIVO', 'NEUTRO', 'NEGATIVO'])
export const carritoEstadoEnum = pgEnum("carrito_estado_enum", ['ABIERTO', 'CERRADO'])
export const comprasEstadoEnum = pgEnum("compras_estado_enum", ['PENDIENTE', 'EN_PROCESO', 'ENTREGADO', 'CANCELADO'])
export const cuponAlcanceEnum = pgEnum("cupon_alcance_enum", ['PRODUCTO', 'CATEGORIA', 'MARCA', 'CARRITO'])
export const cuponEstadoEnum = pgEnum("cupon_estado_enum", ['ACTIVO', 'INACTIVO', 'VENCIDO'])
export const cuponTipoEnum = pgEnum("cupon_tipo_enum", ['PORCENTAJE', 'MONTO', 'ENVIO_GRATIS'])
export const devolucionEstadoEnum = pgEnum("devolucion_estado_enum", ['SOLICITADA', 'APROBADA', 'REEMBOLSADA', 'RECHAZADA'])
export const diasSemanaEnum = pgEnum("dias_semana_enum", ['LUNES', 'MARTES', 'MIERCOLES', 'JUEVES', 'VIERNES', 'SABADO', 'DOMINGO'])
export const dietaEstadoEnum = pgEnum("dieta_estado_enum", ['ACTIVA', 'ABORTADA', 'COMPLETADA'])
export const dietaFrecuenciaEnum = pgEnum("dieta_frecuencia_enum", ['DIARIA', 'SEMANAL', 'CADA_2_DIAS', 'CADA_3_DIAS', 'CADA_4_DIAS', 'CADA_5_DIAS', 'CADA_6_DIAS'])
export const docTipoEnum = pgEnum("doc_tipo_enum", ['PDF', 'JPG', 'PNG', 'SVG'])
export const ejercicioNivelEnum = pgEnum("ejercicio_nivel_enum", ['BASICO', 'INTERMEDIO', 'AVANZADO'])
export const envioEstadoEnum = pgEnum("envio_estado_enum", ['CREADO', 'EN_TRANSITO', 'ENTREGADO'])
export const envioServicioEnum = pgEnum("envio_servicio_enum", ['ESTANDAR', 'EXPRESS'])
export const especieEnum = pgEnum("especie_enum", ['PERRO', 'GATO'])
export const estadoNotificacionEnum = pgEnum("estado_notificacion_enum", ['ENTREGADA', 'VISTA', 'NO_VISTA'])
export const estadoSimpleEnum = pgEnum("estado_simple_enum", ['ACTIVO', 'INACTIVO'])
export const eventoEstadoEnum = pgEnum("evento_estado_enum", ['ACTIVO', 'RESUELTO'])
export const gravedadEnum = pgEnum("gravedad_enum", ['LEVE', 'MEDIA', 'ALTA'])
export const hecesColorEnum = pgEnum("heces_color_enum", ['CAFE', 'AMARILLO', 'VERDE', 'NEGRO', 'ROJO', 'BLANCO', 'NARANJA', 'GRIS', 'OTRO'])
export const hecesConsistenciaEnum = pgEnum("heces_consistencia_enum", ['DURA', 'MEDIA', 'BLANDA', 'LIQUIDA', 'PASTOSA', 'OTRA'])
export const imagenFormatoEnum = pgEnum("imagen_formato_enum", ['JPG', 'PNG', 'WEBP'])
export const intensidadEnum = pgEnum("intensidad_enum", ['BAJA', 'MEDIA', 'ALTA'])
export const mascotaEstadoEnum = pgEnum("mascota_estado_enum", ['ACTIVO', 'INACTIVO', 'FALLECIDO'])
export const metodoEvalEnum = pgEnum("metodo_eval_enum", ['SIMPLE', 'PROMEDIO', 'MEDIANA', 'PUNTAJE'])
export const monedaMxnUsdEnum = pgEnum("moneda_mxn_usd_enum", ['MXN', 'USD'])
export const notifFrecuenciaEnum = pgEnum("notif_frecuencia_enum", ['INMEDIATA', 'DIARIA', 'SEMANAL'])
export const operacionEnum = pgEnum("operacion_enum", ['SELECT', 'INSERT', 'UPDATE', 'DELETE'])
export const ordenEnum = pgEnum("orden_enum", ['PRIMERO', 'SEGUNDO', 'TERCERO', 'CUARTO', 'QUINTO', 'SEXTO', 'SEPTIMO', 'OCTAVO'])
export const origenAlertaEnum = pgEnum("origen_alerta_enum", ['MANUAL', 'SISTEMA'])
export const pagoEstadoEnum = pgEnum("pago_estado_enum", ['PENDIENTE', 'CONFIRMADO', 'FALLIDO', 'REEMBOLSADO'])
export const pagoTipoEnum = pgEnum("pago_tipo_enum", ['CARGO', 'REEMBOLSO'])
export const pagosMetodoEnum = pgEnum("pagos_metodo_enum", ['TARJETA', 'SPEI', 'PAYPAL', 'TRANSFERENCIA', 'EFECTIVO'])
export const pedidoEstadoEnum = pgEnum("pedido_estado_enum", ['PENDIENTE', 'CONFIRMADO', 'ENVIADO', 'ENTREGADO', 'CANCELADO'])
export const periodoEnum = pgEnum("periodo_enum", ['DIA', 'SEMANA', 'MES'])
export const planEstadoEnum = pgEnum("plan_estado_enum", ['ACTIVO', 'ABORTADO', 'COMPLETADO'])
export const prioridadEnum = pgEnum("prioridad_enum", ['ALTA', 'MEDIA', 'BAJA'])
export const productoEdadEnum = pgEnum("producto_edad_enum", ['CACHORRO', 'ADULTO', 'SENIOR'])
export const productoTipoAlimentoEnum = pgEnum("producto_tipo_alimento_enum", ['SECO', 'HUMEDO', 'MIXTO'])
export const productoTipoEmpaqueEnum = pgEnum("producto_tipo_empaque_enum", ['BOLSA', 'LATA', 'CAJA'])
export const progresoEstadoEnum = pgEnum("progreso_estado_enum", ['COMPLETADO', 'PARCIAL', 'ABORTADO'])
export const recomendacionEstadoEnum = pgEnum("recomendacion_estado_enum", ['PENDIENTE', 'ENVIADA', 'CERRADA'])
export const sensibilidadEnum = pgEnum("sensibilidad_enum", ['BAJA', 'MEDIA', 'ALTA'])
export const sexoEnum = pgEnum("sexo_enum", ['MACHO', 'HEMBRA'])
export const soporteCanalEnum = pgEnum("soporte_canal_enum", ['WEB', 'TELEFONO'])
export const soporteCategoriaEnum = pgEnum("soporte_categoria_enum", ['TECNICA', 'FACTURACION', 'FUNCIONALIDAD'])
export const soporteEstadoEnum = pgEnum("soporte_estado_enum", ['ABIERTO', 'EN_PROCESO', 'CERRADO', 'ESCALADO'])
export const tamanoEnum = pgEnum("tamano_enum", ['PEQUENO', 'MEDIANO', 'GRANDE'])
export const telefonoEnum = pgEnum("telefono_enum", ['MOVIL', 'CASA', 'EMERGENCIAS'])
export const tipoNotificacionEnum = pgEnum("tipo_notificacion_enum", ['PEDIDO', 'DIETA', 'PLAN_EJERCICIO', 'VETERINARIO', 'PRODUCTO', 'ALERTA', 'RECOMENDACION', 'OTRO'])
export const tipoResenaEnum = pgEnum("tipo_resena_enum", ['PRODUCTO', 'DIETA', 'PLAN_EJERCICIO', 'VETERINARIO', 'SOPORTE'])
export const unidadMedidaEnum = pgEnum("unidad_medida_enum", ['KG', 'G', 'ML', 'L', 'PIEZA', 'TAZA', 'CUCHARADA'])


export const razas = pgTable("razas", {
	id: serial().primaryKey().notNull(),
	nombre: varchar({ length: 150 }).notNull(),
	descripcion: text(),
	especie: especieEnum().notNull(),
}, (table) => {
	return {
		chkNombreRazaValido: check("chk_nombre_raza_valido", sql`(nombre)::text !~ '^\s*$'::text`),
	}
});

export const clientes = pgTable("clientes", {
	id: serial().primaryKey().notNull(),
	nombre: varchar({ length: 50 }).notNull(),
	primerApellido: varchar("primer_apellido", { length: 50 }).notNull(),
	segundoApellido: varchar("segundo_apellido", { length: 50 }),
	correo: varchar({ length: 100 }).notNull(),
	contrasenaHash: varchar("contrasena_hash", { length: 255 }).notNull(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	estado: estadoSimpleEnum().default('ACTIVO').notNull(),
}, (table) => {
	return {
		idxClientesCorreoEstado: index("idx_clientes_correo_estado").using("btree", table.correo.asc().nullsLast().op("enum_ops"), table.estado.asc().nullsLast().op("text_ops")),
		idxClientesNombreApellido: index("idx_clientes_nombre_apellido").using("btree", table.nombre.asc().nullsLast().op("text_ops"), table.primerApellido.asc().nullsLast().op("text_ops")),
		uqClientesCorreo: unique("uq_clientes_correo").on(table.correo),
		chkCorreoValido: check("chk_correo_valido", sql`(correo)::text ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$'::text`),
		chkNombreNoVacio: check("chk_nombre_no_vacio", sql`((nombre)::text !~ '^\s*$'::text) AND ((primer_apellido)::text !~ '^\s*$'::text)`),
	}
});

export const telefonos = pgTable("telefonos", {
	id: serial().primaryKey().notNull(),
	clienteId: integer("cliente_id").notNull(),
	telefono: varchar({ length: 15 }).notNull(),
	tipo: telefonoEnum(),
}, (table) => {
	return {
		telefonosClienteIdFkey: foreignKey({
			columns: [table.clienteId],
			foreignColumns: [clientes.id],
			name: "telefonos_cliente_id_fkey"
		}).onDelete("cascade"),
		chkTelefonoFormato: check("chk_telefono_formato", sql`(telefono)::text ~ '^[0-9()+ -]{10,15}$'::text`),
	}
});

export const direcciones = pgTable("direcciones", {
	id: serial().primaryKey().notNull(),
	clienteId: integer("cliente_id").notNull(),
	codigoPostal: varchar("codigo_postal", { length: 5 }).notNull(),
	estado: varchar({ length: 20 }).notNull(),
	municipio: varchar({ length: 20 }),
	colonia: varchar({ length: 30 }).notNull(),
	calle: varchar({ length: 30 }).notNull(),
	numeroExterior: varchar("numero_exterior", { length: 20 }).notNull(),
	numeroInterior: varchar("numero_interior", { length: 20 }),
	referencias: varchar({ length: 50 }),
	principal: boolean().default(false).notNull(),
}, (table) => {
	return {
		direccionesClienteIdFkey: foreignKey({
			columns: [table.clienteId],
			foreignColumns: [clientes.id],
			name: "direcciones_cliente_id_fkey"
		}).onDelete("cascade"),
		chkCodigoPostalValido: check("chk_codigo_postal_valido", sql`(codigo_postal)::text ~ '^\d{5}$'::text`),
		chkNumeroExteriorValido: check("chk_numero_exterior_valido", sql`(numero_exterior)::text !~ '^\s*$'::text`),
	}
});

export const preferenciasNotificacion = pgTable("preferencias_notificacion", {
	clienteId: integer("cliente_id").primaryKey().notNull(),
	correo: boolean().default(false),
	push: boolean().default(false),
	sms: boolean().default(false),
	frecuencia: notifFrecuenciaEnum().notNull(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => {
	return {
		preferenciasNotificacionClienteIdFkey: foreignKey({
			columns: [table.clienteId],
			foreignColumns: [clientes.id],
			name: "preferencias_notificacion_cliente_id_fkey"
		}).onDelete("cascade"),
		chkAlMenosUnCanal: check("chk_al_menos_un_canal", sql`(correo = true) OR (push = true) OR (sms = true)`),
	}
});

export const notificaciones = pgTable("notificaciones", {
	id: serial().primaryKey().notNull(),
	clienteId: integer("cliente_id").notNull(),
	tipo: tipoNotificacionEnum().notNull(),
	mensaje: text(),
	estado: estadoNotificacionEnum().notNull(),
	fechaEnvio: timestamp("fecha_envio", { withTimezone: true, mode: 'string' }).defaultNow(),
	fechaLectura: timestamp("fecha_lectura", { withTimezone: true, mode: 'string' }),
}, (table) => {
	return {
		idxNotificacionesClienteFecha: index("idx_notificaciones_cliente_fecha").using("btree", table.clienteId.asc().nullsLast().op("int4_ops"), table.fechaEnvio.desc().nullsFirst().op("int4_ops")),
		notificacionesClienteIdFkey: foreignKey({
			columns: [table.clienteId],
			foreignColumns: [clientes.id],
			name: "notificaciones_cliente_id_fkey"
		}).onDelete("cascade"),
		chkFechaLecturaValida: check("chk_fecha_lectura_valida", sql`(fecha_lectura IS NULL) OR (fecha_lectura >= fecha_envio)`),
	}
});

export const mascotas = pgTable("mascotas", {
	id: serial().primaryKey().notNull(),
	clienteId: integer("cliente_id").notNull(),
	nombre: varchar({ length: 50 }).notNull(),
	ruac: varchar({ length: 30 }),
	microchip: varchar({ length: 50 }),
	especie: especieEnum().notNull(),
	razaId: integer("raza_id").notNull(),
	sexo: sexoEnum().notNull(),
	fechaNacimiento: date("fecha_nacimiento").notNull(),
	esterilizado: boolean().default(false).notNull(),
	colorPrincipal: varchar("color_principal", { length: 20 }),
	colorSecundario: varchar("color_secundario", { length: 20 }),
	tamano: tamanoEnum().notNull(),
	alturaCm: numeric("altura_cm", { precision: 5, scale:  2 }),
	pesoInicialKg: numeric("peso_inicial_kg", { precision: 6, scale:  3 }).notNull(),
	foto: text(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	estado: mascotaEstadoEnum().default('ACTIVO').notNull(),
}, (table) => {
	return {
		idxMascotasClienteEstado: index("idx_mascotas_cliente_estado").using("btree", table.clienteId.asc().nullsLast().op("int4_ops"), table.estado.asc().nullsLast().op("int4_ops")),
		idxMascotasEspecieRaza: index("idx_mascotas_especie_raza").using("btree", table.especie.asc().nullsLast().op("enum_ops"), table.razaId.asc().nullsLast().op("int4_ops")),
		idxMascotasNombre: index("idx_mascotas_nombre").using("btree", table.nombre.asc().nullsLast().op("text_ops")),
		mascotasClienteIdFkey: foreignKey({
			columns: [table.clienteId],
			foreignColumns: [clientes.id],
			name: "mascotas_cliente_id_fkey"
		}).onDelete("cascade"),
		mascotasRazaIdFkey: foreignKey({
			columns: [table.razaId],
			foreignColumns: [razas.id],
			name: "mascotas_raza_id_fkey"
		}).onDelete("restrict"),
		chkFechaNacimientoRealista: check("chk_fecha_nacimiento_realista", sql`fecha_nacimiento >= '2000-01-01'::date`),
		chkFechaNacimientoValida: check("chk_fecha_nacimiento_valida", sql`fecha_nacimiento <= CURRENT_DATE`),
		chkNombreMascotaValido: check("chk_nombre_mascota_valido", sql`(nombre)::text !~ '^\s*$'::text`),
		chkPesoRazonable: check("chk_peso_razonable", sql`(peso_inicial_kg > 0.1) AND (peso_inicial_kg < (200)::numeric)`),
		mascotasAlturaCmCheck: check("mascotas_altura_cm_check", sql`(altura_cm > (0)::numeric) AND (altura_cm <= (200)::numeric)`),
	}
});

export const veterinarios = pgTable("veterinarios", {
	id: serial().primaryKey().notNull(),
	nombre: varchar({ length: 50 }).notNull(),
	primerApellido: varchar("primer_apellido", { length: 50 }).notNull(),
	segundoApellido: varchar("segundo_apellido", { length: 50 }),
	cedulaProfesional: varchar("cedula_profesional", { length: 50 }).notNull(),
	especialidad: varchar({ length: 50 }).notNull(),
	correo: varchar({ length: 100 }).notNull(),
	telefono: varchar({ length: 12 }).notNull(),
	estado: estadoSimpleEnum().default('ACTIVO').notNull(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => {
	return {
		idxVeterinariosEspecialidad: index("idx_veterinarios_especialidad").using("btree", table.especialidad.asc().nullsLast().op("text_ops")),
		uqVetCedula: unique("uq_vet_cedula").on(table.cedulaProfesional),
		uqVetCorreo: unique("uq_vet_correo").on(table.correo),
		chkVetCorreoValido: check("chk_vet_correo_valido", sql`(correo)::text ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$'::text`),
		chkVetTelefonoValido: check("chk_vet_telefono_valido", sql`(telefono)::text ~ '^[0-9()+ -]{10,12}$'::text`),
	}
});

export const mascotaAlergias = pgTable("mascota_alergias", {
	id: serial().primaryKey().notNull(),
	mascotaId: integer("mascota_id").notNull(),
	tipo: alergiaTipoEnum().notNull(),
	descripcion: text().notNull(),
	gravedad: gravedadEnum().notNull(),
	fechaDeteccion: date("fecha_deteccion"),
	observaciones: text(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => {
	return {
		mascotaAlergiasMascotaIdFkey: foreignKey({
			columns: [table.mascotaId],
			foreignColumns: [mascotas.id],
			name: "mascota_alergias_mascota_id_fkey"
		}).onDelete("cascade"),
		chkDescripcionNoVacia: check("chk_descripcion_no_vacia", sql`descripcion !~ '^\s*$'::text`),
	}
});

export const mascotaCondiciones = pgTable("mascota_condiciones", {
	id: serial().primaryKey().notNull(),
	mascotaId: integer("mascota_id").notNull(),
	diagnostico: varchar({ length: 200 }).notNull(),
	observaciones: text().notNull(),
	fechaDiagnostico: date("fecha_diagnostico"),
	gravedad: gravedadEnum().notNull(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => {
	return {
		mascotaCondicionesMascotaIdFkey: foreignKey({
			columns: [table.mascotaId],
			foreignColumns: [mascotas.id],
			name: "mascota_condiciones_mascota_id_fkey"
		}).onDelete("cascade"),
		chkDiagnosticoNoVacio: check("chk_diagnostico_no_vacio", sql`(diagnostico)::text !~ '^\s*$'::text`),
		chkObservacionesNoVacias: check("chk_observaciones_no_vacias", sql`observaciones !~ '^\s*$'::text`),
	}
});

export const mascotaOperaciones = pgTable("mascota_operaciones", {
	id: serial().primaryKey().notNull(),
	mascotaId: integer("mascota_id").notNull(),
	tipoOperacion: varchar("tipo_operacion", { length: 200 }).notNull(),
	fecha: date().notNull(),
	observaciones: text(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => {
	return {
		mascotaOperacionesMascotaIdFkey: foreignKey({
			columns: [table.mascotaId],
			foreignColumns: [mascotas.id],
			name: "mascota_operaciones_mascota_id_fkey"
		}).onDelete("cascade"),
		chkFechaOperacionValida: check("chk_fecha_operacion_valida", sql`fecha <= CURRENT_DATE`),
		chkTipoOperacionNoVacio: check("chk_tipo_operacion_no_vacio", sql`(tipo_operacion)::text !~ '^\s*$'::text`),
	}
});

export const mascotaVacunas = pgTable("mascota_vacunas", {
	id: serial().primaryKey().notNull(),
	mascotaId: integer("mascota_id").notNull(),
	vacuna: varchar({ length: 150 }).notNull(),
	fechaAplicacion: date("fecha_aplicacion").notNull(),
	fechaRefuerzo: date("fecha_refuerzo"),
	observaciones: text(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => {
	return {
		mascotaVacunasMascotaIdFkey: foreignKey({
			columns: [table.mascotaId],
			foreignColumns: [mascotas.id],
			name: "mascota_vacunas_mascota_id_fkey"
		}).onDelete("cascade"),
		chkFechaAplicacionValida: check("chk_fecha_aplicacion_valida", sql`fecha_aplicacion <= CURRENT_DATE`),
		chkFechaRefuerzoValida: check("chk_fecha_refuerzo_valida", sql`(fecha_refuerzo IS NULL) OR (fecha_refuerzo >= fecha_aplicacion)`),
		chkVacunaNoVacia: check("chk_vacuna_no_vacia", sql`(vacuna)::text !~ '^\s*$'::text`),
	}
});

export const mascotaEventosMedicos = pgTable("mascota_eventos_medicos", {
	id: serial().primaryKey().notNull(),
	mascotaId: integer("mascota_id").notNull(),
	evento: varchar({ length: 200 }).notNull(),
	fecha: date().notNull(),
	estado: eventoEstadoEnum().notNull(),
	tratamiento: text(),
	gravedad: gravedadEnum().notNull(),
	observaciones: text(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => {
	return {
		mascotaEventosMedicosMascotaIdFkey: foreignKey({
			columns: [table.mascotaId],
			foreignColumns: [mascotas.id],
			name: "mascota_eventos_medicos_mascota_id_fkey"
		}).onDelete("cascade"),
		chkEventoNoVacio: check("chk_evento_no_vacio", sql`(evento)::text !~ '^\s*$'::text`),
		chkFechaEventoValida: check("chk_fecha_evento_valida", sql`fecha <= CURRENT_DATE`),
	}
});

export const documentosMedicos = pgTable("documentos_medicos", {
	id: serial().primaryKey().notNull(),
	mascotaId: integer("mascota_id").notNull(),
	titulo: varchar({ length: 200 }).notNull(),
	archivo: text().notNull(),
	tipo: docTipoEnum().notNull(),
	fechaDocumento: date("fecha_documento").notNull(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => {
	return {
		documentosMedicosMascotaIdFkey: foreignKey({
			columns: [table.mascotaId],
			foreignColumns: [mascotas.id],
			name: "documentos_medicos_mascota_id_fkey"
		}).onDelete("cascade"),
		chkArchivoNoVacio: check("chk_archivo_no_vacio", sql`archivo !~ '^\s*$'::text`),
		chkTituloNoVacio: check("chk_titulo_no_vacio", sql`(titulo)::text !~ '^\s*$'::text`),
	}
});

export const planesEjercicio = pgTable("planes_ejercicio", {
	id: serial().primaryKey().notNull(),
	mascotaId: integer("mascota_id").notNull(),
	veterinarioId: integer("veterinario_id").notNull(),
	fechaInicio: date("fecha_inicio").notNull(),
	fechaFin: date("fecha_fin").notNull(),
	estado: planEstadoEnum().notNull(),
	objetivos: text().notNull(),
	observaciones: text(),
	intensidadGlobal: intensidadEnum("intensidad_global").notNull(),
	frecuenciaSemanal: smallint("frecuencia_semanal").notNull(),
	duracionTotalMin: smallint("duracion_total_min").notNull(),
	caloriasObjetivo: numeric("calorias_objetivo", { precision: 10, scale:  2 }),
	version: integer().default(1).notNull(),
	motivoCierre: text("motivo_cierre"),
	consentimiento: boolean().default(false).notNull(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => {
	return {
		idxPlanesEjercicioEstado: index("idx_planes_ejercicio_estado").using("btree", table.estado.asc().nullsLast().op("date_ops"), table.fechaInicio.asc().nullsLast().op("date_ops")),
		idxPlanesEjercicioVetMascota: index("idx_planes_ejercicio_vet_mascota").using("btree", table.veterinarioId.asc().nullsLast().op("date_ops"), table.mascotaId.asc().nullsLast().op("int4_ops"), table.estado.asc().nullsLast().op("date_ops"), table.fechaInicio.desc().nullsFirst().op("enum_ops")),
		planesEjercicioMascotaIdFkey: foreignKey({
			columns: [table.mascotaId],
			foreignColumns: [mascotas.id],
			name: "planes_ejercicio_mascota_id_fkey"
		}).onDelete("cascade"),
		planesEjercicioVeterinarioIdFkey: foreignKey({
			columns: [table.veterinarioId],
			foreignColumns: [veterinarios.id],
			name: "planes_ejercicio_veterinario_id_fkey"
		}).onDelete("restrict"),
		chkCaloriasObjetivoPositivas: check("chk_calorias_objetivo_positivas", sql`(calorias_objetivo IS NULL) OR (calorias_objetivo >= (0)::numeric)`),
		chkDuracionTotalPositiva: check("chk_duracion_total_positiva", sql`duracion_total_min > 0`),
		chkFechasPlanValidas: check("chk_fechas_plan_validas", sql`fecha_fin > fecha_inicio`),
		chkFrecuenciaSemanalValida: check("chk_frecuencia_semanal_valida", sql`(frecuencia_semanal > 0) AND (frecuencia_semanal <= 7)`),
		chkObjetivosNoVacios: check("chk_objetivos_no_vacios", sql`objetivos !~ '^\s*$'::text`),
	}
});

export const planEjercicioItems = pgTable("plan_ejercicio_items", {
	id: serial().primaryKey().notNull(),
	planId: integer("plan_id").notNull(),
	ejercicioId: integer("ejercicio_id").notNull(),
	diaSemana: diasSemanaEnum("dia_semana").notNull(),
	orden: ordenEnum(),
	duracionMin: smallint("duracion_min").notNull(),
	repeticiones: smallint().notNull(),
	series: smallint().notNull(),
	descansoMin: smallint("descanso_min"),
	observaciones: text(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => {
	return {
		planEjercicioItemsEjercicioIdFkey: foreignKey({
			columns: [table.ejercicioId],
			foreignColumns: [ejerciciosCatalogo.id],
			name: "plan_ejercicio_items_ejercicio_id_fkey"
		}).onDelete("restrict"),
		planEjercicioItemsPlanIdFkey: foreignKey({
			columns: [table.planId],
			foreignColumns: [planesEjercicio.id],
			name: "plan_ejercicio_items_plan_id_fkey"
		}).onDelete("cascade"),
		uqPlanDiaOrden: unique("uq_plan_dia_orden").on(table.planId, table.diaSemana, table.orden),
		chkDescansoMinValido: check("chk_descanso_min_valido", sql`(descanso_min IS NULL) OR (descanso_min >= 0)`),
		chkDuracionMinPositiva: check("chk_duracion_min_positiva", sql`duracion_min > 0`),
		chkRepeticionesPositivas: check("chk_repeticiones_positivas", sql`repeticiones > 0`),
		chkSeriesPositivas: check("chk_series_positivas", sql`series > 0`),
	}
});

export const ejerciciosCatalogo = pgTable("ejercicios_catalogo", {
	id: serial().primaryKey().notNull(),
	nombre: varchar({ length: 150 }).notNull(),
	nivel: ejercicioNivelEnum().notNull(),
	tipo: varchar({ length: 50 }).notNull(),
	duracionSugeridaMin: smallint("duracion_sugerida_min").notNull(),
	duracionMaximaMin: smallint("duracion_maxima_min"),
	intensidad: intensidadEnum().notNull(),
	caloriasEstimadas: numeric("calorias_estimadas", { precision: 10, scale:  2 }),
	equipamientoRequerido: varchar("equipamiento_requerido", { length: 150 }),
	instrucciones: text().notNull(),
	contraindicaciones: text().notNull(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => {
	return {
		chkCaloriasPositivas: check("chk_calorias_positivas", sql`(calorias_estimadas IS NULL) OR (calorias_estimadas >= (0)::numeric)`),
		chkDuracionMaximaValida: check("chk_duracion_maxima_valida", sql`(duracion_maxima_min IS NULL) OR (duracion_maxima_min >= duracion_sugerida_min)`),
		chkDuracionSugeridaPositiva: check("chk_duracion_sugerida_positiva", sql`duracion_sugerida_min > 0`),
		chkInstruccionesNoVacias: check("chk_instrucciones_no_vacias", sql`instrucciones !~ '^\s*$'::text`),
		chkNombreEjercicioValido: check("chk_nombre_ejercicio_valido", sql`(nombre)::text !~ '^\s*$'::text`),
		chkTipoEjercicioValido: check("chk_tipo_ejercicio_valido", sql`(tipo)::text !~ '^\s*$'::text`),
	}
});

export const ejercicioEjecuciones = pgTable("ejercicio_ejecuciones", {
	id: serial().primaryKey().notNull(),
	mascotaId: integer("mascota_id").notNull(),
	ejercicioId: integer("ejercicio_id").notNull(),
	fecha: date().notNull(),
	hora: time(),
	duracionMin: smallint("duracion_min").notNull(),
	seriesEfectivas: smallint("series_efectivas").notNull(),
	repeticionesTotales: smallint("repeticiones_totales"),
	estado: progresoEstadoEnum().notNull(),
	observaciones: text(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => {
	return {
		ejercicioEjecucionesEjercicioIdFkey: foreignKey({
			columns: [table.ejercicioId],
			foreignColumns: [ejerciciosCatalogo.id],
			name: "ejercicio_ejecuciones_ejercicio_id_fkey"
		}).onDelete("restrict"),
		ejercicioEjecucionesMascotaIdFkey: foreignKey({
			columns: [table.mascotaId],
			foreignColumns: [mascotas.id],
			name: "ejercicio_ejecuciones_mascota_id_fkey"
		}).onDelete("cascade"),
		chkDuracionMinPositivaEjec: check("chk_duracion_min_positiva_ejec", sql`duracion_min > 0`),
		chkFechaEjecucionValida: check("chk_fecha_ejecucion_valida", sql`fecha <= CURRENT_DATE`),
		chkRepeticionesTotalesValidas: check("chk_repeticiones_totales_validas", sql`(repeticiones_totales IS NULL) OR (repeticiones_totales > 0)`),
		chkSeriesEfectivasPositivas: check("chk_series_efectivas_positivas", sql`series_efectivas > 0`),
	}
});

export const planEjercicioProgreso = pgTable("plan_ejercicio_progreso", {
	id: serial().primaryKey().notNull(),
	planId: integer("plan_id").notNull(),
	cumplimientoPorcentaje: numeric("cumplimiento_porcentaje", { precision: 5, scale:  2 }).notNull(),
	pesoActualKg: numeric("peso_actual_kg", { precision: 6, scale:  3 }).notNull(),
	sesionesPlaneadas: smallint("sesiones_planeadas").notNull(),
	sesionesRealizadas: smallint("sesiones_realizadas").notNull(),
	duracionTotalRealMin: smallint("duracion_total_real_min"),
	caloriasQuemadas: numeric("calorias_quemadas", { precision: 10, scale:  2 }),
	intensidadPromedio: intensidadEnum("intensidad_promedio"),
	estado: progresoEstadoEnum().notNull(),
	alertasGeneradas: integer("alertas_generadas"),
	observaciones: text(),
	comentariosCliente: text("comentarios_cliente"),
	comentariosVeterinario: text("comentarios_veterinario"),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => {
	return {
		planEjercicioProgresoPlanIdFkey: foreignKey({
			columns: [table.planId],
			foreignColumns: [planesEjercicio.id],
			name: "plan_ejercicio_progreso_plan_id_fkey"
		}).onDelete("cascade"),
		chkAlertasGeneradasValidas: check("chk_alertas_generadas_validas", sql`(alertas_generadas IS NULL) OR (alertas_generadas >= 0)`),
		chkCaloriasQuemadasValidas: check("chk_calorias_quemadas_validas", sql`(calorias_quemadas IS NULL) OR (calorias_quemadas >= (0)::numeric)`),
		chkCumplimientoPorcentajeValido: check("chk_cumplimiento_porcentaje_valido", sql`(cumplimiento_porcentaje >= (0)::numeric) AND (cumplimiento_porcentaje <= (100)::numeric)`),
		chkDuracionTotalRealValida: check("chk_duracion_total_real_valida", sql`(duracion_total_real_min IS NULL) OR (duracion_total_real_min >= 0)`),
		chkPesoActualPositivo: check("chk_peso_actual_positivo", sql`peso_actual_kg > (0)::numeric`),
		chkPesoRazonable: check("chk_peso_razonable", sql`(peso_actual_kg > 0.1) AND (peso_actual_kg < (200)::numeric)`),
		chkSesionesPlaneadasPositivas: check("chk_sesiones_planeadas_positivas", sql`sesiones_planeadas >= 0`),
		chkSesionesRealizadasValidas: check("chk_sesiones_realizadas_validas", sql`(sesiones_realizadas >= 0) AND (sesiones_realizadas <= sesiones_planeadas)`),
	}
});

export const mascotaEstadoAnimo = pgTable("mascota_estado_animo", {
	id: serial().primaryKey().notNull(),
	mascotaId: integer("mascota_id").notNull(),
	estadoAnimo: varchar("estado_animo", { length: 30 }).notNull(),
	categoria: animoCategoriaEnum().notNull(),
	observaciones: text(),
	alertaGenerada: boolean("alerta_generada").default(false),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => {
	return {
		idxMascotaEstadoAnimoMascotaFecha: index("idx_mascota_estado_animo_mascota_fecha").using("btree", table.mascotaId.asc().nullsLast().op("int4_ops"), table.createdAt.desc().nullsFirst().op("int4_ops")),
		mascotaEstadoAnimoMascotaIdFkey: foreignKey({
			columns: [table.mascotaId],
			foreignColumns: [mascotas.id],
			name: "mascota_estado_animo_mascota_id_fkey"
		}).onDelete("cascade"),
		chkEstadoAnimoNoVacio: check("chk_estado_animo_no_vacio", sql`(estado_animo)::text !~ '^\s*$'::text`),
	}
});

export const estadoAnimoResumen = pgTable("estado_animo_resumen", {
	id: serial().primaryKey().notNull(),
	mascotaId: integer("mascota_id").notNull(),
	periodo: periodoEnum().notNull(),
	fechaInicio: date("fecha_inicio").notNull(),
	fechaFin: date("fecha_fin").notNull(),
	indicePromedio: numeric("indice_promedio", { precision: 5, scale:  2 }).notNull(),
	totalRegistros: integer("total_registros").notNull(),
	positivos: integer(),
	negativos: integer(),
	observaciones: text(),
	alertasGeneradas: integer("alertas_generadas"),
	comentariosCliente: text("comentarios_cliente"),
	comentariosVeterinario: text("comentarios_veterinario"),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => {
	return {
		estadoAnimoResumenMascotaIdFkey: foreignKey({
			columns: [table.mascotaId],
			foreignColumns: [mascotas.id],
			name: "estado_animo_resumen_mascota_id_fkey"
		}).onDelete("cascade"),
		chkAlertasGeneradasValido: check("chk_alertas_generadas_valido", sql`(alertas_generadas IS NULL) OR (alertas_generadas >= 0)`),
		chkFechasResumenValidas: check("chk_fechas_resumen_validas", sql`fecha_fin > fecha_inicio`),
		chkIndicePromedioValido: check("chk_indice_promedio_valido", sql`(indice_promedio >= (0)::numeric) AND (indice_promedio <= (100)::numeric)`),
		chkPositivosNegativosValidos: check("chk_positivos_negativos_validos", sql`((positivos IS NULL) OR (positivos >= 0)) AND ((negativos IS NULL) OR (negativos >= 0)) AND ((COALESCE(positivos, 0) + COALESCE(negativos, 0)) <= total_registros)`),
		chkTotalRegistrosPositivo: check("chk_total_registros_positivo", sql`total_registros > 0`),
	}
});

export const mascotaHecesRegistros = pgTable("mascota_heces_registros", {
	id: serial().primaryKey().notNull(),
	mascotaId: integer("mascota_id").notNull(),
	color: varchar({ length: 30 }).notNull(),
	consistencia: varchar({ length: 30 }).notNull(),
	frecuenciaDia: smallint("frecuencia_dia").notNull(),
	observaciones: text(),
	alertaGenerada: boolean("alerta_generada").default(false),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => {
	return {
		idxMascotaHecesRegistrosMascotaFecha: index("idx_mascota_heces_registros_mascota_fecha").using("btree", table.mascotaId.asc().nullsLast().op("int4_ops"), table.createdAt.desc().nullsFirst().op("int4_ops")),
		mascotaHecesRegistrosMascotaIdFkey: foreignKey({
			columns: [table.mascotaId],
			foreignColumns: [mascotas.id],
			name: "mascota_heces_registros_mascota_id_fkey"
		}).onDelete("cascade"),
		chkColorNoVacio: check("chk_color_no_vacio", sql`(color)::text !~ '^\s*$'::text`),
		chkConsistenciaNoVacia: check("chk_consistencia_no_vacia", sql`(consistencia)::text !~ '^\s*$'::text`),
		chkFrecuenciaDiaValida: check("chk_frecuencia_dia_valida", sql`(frecuencia_dia >= 0) AND (frecuencia_dia <= 10)`),
	}
});

export const mascotaPesoRegistros = pgTable("mascota_peso_registros", {
	id: serial().primaryKey().notNull(),
	mascotaId: integer("mascota_id").notNull(),
	pesoKg: numeric("peso_kg", { precision: 6, scale:  3 }).notNull(),
	metodoMedicion: varchar("metodo_medicion", { length: 50 }),
	contexto: varchar({ length: 50 }),
	observaciones: text(),
	alertaGenerada: boolean("alerta_generada").default(false),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => {
	return {
		idxMascotaPesoRegistrosMascotaFecha: index("idx_mascota_peso_registros_mascota_fecha").using("btree", table.mascotaId.asc().nullsLast().op("int4_ops"), table.createdAt.desc().nullsFirst().op("int4_ops")),
		mascotaPesoRegistrosMascotaIdFkey: foreignKey({
			columns: [table.mascotaId],
			foreignColumns: [mascotas.id],
			name: "mascota_peso_registros_mascota_id_fkey"
		}).onDelete("cascade"),
		chkPesoKgPositivo: check("chk_peso_kg_positivo", sql`peso_kg > (0)::numeric`),
	}
});

export const hecesResumen = pgTable("heces_resumen", {
	id: serial().primaryKey().notNull(),
	mascotaId: integer("mascota_id").notNull(),
	periodo: periodoEnum().notNull(),
	fechaInicio: date("fecha_inicio").notNull(),
	fechaFin: date("fecha_fin").notNull(),
	promedioFrecuencia: numeric("promedio_frecuencia", { precision: 5, scale:  2 }),
	coloresDetectados: text("colores_detectados"),
	consistenciasDetectadas: text("consistencias_detectadas"),
	alertasGeneradas: integer("alertas_generadas"),
	totalRegistros: integer("total_registros").notNull(),
	observaciones: text(),
	comentariosCliente: text("comentarios_cliente"),
	comentariosVeterinario: text("comentarios_veterinario"),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => {
	return {
		hecesResumenMascotaIdFkey: foreignKey({
			columns: [table.mascotaId],
			foreignColumns: [mascotas.id],
			name: "heces_resumen_mascota_id_fkey"
		}).onDelete("cascade"),
		chkAlertasGeneradasValido: check("chk_alertas_generadas_valido", sql`(alertas_generadas IS NULL) OR (alertas_generadas >= 0)`),
		chkFechasResumenValidas: check("chk_fechas_resumen_validas", sql`fecha_fin > fecha_inicio`),
		chkPromedioFrecuenciaValido: check("chk_promedio_frecuencia_valido", sql`(promedio_frecuencia IS NULL) OR ((promedio_frecuencia >= (0)::numeric) AND (promedio_frecuencia <= (10)::numeric))`),
		chkTotalRegistrosPositivo: check("chk_total_registros_positivo", sql`total_registros > 0`),
	}
});

export const pesoResumen = pgTable("peso_resumen", {
	id: serial().primaryKey().notNull(),
	mascotaId: integer("mascota_id").notNull(),
	periodo: periodoEnum().notNull(),
	fechaInicio: date("fecha_inicio").notNull(),
	fechaFin: date("fecha_fin").notNull(),
	pesoPromedioKg: numeric("peso_promedio_kg", { precision: 6, scale:  3 }).notNull(),
	pesoMinKg: numeric("peso_min_kg", { precision: 6, scale:  3 }),
	pesoMaxKg: numeric("peso_max_kg", { precision: 6, scale:  3 }),
	variacionPct: numeric("variacion_pct", { precision: 5, scale:  2 }),
	totalRegistros: integer("total_registros").notNull(),
	observaciones: text(),
	alertasGeneradas: integer("alertas_generadas"),
	comentariosCliente: text("comentarios_cliente"),
	comentariosVeterinario: text("comentarios_veterinario"),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => {
	return {
		pesoResumenMascotaIdFkey: foreignKey({
			columns: [table.mascotaId],
			foreignColumns: [mascotas.id],
			name: "peso_resumen_mascota_id_fkey"
		}).onDelete("cascade"),
		chkAlertasGeneradasValido: check("chk_alertas_generadas_valido", sql`(alertas_generadas IS NULL) OR (alertas_generadas >= 0)`),
		chkFechasResumenValidas: check("chk_fechas_resumen_validas", sql`fecha_fin > fecha_inicio`),
		chkPesoMaxValido: check("chk_peso_max_valido", sql`(peso_max_kg IS NULL) OR ((peso_max_kg > (0)::numeric) AND (peso_max_kg >= peso_promedio_kg))`),
		chkPesoMinValido: check("chk_peso_min_valido", sql`(peso_min_kg IS NULL) OR ((peso_min_kg > (0)::numeric) AND (peso_min_kg <= peso_promedio_kg))`),
		chkPesoPromedioPositivo: check("chk_peso_promedio_positivo", sql`peso_promedio_kg > (0)::numeric`),
		chkTotalRegistrosPositivo: check("chk_total_registros_positivo", sql`total_registros > 0`),
		chkVariacionPctValida: check("chk_variacion_pct_valida", sql`(variacion_pct IS NULL) OR ((variacion_pct >= ('-100'::integer)::numeric) AND (variacion_pct <= (100)::numeric))`),
	}
});

export const parametrosAlertaAnimo = pgTable("parametros_alerta_animo", {
	id: serial().primaryKey().notNull(),
	mascotaId: integer("mascota_id").notNull(),
	veterinarioId: integer("veterinario_id").notNull(),
	nombreCriterio: text("nombre_criterio").notNull(),
	eventosMinimos: smallint("eventos_minimos").notNull(),
	ventanaDias: smallint("ventana_dias"),
	sensibilidad: sensibilidadEnum(),
	metodoEvaluacion: metodoEvalEnum("metodo_evaluacion").notNull(),
	activo: boolean().default(true).notNull(),
	version: integer().default(1).notNull(),
	motivoCambio: text("motivo_cambio"),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => {
	return {
		parametrosAlertaAnimoMascotaIdFkey: foreignKey({
			columns: [table.mascotaId],
			foreignColumns: [mascotas.id],
			name: "parametros_alerta_animo_mascota_id_fkey"
		}).onDelete("cascade"),
		parametrosAlertaAnimoVeterinarioIdFkey: foreignKey({
			columns: [table.veterinarioId],
			foreignColumns: [veterinarios.id],
			name: "parametros_alerta_animo_veterinario_id_fkey"
		}).onDelete("restrict"),
		chkEventosMinimosPositivos: check("chk_eventos_minimos_positivos", sql`eventos_minimos > 0`),
		chkNombreCriterioNoVacio: check("chk_nombre_criterio_no_vacio", sql`nombre_criterio !~ '^\s*$'::text`),
		chkVentanaDiasValida: check("chk_ventana_dias_valida", sql`(ventana_dias IS NULL) OR (ventana_dias > 0)`),
	}
});

export const parametrosAlertaPeso = pgTable("parametros_alerta_peso", {
	id: serial().primaryKey().notNull(),
	mascotaId: integer("mascota_id"),
	veterinarioId: integer("veterinario_id").notNull(),
	nombreCriterio: text("nombre_criterio"),
	eventosMinimos: smallint("eventos_minimos").notNull(),
	ventanaDias: smallint("ventana_dias"),
	sensibilidad: sensibilidadEnum(),
	metodoEvaluacion: metodoEvalEnum("metodo_evaluacion").notNull(),
	umbralSobrepesoPct: numeric("umbral_sobrepeso_pct", { precision: 5, scale:  2 }).notNull(),
	umbralPerdidaRapidaPct: numeric("umbral_perdida_rapida_pct", { precision: 5, scale:  2 }).notNull(),
	activo: boolean().default(true).notNull(),
	version: integer().default(1).notNull(),
	motivoCambio: text("motivo_cambio"),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => {
	return {
		parametrosAlertaPesoMascotaIdFkey: foreignKey({
			columns: [table.mascotaId],
			foreignColumns: [mascotas.id],
			name: "parametros_alerta_peso_mascota_id_fkey"
		}).onDelete("set null"),
		parametrosAlertaPesoVeterinarioIdFkey: foreignKey({
			columns: [table.veterinarioId],
			foreignColumns: [veterinarios.id],
			name: "parametros_alerta_peso_veterinario_id_fkey"
		}).onDelete("restrict"),
		chkEventosMinimosPositivos: check("chk_eventos_minimos_positivos", sql`eventos_minimos > 0`),
		chkUmbralPerdidaPositivo: check("chk_umbral_perdida_positivo", sql`umbral_perdida_rapida_pct > (0)::numeric`),
		chkUmbralSobrepesoPositivo: check("chk_umbral_sobrepeso_positivo", sql`umbral_sobrepeso_pct > (0)::numeric`),
		chkVentanaDiasValida: check("chk_ventana_dias_valida", sql`(ventana_dias IS NULL) OR (ventana_dias > 0)`),
	}
});

export const parametrosAlertaHeces = pgTable("parametros_alerta_heces", {
	id: serial().primaryKey().notNull(),
	mascotaId: integer("mascota_id"),
	veterinarioId: integer("veterinario_id").notNull(),
	nombreCriterio: text("nombre_criterio").notNull(),
	colorPermitidos: hecesColorEnum("color_permitidos").array(),
	colorProhibidos: hecesColorEnum("color_prohibidos").array(),
	consistenciaPermitidos: hecesConsistenciaEnum("consistencia_permitidos").array(),
	consistenciaProhibidos: hecesConsistenciaEnum("consistencia_prohibidos").array(),
	frecuenciaMin: smallint("frecuencia_min"),
	frecuenciaMax: smallint("frecuencia_max"),
	ventanaDias: smallint("ventana_dias"),
	eventosMinimos: smallint("eventos_minimos"),
	sensibilidad: sensibilidadEnum(),
	metodoEvaluacion: metodoEvalEnum("metodo_evaluacion"),
	activo: boolean().default(true),
	version: integer().default(1).notNull(),
	motivoCambio: text("motivo_cambio"),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => {
	return {
		parametrosAlertaHecesMascotaIdFkey: foreignKey({
			columns: [table.mascotaId],
			foreignColumns: [mascotas.id],
			name: "parametros_alerta_heces_mascota_id_fkey"
		}).onDelete("set null"),
		parametrosAlertaHecesVeterinarioIdFkey: foreignKey({
			columns: [table.veterinarioId],
			foreignColumns: [veterinarios.id],
			name: "parametros_alerta_heces_veterinario_id_fkey"
		}).onDelete("restrict"),
		chkEventosMinimosPositivos: check("chk_eventos_minimos_positivos", sql`(eventos_minimos IS NULL) OR (eventos_minimos > 0)`),
		chkFrecuenciaValida: check("chk_frecuencia_valida", sql`(frecuencia_min IS NULL) OR (frecuencia_max IS NULL) OR (frecuencia_max >= frecuencia_min)`),
		chkNombreCriterioNoVacio: check("chk_nombre_criterio_no_vacio", sql`nombre_criterio !~ '^\s*$'::text`),
		chkVentanaDiasValida: check("chk_ventana_dias_valida", sql`(ventana_dias IS NULL) OR (ventana_dias > 0)`),
	}
});

export const alertas = pgTable("alertas", {
	id: serial().primaryKey().notNull(),
	mascotaId: integer("mascota_id").notNull(),
	veterinarioId: integer("veterinario_id"),
	tipo: alertaTipoEnum().notNull(),
	nombreAlerta: varchar("nombre_alerta", { length: 50 }),
	origen: origenAlertaEnum().notNull(),
	descripcion: text().notNull(),
	evidencia: text(),
	gravedad: gravedadEnum().notNull(),
	estado: alertaEstadoEnum().notNull(),
	fechaAtendida: timestamp("fecha_atendida", { withTimezone: true, mode: 'string' }),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => {
	return {
		idxAlertasFechaCreacion: index("idx_alertas_fecha_creacion").using("btree", table.createdAt.desc().nullsFirst().op("timestamptz_ops")),
		idxAlertasFechaTipo: index("idx_alertas_fecha_tipo").using("btree", table.createdAt.asc().nullsLast().op("enum_ops"), table.tipo.asc().nullsLast().op("enum_ops")),
		idxAlertasMascotaEstado: index("idx_alertas_mascota_estado").using("btree", table.mascotaId.asc().nullsLast().op("int4_ops"), table.estado.asc().nullsLast().op("int4_ops")),
		idxAlertasVeterinario: index("idx_alertas_veterinario").using("btree", table.veterinarioId.asc().nullsLast().op("int4_ops"), table.estado.asc().nullsLast().op("int4_ops")),
		alertasMascotaIdFkey: foreignKey({
			columns: [table.mascotaId],
			foreignColumns: [mascotas.id],
			name: "alertas_mascota_id_fkey"
		}).onDelete("cascade"),
		alertasVeterinarioIdFkey: foreignKey({
			columns: [table.veterinarioId],
			foreignColumns: [veterinarios.id],
			name: "alertas_veterinario_id_fkey"
		}).onDelete("restrict"),
		chkDescripcionNoVacia: check("chk_descripcion_no_vacia", sql`descripcion !~ '^\s*$'::text`),
		chkFechaAtendidaValida: check("chk_fecha_atendida_valida", sql`(fecha_atendida IS NULL) OR (fecha_atendida >= created_at)`),
		chkVeterinarioSiManual: check("chk_veterinario_si_manual", sql`((origen = 'MANUAL'::origen_alerta_enum) AND (veterinario_id IS NOT NULL)) OR ((origen = 'SISTEMA'::origen_alerta_enum) AND (veterinario_id IS NULL))`),
	}
});

export const recomendacionesClinicas = pgTable("recomendaciones_clinicas", {
	id: serial().primaryKey().notNull(),
	alertaId: integer("alerta_id"),
	veterinarioId: integer("veterinario_id").notNull(),
	motivo: text().notNull(),
	instrucciones: text().notNull(),
	prioridad: prioridadEnum().notNull(),
	estado: recomendacionEstadoEnum().notNull(),
	comentarios: text(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => {
	return {
		recomendacionesClinicasAlertaIdFkey: foreignKey({
			columns: [table.alertaId],
			foreignColumns: [alertas.id],
			name: "recomendaciones_clinicas_alerta_id_fkey"
		}).onDelete("set null"),
		recomendacionesClinicasVeterinarioIdFkey: foreignKey({
			columns: [table.veterinarioId],
			foreignColumns: [veterinarios.id],
			name: "recomendaciones_clinicas_veterinario_id_fkey"
		}).onDelete("restrict"),
		chkInstruccionesNoVacias: check("chk_instrucciones_no_vacias", sql`instrucciones !~ '^\s*$'::text`),
		chkMotivoNoVacio: check("chk_motivo_no_vacio", sql`motivo !~ '^\s*$'::text`),
	}
});

export const productoFotos = pgTable("producto_fotos", {
	id: serial().primaryKey().notNull(),
	productoId: integer("producto_id").notNull(),
	url: varchar({ length: 255 }).notNull(),
	formato: imagenFormatoEnum(),
	descripcion: varchar({ length: 150 }),
	orden: smallint(),
	principal: boolean().default(false).notNull(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => {
	return {
		productoFotosProductoIdFkey: foreignKey({
			columns: [table.productoId],
			foreignColumns: [productos.id],
			name: "producto_fotos_producto_id_fkey"
		}).onDelete("cascade"),
		uqProductoFotosOrden: unique("uq_producto_fotos_orden").on(table.productoId, table.orden),
		chkOrdenPositivo: check("chk_orden_positivo", sql`(orden IS NULL) OR (orden > 0)`),
		chkUrlFormatoValido: check("chk_url_formato_valido", sql`(url)::text ~ '^https?://[^\s/$.?#].[^\s]*$'::text`),
		chkUrlNoVacia: check("chk_url_no_vacia", sql`(url)::text !~ '^\s*$'::text`),
	}
});

export const marcas = pgTable("marcas", {
	id: serial().primaryKey().notNull(),
	nombre: varchar({ length: 150 }).notNull(),
	estado: estadoSimpleEnum().default('ACTIVO').notNull(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => {
	return {
		uqMarcaNombre: unique("uq_marca_nombre").on(table.nombre),
		chkNombreMarcaValido: check("chk_nombre_marca_valido", sql`(nombre)::text !~ '^\s*$'::text`),
	}
});

export const productos = pgTable("productos", {
	id: serial().primaryKey().notNull(),
	nombre: varchar({ length: 200 }).notNull(),
	codigo: varchar({ length: 50 }).notNull(),
	marcaId: integer("marca_id").notNull(),
	especie: especieEnum().notNull(),
	razaId: integer("raza_id"),
	etiquetasClinicasId: integer("etiquetas_clinicas_id"),
	descripcion: text(),
	precio: numeric({ precision: 12, scale:  2 }).notNull(),
	stock: integer().notNull(),
	activo: boolean().default(true).notNull(),
	edadRecomendada: productoEdadEnum("edad_recomendada"),
	tamanoRecomendado: tamanoEnum("tamano_recomendado"),
	tipoAlimento: productoTipoAlimentoEnum("tipo_alimento"),
	saborPrincipal: varchar("sabor_principal", { length: 50 }),
	tipoEmpaque: productoTipoEmpaqueEnum("tipo_empaque"),
	cantidad: numeric({ precision: 10, scale:  2 }).notNull(),
	unidad: unidadMedidaEnum().notNull(),
	proteinas: numeric({ precision: 10, scale:  2 }),
	grasas: numeric({ precision: 10, scale:  2 }),
	carbohidratos: numeric({ precision: 10, scale:  2 }),
	fibra: numeric({ precision: 10, scale:  2 }),
	version: integer().default(1).notNull(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => {
	return {
		idxProductosEdad: index("idx_productos_edad").using("btree", table.edadRecomendada.asc().nullsLast().op("enum_ops")),
		idxProductosEspecie: index("idx_productos_especie").using("btree", table.especie.asc().nullsLast().op("enum_ops")),
		idxProductosEspecieEdad: index("idx_productos_especie_edad").using("btree", table.especie.asc().nullsLast().op("enum_ops"), table.edadRecomendada.asc().nullsLast().op("enum_ops")),
		idxProductosEtiquetaClinica: index("idx_productos_etiqueta_clinica").using("btree", table.etiquetasClinicasId.asc().nullsLast().op("int4_ops")).where(sql`(etiquetas_clinicas_id IS NOT NULL)`),
		idxProductosMarcaActivo: index("idx_productos_marca_activo").using("btree", table.marcaId.asc().nullsLast().op("int4_ops"), table.activo.asc().nullsLast().op("int4_ops")),
		idxProductosNombreBusqueda: index("idx_productos_nombre_busqueda").using("gin", sql`to_tsvector('spanish'::regconfig`),
		idxProductosPrecioStock: index("idx_productos_precio_stock").using("btree", table.precio.asc().nullsLast().op("int4_ops"), table.stock.asc().nullsLast().op("numeric_ops")).where(sql`(activo = true)`),
		idxProductosRecomendacion: index("idx_productos_recomendacion").using("btree", table.especie.asc().nullsLast().op("bool_ops"), table.edadRecomendada.asc().nullsLast().op("bool_ops"), table.tamanoRecomendado.asc().nullsLast().op("enum_ops"), table.activo.asc().nullsLast().op("enum_ops")).where(sql`(activo = true)`),
		idxProductosStockBajo: index("idx_productos_stock_bajo").using("btree", table.stock.asc().nullsLast().op("int4_ops")).where(sql`(stock < 10)`),
		idxProductosTamano: index("idx_productos_tamano").using("btree", table.tamanoRecomendado.asc().nullsLast().op("enum_ops")),
		productosEtiquetasClinicasIdFkey: foreignKey({
			columns: [table.etiquetasClinicasId],
			foreignColumns: [etiquetasClinicas.id],
			name: "productos_etiquetas_clinicas_id_fkey"
		}).onDelete("set null"),
		productosMarcaIdFkey: foreignKey({
			columns: [table.marcaId],
			foreignColumns: [marcas.id],
			name: "productos_marca_id_fkey"
		}).onDelete("restrict"),
		productosRazaIdFkey: foreignKey({
			columns: [table.razaId],
			foreignColumns: [razas.id],
			name: "productos_raza_id_fkey"
		}).onDelete("set null"),
		uqProductosCodigo: unique("uq_productos_codigo").on(table.codigo),
		chkCantidadPositiva: check("chk_cantidad_positiva", sql`cantidad > (0)::numeric`),
		chkCarbohidratosValidos: check("chk_carbohidratos_validos", sql`(carbohidratos IS NULL) OR ((carbohidratos >= (0)::numeric) AND (carbohidratos <= (100)::numeric))`),
		chkCodigoProductoValido: check("chk_codigo_producto_valido", sql`(codigo)::text !~ '^\s*$'::text`),
		chkFibraValida: check("chk_fibra_valida", sql`(fibra IS NULL) OR ((fibra >= (0)::numeric) AND (fibra <= (100)::numeric))`),
		chkGrasasValidas: check("chk_grasas_validas", sql`(grasas IS NULL) OR ((grasas >= (0)::numeric) AND (grasas <= (100)::numeric))`),
		chkNombreProductoValido: check("chk_nombre_producto_valido", sql`(nombre)::text !~ '^\s*$'::text`),
		chkNutricionValida: check("chk_nutricion_valida", sql`((proteinas IS NULL) AND (grasas IS NULL) AND (carbohidratos IS NULL) AND (fibra IS NULL)) OR ((((COALESCE(proteinas, (0)::numeric) + COALESCE(grasas, (0)::numeric)) + COALESCE(carbohidratos, (0)::numeric)) + COALESCE(fibra, (0)::numeric)) <= (100)::numeric)`),
		chkPrecioPositivo: check("chk_precio_positivo", sql`precio >= (0)::numeric`),
		chkProteinasValidas: check("chk_proteinas_validas", sql`(proteinas IS NULL) OR ((proteinas >= (0)::numeric) AND (proteinas <= (100)::numeric))`),
		chkStockNoNegativo: check("chk_stock_no_negativo", sql`stock >= 0`),
	}
});

export const etiquetasClinicas = pgTable("etiquetas_clinicas", {
	id: serial().primaryKey().notNull(),
	nombre: varchar({ length: 150 }).notNull(),
	descripcion: text(),
	estado: estadoSimpleEnum().default('ACTIVO').notNull(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => {
	return {
		uqCategoriaNombre: unique("uq_categoria_nombre").on(table.nombre),
		chkNombreEtiquetaValido: check("chk_nombre_etiqueta_valido", sql`(nombre)::text !~ '^\s*$'::text`),
	}
});

export const vistosRecientemente = pgTable("vistos_recientemente", {
	id: serial().primaryKey().notNull(),
	clienteId: integer("cliente_id"),
	productoId: integer("producto_id"),
	fechaVisto: timestamp("fecha_visto", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => {
	return {
		vistosRecientementeClienteIdFkey: foreignKey({
			columns: [table.clienteId],
			foreignColumns: [clientes.id],
			name: "vistos_recientemente_cliente_id_fkey"
		}).onDelete("set null"),
		vistosRecientementeProductoIdFkey: foreignKey({
			columns: [table.productoId],
			foreignColumns: [productos.id],
			name: "vistos_recientemente_producto_id_fkey"
		}).onDelete("set null"),
	}
});

export const promociones = pgTable("promociones", {
	id: serial().primaryKey().notNull(),
	tipo: cuponTipoEnum().notNull(),
	valor: numeric({ precision: 10, scale:  2 }).notNull(),
	fechaInicio: date("fecha_inicio").notNull(),
	fechaFin: date("fecha_fin").notNull(),
	alcance: varchar({ length: 20 }).notNull(),
	condiciones: text(),
	estado: estadoSimpleEnum().default('ACTIVO').notNull(),
	version: integer().default(1).notNull(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => {
	return {
		chkAlcanceNoVacio: check("chk_alcance_no_vacio", sql`(alcance)::text !~ '^\s*$'::text`),
		chkFechasPromocionValidas: check("chk_fechas_promocion_validas", sql`fecha_fin > fecha_inicio`),
		chkValorPositivo: check("chk_valor_positivo", sql`valor > (0)::numeric`),
	}
});

export const dietaItems = pgTable("dieta_items", {
	id: serial().primaryKey().notNull(),
	dietaId: integer("dieta_id").notNull(),
	productoId: integer("producto_id"),
	cantidad: numeric({ precision: 10, scale:  2 }).notNull(),
	unidad: unidadMedidaEnum(),
	frecuencia: dietaFrecuenciaEnum(),
	orden: smallint().notNull(),
	proteinas: numeric({ precision: 10, scale:  2 }),
	grasas: numeric({ precision: 10, scale:  2 }),
	carbohidratos: numeric({ precision: 10, scale:  2 }),
	fibra: numeric({ precision: 10, scale:  2 }),
	calorias: numeric({ precision: 10, scale:  2 }).notNull(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => {
	return {
		idxDietaItemsDieta: index("idx_dieta_items_dieta").using("btree", table.dietaId.asc().nullsLast().op("int4_ops")),
		idxDietaItemsProducto: index("idx_dieta_items_producto").using("btree", table.productoId.asc().nullsLast().op("int4_ops")),
		dietaItemsDietaIdFkey: foreignKey({
			columns: [table.dietaId],
			foreignColumns: [dietas.id],
			name: "dieta_items_dieta_id_fkey"
		}).onDelete("cascade"),
		dietaItemsProductoIdFkey: foreignKey({
			columns: [table.productoId],
			foreignColumns: [productos.id],
			name: "dieta_items_producto_id_fkey"
		}).onDelete("set null"),
		chkCaloriasPositivas: check("chk_calorias_positivas", sql`calorias > (0)::numeric`),
		chkCantidadPositiva: check("chk_cantidad_positiva", sql`cantidad > (0)::numeric`),
		chkCarbohidratosValidos: check("chk_carbohidratos_validos", sql`(carbohidratos IS NULL) OR ((carbohidratos >= (0)::numeric) AND (carbohidratos <= (100)::numeric))`),
		chkFibraValida: check("chk_fibra_valida", sql`(fibra IS NULL) OR ((fibra >= (0)::numeric) AND (fibra <= (100)::numeric))`),
		chkGrasasValidas: check("chk_grasas_validas", sql`(grasas IS NULL) OR ((grasas >= (0)::numeric) AND (grasas <= (100)::numeric))`),
		chkNutricionItemValida: check("chk_nutricion_item_valida", sql`((proteinas IS NULL) AND (grasas IS NULL) AND (carbohidratos IS NULL) AND (fibra IS NULL)) OR ((((COALESCE(proteinas, (0)::numeric) + COALESCE(grasas, (0)::numeric)) + COALESCE(carbohidratos, (0)::numeric)) + COALESCE(fibra, (0)::numeric)) <= (100)::numeric)`),
		chkOrdenPositivo: check("chk_orden_positivo", sql`orden > 0`),
		chkProteinasValidas: check("chk_proteinas_validas", sql`(proteinas IS NULL) OR ((proteinas >= (0)::numeric) AND (proteinas <= (100)::numeric))`),
	}
});

export const proveedores = pgTable("proveedores", {
	id: serial().primaryKey().notNull(),
	nombre: varchar({ length: 200 }).notNull(),
	rfc: varchar({ length: 20 }).notNull(),
	regimenFiscal: varchar("regimen_fiscal", { length: 50 }).notNull(),
	pais: varchar({ length: 50 }).notNull(),
	direccion: text().notNull(),
	correo: varchar({ length: 50 }).notNull(),
	correoAlterno: varchar("correo_alterno", { length: 50 }),
	telefono: varchar({ length: 20 }).notNull(),
	estado: estadoSimpleEnum().default('ACTIVO').notNull(),
	constanciaSituacion: boolean("constancia_situacion"),
	opinionFiscal: boolean("opinion_fiscal"),
	condicionesPago: varchar("condiciones_pago", { length: 50 }),
	cuentaBancaria: varchar("cuenta_bancaria", { length: 18 }),
	observaciones: text(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => {
	return {
		uqProvRfc: unique("uq_prov_rfc").on(table.rfc),
		chkCorreoAlternoValido: check("chk_correo_alterno_valido", sql`(correo_alterno IS NULL) OR ((correo_alterno)::text ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$'::text)`),
		chkCorreoProveedorValido: check("chk_correo_proveedor_valido", sql`(correo)::text ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$'::text`),
		chkCuentaBancariaValida: check("chk_cuenta_bancaria_valida", sql`(cuenta_bancaria IS NULL) OR ((cuenta_bancaria)::text ~ '^[0-9]{10,18}$'::text)`),
		chkDireccionNoVacia: check("chk_direccion_no_vacia", sql`direccion !~ '^\s*$'::text`),
		chkNombreProveedorValido: check("chk_nombre_proveedor_valido", sql`(nombre)::text !~ '^\s*$'::text`),
		chkPaisNoVacio: check("chk_pais_no_vacio", sql`(pais)::text !~ '^\s*$'::text`),
		chkRegimenFiscalNoVacio: check("chk_regimen_fiscal_no_vacio", sql`(regimen_fiscal)::text !~ '^\s*$'::text`),
		chkRfcValido: check("chk_rfc_valido", sql`(rfc)::text ~ '^[A-Z&Ñ]{3,4}[0-9]{6}[A-Z0-9]{3}$'::text`),
		chkTelefonoProveedorValido: check("chk_telefono_proveedor_valido", sql`(telefono)::text ~ '^[0-9()+ -]{10,20}$'::text`),
	}
});

export const comprasProveedor = pgTable("compras_proveedor", {
	id: serial().primaryKey().notNull(),
	folio: varchar({ length: 50 }).notNull(),
	proveedorId: integer("proveedor_id").notNull(),
	fecha: date().notNull(),
	fechaEntrega: date("fecha_entrega"),
	estado: comprasEstadoEnum().notNull(),
	moneda: monedaMxnUsdEnum().notNull(),
	metodoPago: varchar("metodo_pago", { length: 50 }),
	condicionesPago: varchar("condiciones_pago", { length: 50 }),
	impuestos: numeric({ precision: 14, scale:  2 }),
	descuento: numeric({ precision: 14, scale:  2 }),
	total: numeric({ precision: 14, scale:  2 }).notNull(),
	observaciones: text(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => {
	return {
		comprasProveedorProveedorIdFkey: foreignKey({
			columns: [table.proveedorId],
			foreignColumns: [proveedores.id],
			name: "compras_proveedor_proveedor_id_fkey"
		}).onDelete("restrict"),
		uqCompraFolio: unique("uq_compra_folio").on(table.folio),
		chkDescuentoNoNegativo: check("chk_descuento_no_negativo", sql`descuento >= (0)::numeric`),
		chkFechaEntregaValida: check("chk_fecha_entrega_valida", sql`(fecha_entrega IS NULL) OR (fecha_entrega >= fecha)`),
		chkFechaValida: check("chk_fecha_valida", sql`fecha <= CURRENT_DATE`),
		chkFolioNoVacio: check("chk_folio_no_vacio", sql`(folio)::text !~ '^\s*$'::text`),
		chkImpuestosNoNegativos: check("chk_impuestos_no_negativos", sql`impuestos >= (0)::numeric`),
		chkTotalPositivo: check("chk_total_positivo", sql`total > (0)::numeric`),
	}
});

export const alimentosConsumidos = pgTable("alimentos_consumidos", {
	id: serial().primaryKey().notNull(),
	mascotaId: integer("mascota_id").notNull(),
	productoId: integer("producto_id").notNull(),
	fecha: date().notNull(),
	hora: time(),
	cantidad: numeric({ precision: 10, scale:  2 }).notNull(),
	unidad: unidadMedidaEnum(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => {
	return {
		idxAlimentosConsumidosProducto: index("idx_alimentos_consumidos_producto").using("btree", table.productoId.asc().nullsLast().op("int4_ops")),
		alimentosConsumidosMascotaIdFkey: foreignKey({
			columns: [table.mascotaId],
			foreignColumns: [mascotas.id],
			name: "alimentos_consumidos_mascota_id_fkey"
		}).onDelete("cascade"),
		alimentosConsumidosProductoIdFkey: foreignKey({
			columns: [table.productoId],
			foreignColumns: [productos.id],
			name: "alimentos_consumidos_producto_id_fkey"
		}).onDelete("restrict"),
		chkCantidadConsumidaPositiva: check("chk_cantidad_consumida_positiva", sql`cantidad > (0)::numeric`),
		chkFechaConsumoValida: check("chk_fecha_consumo_valida", sql`fecha <= CURRENT_DATE`),
		chkHoraValida: check("chk_hora_valida", sql`(hora IS NULL) OR (((EXTRACT(hour FROM hora) >= (0)::numeric) AND (EXTRACT(hour FROM hora) <= (23)::numeric)) AND ((EXTRACT(minute FROM hora) >= (0)::numeric) AND (EXTRACT(minute FROM hora) <= (59)::numeric)))`),
	}
});

export const dietas = pgTable("dietas", {
	id: serial().primaryKey().notNull(),
	mascotaId: integer("mascota_id").notNull(),
	veterinarioId: integer("veterinario_id").notNull(),
	fechaInicio: date("fecha_inicio").notNull(),
	fechaFin: date("fecha_fin").notNull(),
	estado: dietaEstadoEnum().notNull(),
	objetivos: text().notNull(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	comentarios: text(),
	version: integer().default(1).notNull(),
	consentimiento: boolean().default(false).notNull(),
	motivoCierre: text("motivo_cierre"),
}, (table) => {
	return {
		idxDietasEstadoFecha: index("idx_dietas_estado_fecha").using("btree", table.estado.asc().nullsLast().op("date_ops"), table.fechaInicio.desc().nullsFirst().op("enum_ops")),
		idxDietasFechas: index("idx_dietas_fechas").using("btree", table.fechaInicio.asc().nullsLast().op("date_ops"), table.fechaFin.asc().nullsLast().op("date_ops")),
		idxDietasMascota: index("idx_dietas_mascota").using("btree", table.mascotaId.asc().nullsLast().op("int4_ops")),
		idxDietasVeterinario: index("idx_dietas_veterinario").using("btree", table.veterinarioId.asc().nullsLast().op("int4_ops")),
		idxDietasVeterinarioEstado: index("idx_dietas_veterinario_estado").using("btree", table.veterinarioId.asc().nullsLast().op("date_ops"), table.estado.asc().nullsLast().op("int4_ops"), table.fechaInicio.desc().nullsFirst().op("date_ops")),
		dietasMascotaIdFkey: foreignKey({
			columns: [table.mascotaId],
			foreignColumns: [mascotas.id],
			name: "dietas_mascota_id_fkey"
		}).onDelete("cascade"),
		dietasVeterinarioIdFkey: foreignKey({
			columns: [table.veterinarioId],
			foreignColumns: [veterinarios.id],
			name: "dietas_veterinario_id_fkey"
		}).onDelete("restrict"),
		chkFechaInicioValida: check("chk_fecha_inicio_valida", sql`fecha_inicio >= (CURRENT_DATE - '1 day'::interval)`),
		chkFechasDietaValidas: check("chk_fechas_dieta_validas", sql`fecha_fin > fecha_inicio`),
		chkObjetivosNoVacios: check("chk_objetivos_no_vacios", sql`objetivos !~ '^\s*$'::text`),
		chkVersionPositiva: check("chk_version_positiva", sql`version > 0`),
	}
});

export const dietaProgreso = pgTable("dieta_progreso", {
	id: serial().primaryKey().notNull(),
	dietaId: integer("dieta_id"),
	fecha: date(),
	cumplimientoPorcentaje: numeric("cumplimiento_porcentaje", { precision: 5, scale:  2 }),
	caloriasEstimadas: numeric("calorias_estimadas", { precision: 10, scale:  2 }),
	pesoActualKg: numeric("peso_actual_kg", { precision: 6, scale:  3 }),
	observaciones: text(),
	estado: progresoEstadoEnum().notNull(),
	alertasGeneradas: integer("alertas_generadas"),
	comentariosCliente: text("comentarios_cliente"),
	comentariosVeterinario: text("comentarios_veterinario"),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => {
	return {
		dietaProgresoDietaIdFkey: foreignKey({
			columns: [table.dietaId],
			foreignColumns: [dietas.id],
			name: "dieta_progreso_dieta_id_fkey"
		}).onDelete("cascade"),
		chkAlertasGeneradasValidas: check("chk_alertas_generadas_validas", sql`(alertas_generadas IS NULL) OR (alertas_generadas >= 0)`),
		chkCaloriasEstimadasValidas: check("chk_calorias_estimadas_validas", sql`(calorias_estimadas IS NULL) OR (calorias_estimadas >= (0)::numeric)`),
		chkCumplimientoPorcentajeValido: check("chk_cumplimiento_porcentaje_valido", sql`(cumplimiento_porcentaje IS NULL) OR ((cumplimiento_porcentaje >= (0)::numeric) AND (cumplimiento_porcentaje <= (100)::numeric))`),
		chkFechaProgresoValida: check("chk_fecha_progreso_valida", sql`(fecha IS NULL) OR (fecha <= CURRENT_DATE)`),
		chkPesoActualPositivo: check("chk_peso_actual_positivo", sql`(peso_actual_kg IS NULL) OR (peso_actual_kg > (0)::numeric)`),
	}
});

export const alimentosConsumidosLibre = pgTable("alimentos_consumidos_libre", {
	id: serial().primaryKey().notNull(),
	mascotaId: integer("mascota_id").notNull(),
	fecha: date().notNull(),
	hora: time(),
	descripcion: text().notNull(),
	cantidad: numeric({ precision: 10, scale:  2 }).notNull(),
	unidad: unidadMedidaEnum(),
	calorias: numeric({ precision: 10, scale:  2 }),
	proteinas: numeric({ precision: 10, scale:  2 }),
	grasas: numeric({ precision: 10, scale:  2 }),
	carbohidratos: numeric({ precision: 10, scale:  2 }),
	fibra: numeric({ precision: 10, scale:  2 }),
	foto: text(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => {
	return {
		idxAlimentosConsumidosLibreMascotaFecha: index("idx_alimentos_consumidos_libre_mascota_fecha").using("btree", table.mascotaId.asc().nullsLast().op("int4_ops"), table.fecha.desc().nullsFirst().op("int4_ops")),
		alimentosConsumidosLibreMascotaIdFkey: foreignKey({
			columns: [table.mascotaId],
			foreignColumns: [mascotas.id],
			name: "alimentos_consumidos_libre_mascota_id_fkey"
		}).onDelete("cascade"),
		chkCaloriasLibreValidas: check("chk_calorias_libre_validas", sql`(calorias IS NULL) OR (calorias >= (0)::numeric)`),
		chkCantidadLibrePositiva: check("chk_cantidad_libre_positiva", sql`cantidad > (0)::numeric`),
		chkCarbohidratosLibreValidos: check("chk_carbohidratos_libre_validos", sql`(carbohidratos IS NULL) OR ((carbohidratos >= (0)::numeric) AND (carbohidratos <= (100)::numeric))`),
		chkDescripcionNoVacia: check("chk_descripcion_no_vacia", sql`descripcion !~ '^\s*$'::text`),
		chkFechaConsumoLibreValida: check("chk_fecha_consumo_libre_valida", sql`fecha <= CURRENT_DATE`),
		chkFibraLibreValida: check("chk_fibra_libre_valida", sql`(fibra IS NULL) OR ((fibra >= (0)::numeric) AND (fibra <= (100)::numeric))`),
		chkGrasasLibreValidas: check("chk_grasas_libre_validas", sql`(grasas IS NULL) OR ((grasas >= (0)::numeric) AND (grasas <= (100)::numeric))`),
		chkHoraLibreValida: check("chk_hora_libre_valida", sql`(hora IS NULL) OR (((EXTRACT(hour FROM hora) >= (0)::numeric) AND (EXTRACT(hour FROM hora) <= (23)::numeric)) AND ((EXTRACT(minute FROM hora) >= (0)::numeric) AND (EXTRACT(minute FROM hora) <= (59)::numeric)))`),
		chkNutricionLibreValida: check("chk_nutricion_libre_valida", sql`((proteinas IS NULL) AND (grasas IS NULL) AND (carbohidratos IS NULL) AND (fibra IS NULL)) OR ((((COALESCE(proteinas, (0)::numeric) + COALESCE(grasas, (0)::numeric)) + COALESCE(carbohidratos, (0)::numeric)) + COALESCE(fibra, (0)::numeric)) <= (100)::numeric)`),
		chkProteinasLibreValidas: check("chk_proteinas_libre_validas", sql`(proteinas IS NULL) OR ((proteinas >= (0)::numeric) AND (proteinas <= (100)::numeric))`),
	}
});

export const carritos = pgTable("carritos", {
	id: serial().primaryKey().notNull(),
	clienteId: integer("cliente_id").notNull(),
	estado: carritoEstadoEnum().notNull(),
	total: numeric({ precision: 14, scale:  2 }).notNull(),
	descuento: numeric({ precision: 14, scale:  2 }),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	fechaCierre: timestamp("fecha_cierre", { withTimezone: true, mode: 'string' }),
}, (table) => {
	return {
		idxCarritosClienteEstado: index("idx_carritos_cliente_estado").using("btree", table.clienteId.asc().nullsLast().op("int4_ops"), table.estado.asc().nullsLast().op("int4_ops")),
		carritosClienteIdFkey: foreignKey({
			columns: [table.clienteId],
			foreignColumns: [clientes.id],
			name: "carritos_cliente_id_fkey"
		}).onDelete("cascade"),
		chkDescuentoNoNegativo: check("chk_descuento_no_negativo", sql`descuento >= (0)::numeric`),
		chkTotalNoNegativo: check("chk_total_no_negativo", sql`total >= (0)::numeric`),
	}
});

export const envios = pgTable("envios", {
	id: serial().primaryKey().notNull(),
	pedidoId: integer("pedido_id").notNull(),
	transportista: varchar({ length: 100 }).notNull(),
	tracking: varchar({ length: 150 }).notNull(),
	tipoServicio: envioServicioEnum("tipo_servicio"),
	estado: envioEstadoEnum().notNull(),
	estadoDetalle: varchar("estado_detalle", { length: 50 }),
	fechaEnvio: timestamp("fecha_envio", { withTimezone: true, mode: 'string' }).notNull(),
	fechaEstimada: date("fecha_estimada").notNull(),
	fechaEntrega: timestamp("fecha_entrega", { withTimezone: true, mode: 'string' }),
	costoEnvio: numeric("costo_envio", { precision: 10, scale:  2 }),
	comentarios: text(),
}, (table) => {
	return {
		enviosPedidoIdFkey: foreignKey({
			columns: [table.pedidoId],
			foreignColumns: [pedidos.id],
			name: "envios_pedido_id_fkey"
		}).onDelete("cascade"),
		uqEnviosTracking: unique("uq_envios_tracking").on(table.tracking),
		chkCostoEnvioNoNegativo: check("chk_costo_envio_no_negativo", sql`costo_envio >= (0)::numeric`),
		chkFechaEntregaValida: check("chk_fecha_entrega_valida", sql`(fecha_entrega IS NULL) OR (fecha_entrega >= fecha_envio)`),
		chkFechaEnvioValida: check("chk_fecha_envio_valida", sql`fecha_envio <= CURRENT_TIMESTAMP`),
		chkFechaEstimadaValida: check("chk_fecha_estimada_valida", sql`fecha_estimada >= (fecha_envio)::date`),
		chkTrackingNoVacio: check("chk_tracking_no_vacio", sql`(tracking)::text !~ '^\s*$'::text`),
		chkTransportistaNoVacio: check("chk_transportista_no_vacio", sql`(transportista)::text !~ '^\s*$'::text`),
	}
});

export const cuponesDescuento = pgTable("cupones_descuento", {
	codigo: varchar({ length: 50 }).primaryKey().notNull(),
	tipo: cuponTipoEnum().notNull(),
	valor: numeric({ precision: 10, scale:  2 }).notNull(),
	fechaInicio: date("fecha_inicio").notNull(),
	fechaFin: date("fecha_fin").notNull(),
	estado: cuponEstadoEnum().default('ACTIVO').notNull(),
	usoMaximo: integer("uso_maximo"),
	usoPorUsuario: integer("uso_por_usuario"),
	ordenMinimo: numeric("orden_minimo", { precision: 14, scale:  2 }),
	acumulable: boolean().default(false),
	alcance: cuponAlcanceEnum().notNull(),
	condiciones: text(),
	version: integer().default(1).notNull(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => {
	return {
		chkCodigoNoVacio: check("chk_codigo_no_vacio", sql`(codigo)::text !~ '^\s*$'::text`),
		chkFechasCuponValidas: check("chk_fechas_cupon_validas", sql`fecha_fin > fecha_inicio`),
		chkOrdenMinimoValido: check("chk_orden_minimo_valido", sql`(orden_minimo IS NULL) OR (orden_minimo > (0)::numeric)`),
		chkUsoMaximoValido: check("chk_uso_maximo_valido", sql`(uso_maximo IS NULL) OR (uso_maximo > 0)`),
		chkUsoPorUsuarioValido: check("chk_uso_por_usuario_valido", sql`(uso_por_usuario IS NULL) OR (uso_por_usuario > 0)`),
		chkValorCuponPositivo: check("chk_valor_cupon_positivo", sql`valor > (0)::numeric`),
	}
});

export const pedidos = pgTable("pedidos", {
	id: serial().primaryKey().notNull(),
	clienteId: integer("cliente_id").notNull(),
	direccionEnvioId: integer("direccion_envio_id").notNull(),
	estado: pedidoEstadoEnum().notNull(),
	subtotal: numeric({ precision: 14, scale:  2 }).notNull(),
	impuestos: numeric({ precision: 14, scale:  2 }),
	descuento: numeric({ precision: 14, scale:  2 }),
	total: numeric({ precision: 14, scale:  2 }).notNull(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	fechaConfirmacion: timestamp("fecha_confirmacion", { withTimezone: true, mode: 'string' }),
	fechaEntregaEstimada: date("fecha_entrega_estimada").notNull(),
}, (table) => {
	return {
		idxPedidosClienteEstado: index("idx_pedidos_cliente_estado").using("btree", table.clienteId.asc().nullsLast().op("int4_ops"), table.estado.asc().nullsLast().op("enum_ops")),
		idxPedidosFechaEntrega: index("idx_pedidos_fecha_entrega").using("btree", table.fechaEntregaEstimada.asc().nullsLast().op("date_ops")),
		idxPedidosFechaEstado: index("idx_pedidos_fecha_estado").using("btree", table.createdAt.asc().nullsLast().op("timestamptz_ops"), table.estado.asc().nullsLast().op("timestamptz_ops")),
		idxPedidosVentasDiarias: index("idx_pedidos_ventas_diarias").using("btree", sql`((created_at AT TIME ZONE 'UTC'::text))::date`, sql`estado`, sql`total`),
		pedidosClienteIdFkey: foreignKey({
			columns: [table.clienteId],
			foreignColumns: [clientes.id],
			name: "pedidos_cliente_id_fkey"
		}).onDelete("restrict"),
		pedidosDireccionEnvioIdFkey: foreignKey({
			columns: [table.direccionEnvioId],
			foreignColumns: [direcciones.id],
			name: "pedidos_direccion_envio_id_fkey"
		}).onDelete("restrict"),
		chkDescuentoNoNegativo: check("chk_descuento_no_negativo", sql`descuento >= (0)::numeric`),
		chkFechaEntregaEstimadaValida: check("chk_fecha_entrega_estimada_valida", sql`fecha_entrega_estimada >= (created_at)::date`),
		chkImpuestosNoNegativos: check("chk_impuestos_no_negativos", sql`impuestos >= (0)::numeric`),
		chkSubtotalPositivo: check("chk_subtotal_positivo", sql`subtotal > (0)::numeric`),
		chkTotalPositivo: check("chk_total_positivo", sql`total > (0)::numeric`),
	}
});

export const pagos = pgTable("pagos", {
	id: serial().primaryKey().notNull(),
	pedidoId: integer("pedido_id").notNull(),
	clienteId: integer("cliente_id").notNull(),
	metodo: pagosMetodoEnum().notNull(),
	proveedorPago: varchar("proveedor_pago", { length: 50 }),
	tipoTransaccion: pagoTipoEnum("tipo_transaccion").notNull(),
	moneda: varchar({ length: 10 }).notNull(),
	monto: numeric({ precision: 14, scale:  2 }).notNull(),
	comision: numeric({ precision: 14, scale:  2 }),
	estado: pagoEstadoEnum().notNull(),
	transaccionRef: varchar("transaccion_ref", { length: 100 }).notNull(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	fechaConfirmacion: timestamp("fecha_confirmacion", { withTimezone: true, mode: 'string' }),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => {
	return {
		pagosClienteIdFkey: foreignKey({
			columns: [table.clienteId],
			foreignColumns: [clientes.id],
			name: "pagos_cliente_id_fkey"
		}).onDelete("restrict"),
		pagosPedidoIdFkey: foreignKey({
			columns: [table.pedidoId],
			foreignColumns: [pedidos.id],
			name: "pagos_pedido_id_fkey"
		}).onDelete("cascade"),
		chkComisionNoNegativa: check("chk_comision_no_negativa", sql`comision >= (0)::numeric`),
		chkFechaConfirmacionValida: check("chk_fecha_confirmacion_valida", sql`(fecha_confirmacion IS NULL) OR (fecha_confirmacion >= created_at)`),
		chkMonedaValida: check("chk_moneda_valida", sql`(moneda)::text = ANY ((ARRAY['MXN'::character varying, 'USD'::character varying])::text[])`),
		chkMontoPositivo: check("chk_monto_positivo", sql`monto > (0)::numeric`),
		chkTransaccionRefNoVacia: check("chk_transaccion_ref_no_vacia", sql`(transaccion_ref)::text !~ '^\s*$'::text`),
	}
});

export const facturas = pgTable("facturas", {
	id: serial().primaryKey().notNull(),
	pedidoId: integer("pedido_id").notNull(),
	serie: varchar({ length: 10 }).notNull(),
	folio: varchar({ length: 50 }).notNull(),
	rfcReceptor: varchar("rfc_receptor", { length: 13 }).notNull(),
	nombreReceptor: varchar("nombre_receptor", { length: 50 }).notNull(),
	regimenFiscalReceptor: varchar("regimen_fiscal_receptor", { length: 50 }).notNull(),
	codigoPostalReceptor: varchar("codigo_postal_receptor", { length: 10 }).notNull(),
	fechaEmision: timestamp("fecha_emision", { withTimezone: true, mode: 'string' }).notNull(),
	fechaTimbre: timestamp("fecha_timbre", { withTimezone: true, mode: 'string' }).notNull(),
	selloEmisor: text("sello_emisor").notNull(),
	certificadoSat: text("certificado_sat").notNull(),
	formaPago: varchar("forma_pago", { length: 20 }).notNull(),
	metodoPago: varchar("metodo_pago", { length: 20 }).notNull(),
	moneda: varchar({ length: 10 }).notNull(),
	subtotal: numeric({ precision: 14, scale:  2 }).notNull(),
	impuestos: numeric({ precision: 14, scale:  2 }).notNull(),
	descuento: numeric({ precision: 14, scale:  2 }),
	total: numeric({ precision: 14, scale:  2 }).notNull(),
	urlPdf: text("url_pdf").notNull(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => {
	return {
		facturasPedidoIdFkey: foreignKey({
			columns: [table.pedidoId],
			foreignColumns: [pedidos.id],
			name: "facturas_pedido_id_fkey"
		}).onDelete("restrict"),
		uqFacturasFolio: unique("uq_facturas_folio").on(table.folio),
		chkCodigoPostalReceptorValido: check("chk_codigo_postal_receptor_valido", sql`(codigo_postal_receptor)::text ~ '^\d{5}$'::text`),
		chkFolioFacturaNoVacio: check("chk_folio_factura_no_vacio", sql`(folio)::text !~ '^\s*$'::text`),
		chkImpuestosFacturaNoNegativos: check("chk_impuestos_factura_no_negativos", sql`impuestos >= (0)::numeric`),
		chkNombreReceptorNoVacio: check("chk_nombre_receptor_no_vacio", sql`(nombre_receptor)::text !~ '^\s*$'::text`),
		chkRfcReceptorValido: check("chk_rfc_receptor_valido", sql`(rfc_receptor)::text ~ '^[A-Z&Ñ]{3,4}[0-9]{6}[A-Z0-9]{3}$'::text`),
		chkSerieNoVacia: check("chk_serie_no_vacia", sql`(serie)::text !~ '^\s*$'::text`),
		chkSubtotalFacturaPositivo: check("chk_subtotal_factura_positivo", sql`subtotal > (0)::numeric`),
		chkTotalFacturaPositivo: check("chk_total_factura_positivo", sql`total > (0)::numeric`),
		chkUrlPdfNoVacia: check("chk_url_pdf_no_vacia", sql`url_pdf !~ '^\s*$'::text`),
	}
});

export const devoluciones = pgTable("devoluciones", {
	id: serial().primaryKey().notNull(),
	pedidoId: integer("pedido_id").notNull(),
	motivo: text().notNull(),
	evidencia: text(),
	estado: devolucionEstadoEnum().notNull(),
	montoReembolsado: numeric("monto_reembolsado", { precision: 14, scale:  2 }).notNull(),
	metodoReembolso: varchar("metodo_reembolso", { length: 50 }),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	comentarios: text(),
	fechaAprobacion: timestamp("fecha_aprobacion", { withTimezone: true, mode: 'string' }),
	fechaReembolso: timestamp("fecha_reembolso", { withTimezone: true, mode: 'string' }),
}, (table) => {
	return {
		devolucionesPedidoIdFkey: foreignKey({
			columns: [table.pedidoId],
			foreignColumns: [pedidos.id],
			name: "devoluciones_pedido_id_fkey"
		}).onDelete("restrict"),
		chkFechaAprobacionValida: check("chk_fecha_aprobacion_valida", sql`(fecha_aprobacion IS NULL) OR (fecha_aprobacion >= created_at)`),
		chkFechaReembolsoValida: check("chk_fecha_reembolso_valida", sql`(fecha_reembolso IS NULL) OR (fecha_reembolso >= created_at)`),
		chkMontoReembolsadoPositivo: check("chk_monto_reembolsado_positivo", sql`monto_reembolsado > (0)::numeric`),
		chkMotivoNoVacio: check("chk_motivo_no_vacio", sql`motivo !~ '^\s*$'::text`),
	}
});

export const soporteTickets = pgTable("soporte_tickets", {
	id: serial().primaryKey().notNull(),
	clienteId: integer("cliente_id"),
	asunto: varchar({ length: 200 }),
	mensaje: text(),
	categoria: soporteCategoriaEnum(),
	prioridad: prioridadEnum(),
	estado: soporteEstadoEnum().notNull(),
	canal: soporteCanalEnum(),
	comentariosInternos: text("comentarios_internos"),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }),
	fechaCierre: timestamp("fecha_cierre", { withTimezone: true, mode: 'string' }),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => {
	return {
		soporteTicketsClienteIdFkey: foreignKey({
			columns: [table.clienteId],
			foreignColumns: [clientes.id],
			name: "soporte_tickets_cliente_id_fkey"
		}).onDelete("set null"),
		chkAsuntoNoVacio: check("chk_asunto_no_vacio", sql`(asunto)::text !~ '^\s*$'::text`),
		chkMensajeNoVacio: check("chk_mensaje_no_vacio", sql`mensaje !~ '^\s*$'::text`),
	}
});

export const resenasBase = pgTable("resenas_base", {
	id: serial().primaryKey().notNull(),
	clienteId: integer("cliente_id").notNull(),
	puntuacion: integer().notNull(),
	comentario: text(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => {
	return {
		idxResenasBaseCliente: index("idx_resenas_base_cliente").using("btree", table.clienteId.asc().nullsLast().op("int4_ops")),
		idxResenasBaseCreacion: index("idx_resenas_base_creacion").using("btree", table.createdAt.desc().nullsFirst().op("timestamptz_ops")),
		resenasBaseClienteIdFkey: foreignKey({
			columns: [table.clienteId],
			foreignColumns: [clientes.id],
			name: "resenas_base_cliente_id_fkey"
		}).onDelete("cascade"),
		chkPuntuacionValida: check("chk_puntuacion_valida", sql`(puntuacion >= 1) AND (puntuacion <= 10)`),
		resenasBasePuntuacionCheck: check("resenas_base_puntuacion_check", sql`(puntuacion >= 1) AND (puntuacion <= 10)`),
	}
});

export const productoResenas = pgTable("producto_resenas", {
	id: integer().default(sql`nextval('resenas_base_id_seq'::regclass)`).primaryKey().notNull(),
	clienteId: integer("cliente_id").notNull(),
	puntuacion: integer().notNull(),
	comentario: text(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	productoId: integer("producto_id").notNull(),
}, (table) => {
	return {
		idxProductoResenasProducto: index("idx_producto_resenas_producto").using("btree", table.productoId.asc().nullsLast().op("int4_ops")),
		idxProductoResenasPuntuacion: index("idx_producto_resenas_puntuacion").using("btree", table.productoId.asc().nullsLast().op("int4_ops"), table.puntuacion.asc().nullsLast().op("int4_ops")),
		productoResenasProductoIdFkey: foreignKey({
			columns: [table.productoId],
			foreignColumns: [productos.id],
			name: "producto_resenas_producto_id_fkey"
		}).onDelete("restrict"),
		productoResenasClienteIdProductoIdKey: unique("producto_resenas_cliente_id_producto_id_key").on(table.clienteId, table.productoId),
		chkPuntuacionValida: check("chk_puntuacion_valida", sql`(puntuacion >= 1) AND (puntuacion <= 10)`),
		resenasBasePuntuacionCheck: check("resenas_base_puntuacion_check", sql`(puntuacion >= 1) AND (puntuacion <= 10)`),
	}
});

export const dietaResenas = pgTable("dieta_resenas", {
	id: integer().default(sql`nextval('resenas_base_id_seq'::regclass)`).primaryKey().notNull(),
	clienteId: integer("cliente_id").notNull(),
	puntuacion: integer().notNull(),
	comentario: text(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	dietaId: integer("dieta_id").notNull(),
}, (table) => {
	return {
		idxDietaResenasDieta: index("idx_dieta_resenas_dieta").using("btree", table.dietaId.asc().nullsLast().op("int4_ops")),
		dietaResenasDietaIdFkey: foreignKey({
			columns: [table.dietaId],
			foreignColumns: [dietas.id],
			name: "dieta_resenas_dieta_id_fkey"
		}).onDelete("restrict"),
		dietaResenasClienteIdDietaIdKey: unique("dieta_resenas_cliente_id_dieta_id_key").on(table.clienteId, table.dietaId),
		chkPuntuacionValida: check("chk_puntuacion_valida", sql`(puntuacion >= 1) AND (puntuacion <= 10)`),
		resenasBasePuntuacionCheck: check("resenas_base_puntuacion_check", sql`(puntuacion >= 1) AND (puntuacion <= 10)`),
	}
});

export const planEjercicioResenas = pgTable("plan_ejercicio_resenas", {
	id: integer().default(sql`nextval('resenas_base_id_seq'::regclass)`).primaryKey().notNull(),
	clienteId: integer("cliente_id").notNull(),
	puntuacion: integer().notNull(),
	comentario: text(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	planEjercicioId: integer("plan_ejercicio_id").notNull(),
}, (table) => {
	return {
		idxPlanEjercicioResenasPlan: index("idx_plan_ejercicio_resenas_plan").using("btree", table.planEjercicioId.asc().nullsLast().op("int4_ops")),
		planEjercicioResenasPlanEjercicioIdFkey: foreignKey({
			columns: [table.planEjercicioId],
			foreignColumns: [planesEjercicio.id],
			name: "plan_ejercicio_resenas_plan_ejercicio_id_fkey"
		}).onDelete("restrict"),
		planEjercicioResenasClienteIdPlanEjercicioIdKey: unique("plan_ejercicio_resenas_cliente_id_plan_ejercicio_id_key").on(table.clienteId, table.planEjercicioId),
		chkPuntuacionValida: check("chk_puntuacion_valida", sql`(puntuacion >= 1) AND (puntuacion <= 10)`),
		resenasBasePuntuacionCheck: check("resenas_base_puntuacion_check", sql`(puntuacion >= 1) AND (puntuacion <= 10)`),
	}
});

export const veterinarioResenas = pgTable("veterinario_resenas", {
	id: integer().default(sql`nextval('resenas_base_id_seq'::regclass)`).primaryKey().notNull(),
	clienteId: integer("cliente_id").notNull(),
	puntuacion: integer().notNull(),
	comentario: text(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	veterinarioId: integer("veterinario_id").notNull(),
}, (table) => {
	return {
		idxVeterinarioResenasVet: index("idx_veterinario_resenas_vet").using("btree", table.veterinarioId.asc().nullsLast().op("int4_ops")),
		veterinarioResenasVeterinarioIdFkey: foreignKey({
			columns: [table.veterinarioId],
			foreignColumns: [veterinarios.id],
			name: "veterinario_resenas_veterinario_id_fkey"
		}).onDelete("restrict"),
		veterinarioResenasClienteIdVeterinarioIdKey: unique("veterinario_resenas_cliente_id_veterinario_id_key").on(table.clienteId, table.veterinarioId),
		chkPuntuacionValida: check("chk_puntuacion_valida", sql`(puntuacion >= 1) AND (puntuacion <= 10)`),
		resenasBasePuntuacionCheck: check("resenas_base_puntuacion_check", sql`(puntuacion >= 1) AND (puntuacion <= 10)`),
	}
});

export const soporteResenas = pgTable("soporte_resenas", {
	id: integer().default(sql`nextval('resenas_base_id_seq'::regclass)`).primaryKey().notNull(),
	clienteId: integer("cliente_id").notNull(),
	puntuacion: integer().notNull(),
	comentario: text(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	soporteTicketId: integer("soporte_ticket_id").notNull(),
}, (table) => {
	return {
		idxSoporteResenasTicket: index("idx_soporte_resenas_ticket").using("btree", table.soporteTicketId.asc().nullsLast().op("int4_ops")),
		soporteResenasSoporteTicketIdFkey: foreignKey({
			columns: [table.soporteTicketId],
			foreignColumns: [soporteTickets.id],
			name: "soporte_resenas_soporte_ticket_id_fkey"
		}).onDelete("restrict"),
		soporteResenasClienteIdSoporteTicketIdKey: unique("soporte_resenas_cliente_id_soporte_ticket_id_key").on(table.clienteId, table.soporteTicketId),
		chkPuntuacionValida: check("chk_puntuacion_valida", sql`(puntuacion >= 1) AND (puntuacion <= 10)`),
		resenasBasePuntuacionCheck: check("resenas_base_puntuacion_check", sql`(puntuacion >= 1) AND (puntuacion <= 10)`),
	}
});

export const roles = pgTable("roles", {
	id: serial().primaryKey().notNull(),
	nombre: varchar({ length: 200 }).notNull(),
	descripcion: varchar({ length: 255 }).notNull(),
	estado: estadoSimpleEnum().default('ACTIVO').notNull(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => {
	return {
		uqRolNombre: unique("uq_rol_nombre").on(table.nombre),
		chkDescripcionRolValida: check("chk_descripcion_rol_valida", sql`(descripcion)::text !~ '^\s*$'::text`),
		chkNombreRolValido: check("chk_nombre_rol_valido", sql`(nombre)::text !~ '^\s*$'::text`),
	}
});

export const permisosGranulares = pgTable("permisos_granulares", {
	id: serial().primaryKey().notNull(),
	rolId: integer("rol_id").notNull(),
	tablaId: integer("tabla_id").notNull(),
	operacion: operacionEnum().notNull(),
	puedeAcceder: boolean("puede_acceder").default(false).notNull(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => {
	return {
		permisosGranularesRolIdFkey: foreignKey({
			columns: [table.rolId],
			foreignColumns: [roles.id],
			name: "permisos_granulares_rol_id_fkey"
		}).onDelete("cascade"),
		permisosGranularesTablaIdFkey: foreignKey({
			columns: [table.tablaId],
			foreignColumns: [tablasSistema.id],
			name: "permisos_granulares_tabla_id_fkey"
		}).onDelete("cascade"),
		uqPermRolTablaOp: unique("uq_perm_rol_tabla_op").on(table.rolId, table.tablaId, table.operacion),
	}
});

export const tablasSistema = pgTable("tablas_sistema", {
	id: serial().primaryKey().notNull(),
	nombre: varchar({ length: 100 }).notNull(),
	descripcion: text(),
	modulo: varchar({ length: 50 }),
	estado: estadoSimpleEnum().default('ACTIVO').notNull(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => {
	return {
		uqTablasNombre: unique("uq_tablas_nombre").on(table.nombre),
		chkNombreTablaValido: check("chk_nombre_tabla_valido", sql`(nombre)::text !~ '^\s*$'::text`),
	}
});

export const promocionProductos = pgTable("promocion_productos", {
	promocionId: integer("promocion_id").notNull(),
	productoId: integer("producto_id").notNull(),
}, (table) => {
	return {
		promocionProductosProductoIdFkey: foreignKey({
			columns: [table.productoId],
			foreignColumns: [productos.id],
			name: "promocion_productos_producto_id_fkey"
		}).onDelete("cascade"),
		promocionProductosPromocionIdFkey: foreignKey({
			columns: [table.promocionId],
			foreignColumns: [promociones.id],
			name: "promocion_productos_promocion_id_fkey"
		}).onDelete("cascade"),
		promocionProductosPkey: primaryKey({ columns: [table.promocionId, table.productoId], name: "promocion_productos_pkey"}),
	}
});

export const favoritos = pgTable("favoritos", {
	clienteId: integer("cliente_id").notNull(),
	productoId: integer("producto_id").notNull(),
	fechaAgregar: timestamp("fecha_agregar", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => {
	return {
		favoritosClienteIdFkey: foreignKey({
			columns: [table.clienteId],
			foreignColumns: [clientes.id],
			name: "favoritos_cliente_id_fkey"
		}).onDelete("cascade"),
		favoritosProductoIdFkey: foreignKey({
			columns: [table.productoId],
			foreignColumns: [productos.id],
			name: "favoritos_producto_id_fkey"
		}).onDelete("cascade"),
		favoritosPkey: primaryKey({ columns: [table.clienteId, table.productoId], name: "favoritos_pkey"}),
	}
});

export const carritoItems = pgTable("carrito_items", {
	carritoId: integer("carrito_id").notNull(),
	productoId: integer("producto_id").notNull(),
	cantidad: integer().notNull(),
	precioUnitario: numeric("precio_unitario", { precision: 12, scale:  2 }).notNull(),
	subtotal: numeric({ precision: 14, scale:  2 }).notNull(),
	descuento: numeric({ precision: 14, scale:  2 }),
}, (table) => {
	return {
		idxCarritoItemsProducto: index("idx_carrito_items_producto").using("btree", table.productoId.asc().nullsLast().op("int4_ops")),
		carritoItemsCarritoIdFkey: foreignKey({
			columns: [table.carritoId],
			foreignColumns: [carritos.id],
			name: "carrito_items_carrito_id_fkey"
		}).onDelete("cascade"),
		carritoItemsProductoIdFkey: foreignKey({
			columns: [table.productoId],
			foreignColumns: [productos.id],
			name: "carrito_items_producto_id_fkey"
		}).onDelete("restrict"),
		carritoItemsPkey: primaryKey({ columns: [table.carritoId, table.productoId], name: "carrito_items_pkey"}),
		chkCantidadCarritoPositiva: check("chk_cantidad_carrito_positiva", sql`cantidad > 0`),
		chkDescuentoCarritoNoNegativo: check("chk_descuento_carrito_no_negativo", sql`descuento >= (0)::numeric`),
		chkPrecioCarritoPositivo: check("chk_precio_carrito_positivo", sql`precio_unitario > (0)::numeric`),
		chkSubtotalCarritoPositivo: check("chk_subtotal_carrito_positivo", sql`subtotal > (0)::numeric`),
	}
});

export const comprasProveedorItems = pgTable("compras_proveedor_items", {
	compraId: integer("compra_id").notNull(),
	productoId: integer("producto_id").notNull(),
	cantidad: integer().notNull(),
	precioUnitario: numeric("precio_unitario", { precision: 12, scale:  2 }).notNull(),
	subtotal: numeric({ precision: 14, scale:  2 }).notNull(),
	impuestos: numeric({ precision: 14, scale:  2 }),
	descuento: numeric({ precision: 14, scale:  2 }),
}, (table) => {
	return {
		comprasProveedorItemsCompraIdFkey: foreignKey({
			columns: [table.compraId],
			foreignColumns: [comprasProveedor.id],
			name: "compras_proveedor_items_compra_id_fkey"
		}).onDelete("cascade"),
		comprasProveedorItemsProductoIdFkey: foreignKey({
			columns: [table.productoId],
			foreignColumns: [productos.id],
			name: "compras_proveedor_items_producto_id_fkey"
		}).onDelete("restrict"),
		comprasProveedorItemsPkey: primaryKey({ columns: [table.compraId, table.productoId], name: "compras_proveedor_items_pkey"}),
		chkCantidadCompraPositiva: check("chk_cantidad_compra_positiva", sql`cantidad > 0`),
		chkDescuentoCompraNoNegativo: check("chk_descuento_compra_no_negativo", sql`descuento >= (0)::numeric`),
		chkImpuestosCompraNoNegativos: check("chk_impuestos_compra_no_negativos", sql`impuestos >= (0)::numeric`),
		chkPrecioProveedorPositivo: check("chk_precio_proveedor_positivo", sql`precio_unitario > (0)::numeric`),
		chkSubtotalPositivo: check("chk_subtotal_positivo", sql`subtotal > (0)::numeric`),
	}
});

export const pedidoItems = pgTable("pedido_items", {
	pedidoId: integer("pedido_id").notNull(),
	productoId: integer("producto_id").notNull(),
	cantidad: integer().notNull(),
	precioUnitario: numeric("precio_unitario", { precision: 12, scale:  2 }).notNull(),
	descuento: numeric({ precision: 14, scale:  2 }),
	impuestos: numeric({ precision: 14, scale:  2 }),
	subtotal: numeric({ precision: 14, scale:  2 }).notNull(),
}, (table) => {
	return {
		idxPedidoItemsProducto: index("idx_pedido_items_producto").using("btree", table.productoId.asc().nullsLast().op("int4_ops")),
		pedidoItemsPedidoIdFkey: foreignKey({
			columns: [table.pedidoId],
			foreignColumns: [pedidos.id],
			name: "pedido_items_pedido_id_fkey"
		}).onDelete("cascade"),
		pedidoItemsProductoIdFkey: foreignKey({
			columns: [table.productoId],
			foreignColumns: [productos.id],
			name: "pedido_items_producto_id_fkey"
		}).onDelete("restrict"),
		pedidoItemsPkey: primaryKey({ columns: [table.pedidoId, table.productoId], name: "pedido_items_pkey"}),
		chkCantidadPedidoPositiva: check("chk_cantidad_pedido_positiva", sql`cantidad > 0`),
		chkDescuentoPedidoNoNegativo: check("chk_descuento_pedido_no_negativo", sql`descuento >= (0)::numeric`),
		chkImpuestosPedidoNoNegativos: check("chk_impuestos_pedido_no_negativos", sql`impuestos >= (0)::numeric`),
		chkPrecioUnitarioPositivo: check("chk_precio_unitario_positivo", sql`precio_unitario > (0)::numeric`),
		chkSubtotalPedidoPositivo: check("chk_subtotal_pedido_positivo", sql`subtotal > (0)::numeric`),
	}
});
