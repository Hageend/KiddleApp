CREATE TYPE "public"."alergia_tipo_enum" AS ENUM('ALIMENTO', 'MEDICAMENTO', 'AMBIENTE');--> statement-breakpoint
CREATE TYPE "public"."alerta_estado_enum" AS ENUM('PENDIENTE', 'ATENDIDA', 'CERRADA');--> statement-breakpoint
CREATE TYPE "public"."alerta_tipo_enum" AS ENUM('ANIMO', 'PESO', 'HECES');--> statement-breakpoint
CREATE TYPE "public"."animo_categoria_enum" AS ENUM('POSITIVO', 'NEUTRO', 'NEGATIVO');--> statement-breakpoint
CREATE TYPE "public"."carrito_estado_enum" AS ENUM('ABIERTO', 'CERRADO');--> statement-breakpoint
CREATE TYPE "public"."compras_estado_enum" AS ENUM('PENDIENTE', 'EN_PROCESO', 'ENTREGADO', 'CANCELADO');--> statement-breakpoint
CREATE TYPE "public"."cupon_alcance_enum" AS ENUM('PRODUCTO', 'CATEGORIA', 'MARCA', 'CARRITO');--> statement-breakpoint
CREATE TYPE "public"."cupon_estado_enum" AS ENUM('ACTIVO', 'INACTIVO', 'VENCIDO');--> statement-breakpoint
CREATE TYPE "public"."cupon_tipo_enum" AS ENUM('PORCENTAJE', 'MONTO', 'ENVIO_GRATIS');--> statement-breakpoint
CREATE TYPE "public"."devolucion_estado_enum" AS ENUM('SOLICITADA', 'APROBADA', 'REEMBOLSADA', 'RECHAZADA');--> statement-breakpoint
CREATE TYPE "public"."dias_semana_enum" AS ENUM('LUNES', 'MARTES', 'MIERCOLES', 'JUEVES', 'VIERNES', 'SABADO', 'DOMINGO');--> statement-breakpoint
CREATE TYPE "public"."dieta_estado_enum" AS ENUM('ACTIVA', 'ABORTADA', 'COMPLETADA');--> statement-breakpoint
CREATE TYPE "public"."dieta_frecuencia_enum" AS ENUM('DIARIA', 'SEMANAL', 'CADA_2_DIAS', 'CADA_3_DIAS', 'CADA_4_DIAS', 'CADA_5_DIAS', 'CADA_6_DIAS');--> statement-breakpoint
CREATE TYPE "public"."doc_tipo_enum" AS ENUM('PDF', 'JPG', 'PNG', 'SVG');--> statement-breakpoint
CREATE TYPE "public"."ejercicio_nivel_enum" AS ENUM('BASICO', 'INTERMEDIO', 'AVANZADO');--> statement-breakpoint
CREATE TYPE "public"."envio_estado_enum" AS ENUM('CREADO', 'EN_TRANSITO', 'ENTREGADO');--> statement-breakpoint
CREATE TYPE "public"."envio_servicio_enum" AS ENUM('ESTANDAR', 'EXPRESS');--> statement-breakpoint
CREATE TYPE "public"."especie_enum" AS ENUM('PERRO', 'GATO');--> statement-breakpoint
CREATE TYPE "public"."estado_notificacion_enum" AS ENUM('ENTREGADA', 'VISTA', 'NO_VISTA');--> statement-breakpoint
CREATE TYPE "public"."estado_simple_enum" AS ENUM('ACTIVO', 'INACTIVO');--> statement-breakpoint
CREATE TYPE "public"."evento_estado_enum" AS ENUM('ACTIVO', 'RESUELTO');--> statement-breakpoint
CREATE TYPE "public"."gravedad_enum" AS ENUM('LEVE', 'MEDIA', 'ALTA');--> statement-breakpoint
CREATE TYPE "public"."heces_color_enum" AS ENUM('CAFE', 'AMARILLO', 'VERDE', 'NEGRO', 'ROJO', 'BLANCO', 'NARANJA', 'GRIS', 'OTRO');--> statement-breakpoint
CREATE TYPE "public"."heces_consistencia_enum" AS ENUM('DURA', 'MEDIA', 'BLANDA', 'LIQUIDA', 'PASTOSA', 'OTRA');--> statement-breakpoint
CREATE TYPE "public"."imagen_formato_enum" AS ENUM('JPG', 'PNG', 'WEBP');--> statement-breakpoint
CREATE TYPE "public"."intensidad_enum" AS ENUM('BAJA', 'MEDIA', 'ALTA');--> statement-breakpoint
CREATE TYPE "public"."mascota_estado_enum" AS ENUM('ACTIVO', 'INACTIVO', 'FALLECIDO');--> statement-breakpoint
CREATE TYPE "public"."metodo_eval_enum" AS ENUM('SIMPLE', 'PROMEDIO', 'MEDIANA', 'PUNTAJE');--> statement-breakpoint
CREATE TYPE "public"."moneda_mxn_usd_enum" AS ENUM('MXN', 'USD');--> statement-breakpoint
CREATE TYPE "public"."notif_frecuencia_enum" AS ENUM('INMEDIATA', 'DIARIA', 'SEMANAL');--> statement-breakpoint
CREATE TYPE "public"."operacion_enum" AS ENUM('SELECT', 'INSERT', 'UPDATE', 'DELETE');--> statement-breakpoint
CREATE TYPE "public"."orden_enum" AS ENUM('PRIMERO', 'SEGUNDO', 'TERCERO', 'CUARTO', 'QUINTO', 'SEXTO', 'SEPTIMO', 'OCTAVO');--> statement-breakpoint
CREATE TYPE "public"."origen_alerta_enum" AS ENUM('MANUAL', 'SISTEMA');--> statement-breakpoint
CREATE TYPE "public"."pago_estado_enum" AS ENUM('PENDIENTE', 'CONFIRMADO', 'FALLIDO', 'REEMBOLSADO');--> statement-breakpoint
CREATE TYPE "public"."pago_tipo_enum" AS ENUM('CARGO', 'REEMBOLSO');--> statement-breakpoint
CREATE TYPE "public"."pagos_metodo_enum" AS ENUM('TARJETA', 'SPEI', 'PAYPAL', 'TRANSFERENCIA', 'EFECTIVO');--> statement-breakpoint
CREATE TYPE "public"."pedido_estado_enum" AS ENUM('PENDIENTE', 'CONFIRMADO', 'ENVIADO', 'ENTREGADO', 'CANCELADO');--> statement-breakpoint
CREATE TYPE "public"."periodo_enum" AS ENUM('DIA', 'SEMANA', 'MES');--> statement-breakpoint
CREATE TYPE "public"."plan_estado_enum" AS ENUM('ACTIVO', 'ABORTADO', 'COMPLETADO');--> statement-breakpoint
CREATE TYPE "public"."prioridad_enum" AS ENUM('ALTA', 'MEDIA', 'BAJA');--> statement-breakpoint
CREATE TYPE "public"."producto_edad_enum" AS ENUM('CACHORRO', 'ADULTO', 'SENIOR');--> statement-breakpoint
CREATE TYPE "public"."producto_tipo_alimento_enum" AS ENUM('SECO', 'HUMEDO', 'MIXTO');--> statement-breakpoint
CREATE TYPE "public"."producto_tipo_empaque_enum" AS ENUM('BOLSA', 'LATA', 'CAJA');--> statement-breakpoint
CREATE TYPE "public"."progreso_estado_enum" AS ENUM('COMPLETADO', 'PARCIAL', 'ABORTADO');--> statement-breakpoint
CREATE TYPE "public"."recomendacion_estado_enum" AS ENUM('PENDIENTE', 'ENVIADA', 'CERRADA');--> statement-breakpoint
CREATE TYPE "public"."sensibilidad_enum" AS ENUM('BAJA', 'MEDIA', 'ALTA');--> statement-breakpoint
CREATE TYPE "public"."sexo_enum" AS ENUM('MACHO', 'HEMBRA');--> statement-breakpoint
CREATE TYPE "public"."soporte_canal_enum" AS ENUM('WEB', 'TELEFONO');--> statement-breakpoint
CREATE TYPE "public"."soporte_categoria_enum" AS ENUM('TECNICA', 'FACTURACION', 'FUNCIONALIDAD');--> statement-breakpoint
CREATE TYPE "public"."soporte_estado_enum" AS ENUM('ABIERTO', 'EN_PROCESO', 'CERRADO', 'ESCALADO');--> statement-breakpoint
CREATE TYPE "public"."tamano_enum" AS ENUM('PEQUENO', 'MEDIANO', 'GRANDE');--> statement-breakpoint
CREATE TYPE "public"."telefono_enum" AS ENUM('MOVIL', 'CASA', 'EMERGENCIAS');--> statement-breakpoint
CREATE TYPE "public"."tipo_notificacion_enum" AS ENUM('PEDIDO', 'DIETA', 'PLAN_EJERCICIO', 'VETERINARIO', 'PRODUCTO', 'ALERTA', 'RECOMENDACION', 'OTRO');--> statement-breakpoint
CREATE TYPE "public"."tipo_resena_enum" AS ENUM('PRODUCTO', 'DIETA', 'PLAN_EJERCICIO', 'VETERINARIO', 'SOPORTE');--> statement-breakpoint
CREATE TYPE "public"."unidad_medida_enum" AS ENUM('KG', 'G', 'ML', 'L', 'PIEZA', 'TAZA', 'CUCHARADA');--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "alertas" (
	"id" serial PRIMARY KEY NOT NULL,
	"mascota_id" integer NOT NULL,
	"veterinario_id" integer,
	"tipo" "alerta_tipo_enum" NOT NULL,
	"nombre_alerta" varchar(50),
	"origen" "origen_alerta_enum" NOT NULL,
	"descripcion" text NOT NULL,
	"evidencia" text,
	"gravedad" "gravedad_enum" NOT NULL,
	"estado" "alerta_estado_enum" NOT NULL,
	"fecha_atendida" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "chk_descripcion_no_vacia" CHECK (descripcion !~ '^s*$'::text),
	CONSTRAINT "chk_fecha_atendida_valida" CHECK ((fecha_atendida IS NULL) OR (fecha_atendida >= created_at)),
	CONSTRAINT "chk_veterinario_si_manual" CHECK (((origen = 'MANUAL'::origen_alerta_enum) AND (veterinario_id IS NOT NULL)) OR ((origen = 'SISTEMA'::origen_alerta_enum) AND (veterinario_id IS NULL)))
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "alimentos_consumidos" (
	"id" serial PRIMARY KEY NOT NULL,
	"mascota_id" integer NOT NULL,
	"producto_id" integer NOT NULL,
	"fecha" date NOT NULL,
	"hora" time,
	"cantidad" numeric(10, 2) NOT NULL,
	"unidad" "unidad_medida_enum",
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "chk_cantidad_consumida_positiva" CHECK (cantidad > (0)::numeric),
	CONSTRAINT "chk_fecha_consumo_valida" CHECK (fecha <= CURRENT_DATE),
	CONSTRAINT "chk_hora_valida" CHECK ((hora IS NULL) OR (((EXTRACT(hour FROM hora) >= (0)::numeric) AND (EXTRACT(hour FROM hora) <= (23)::numeric)) AND ((EXTRACT(minute FROM hora) >= (0)::numeric) AND (EXTRACT(minute FROM hora) <= (59)::numeric))))
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "alimentos_consumidos_libre" (
	"id" serial PRIMARY KEY NOT NULL,
	"mascota_id" integer NOT NULL,
	"fecha" date NOT NULL,
	"hora" time,
	"descripcion" text NOT NULL,
	"cantidad" numeric(10, 2) NOT NULL,
	"unidad" "unidad_medida_enum",
	"calorias" numeric(10, 2),
	"proteinas" numeric(10, 2),
	"grasas" numeric(10, 2),
	"carbohidratos" numeric(10, 2),
	"fibra" numeric(10, 2),
	"foto" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "chk_calorias_libre_validas" CHECK ((calorias IS NULL) OR (calorias >= (0)::numeric)),
	CONSTRAINT "chk_cantidad_libre_positiva" CHECK (cantidad > (0)::numeric),
	CONSTRAINT "chk_carbohidratos_libre_validos" CHECK ((carbohidratos IS NULL) OR ((carbohidratos >= (0)::numeric) AND (carbohidratos <= (100)::numeric))),
	CONSTRAINT "chk_descripcion_no_vacia" CHECK (descripcion !~ '^s*$'::text),
	CONSTRAINT "chk_fecha_consumo_libre_valida" CHECK (fecha <= CURRENT_DATE),
	CONSTRAINT "chk_fibra_libre_valida" CHECK ((fibra IS NULL) OR ((fibra >= (0)::numeric) AND (fibra <= (100)::numeric))),
	CONSTRAINT "chk_grasas_libre_validas" CHECK ((grasas IS NULL) OR ((grasas >= (0)::numeric) AND (grasas <= (100)::numeric))),
	CONSTRAINT "chk_hora_libre_valida" CHECK ((hora IS NULL) OR (((EXTRACT(hour FROM hora) >= (0)::numeric) AND (EXTRACT(hour FROM hora) <= (23)::numeric)) AND ((EXTRACT(minute FROM hora) >= (0)::numeric) AND (EXTRACT(minute FROM hora) <= (59)::numeric)))),
	CONSTRAINT "chk_nutricion_libre_valida" CHECK (((proteinas IS NULL) AND (grasas IS NULL) AND (carbohidratos IS NULL) AND (fibra IS NULL)) OR ((((COALESCE(proteinas, (0)::numeric) + COALESCE(grasas, (0)::numeric)) + COALESCE(carbohidratos, (0)::numeric)) + COALESCE(fibra, (0)::numeric)) <= (100)::numeric)),
	CONSTRAINT "chk_proteinas_libre_validas" CHECK ((proteinas IS NULL) OR ((proteinas >= (0)::numeric) AND (proteinas <= (100)::numeric)))
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "carrito_items" (
	"carrito_id" integer NOT NULL,
	"producto_id" integer NOT NULL,
	"cantidad" integer NOT NULL,
	"precio_unitario" numeric(12, 2) NOT NULL,
	"subtotal" numeric(14, 2) NOT NULL,
	"descuento" numeric(14, 2),
	CONSTRAINT "carrito_items_pkey" PRIMARY KEY("carrito_id","producto_id"),
	CONSTRAINT "chk_cantidad_carrito_positiva" CHECK (cantidad > 0),
	CONSTRAINT "chk_descuento_carrito_no_negativo" CHECK (descuento >= (0)::numeric),
	CONSTRAINT "chk_precio_carrito_positivo" CHECK (precio_unitario > (0)::numeric),
	CONSTRAINT "chk_subtotal_carrito_positivo" CHECK (subtotal > (0)::numeric)
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "carritos" (
	"id" serial PRIMARY KEY NOT NULL,
	"cliente_id" integer NOT NULL,
	"estado" "carrito_estado_enum" NOT NULL,
	"total" numeric(14, 2) NOT NULL,
	"descuento" numeric(14, 2),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"fecha_cierre" timestamp with time zone,
	CONSTRAINT "chk_descuento_no_negativo" CHECK (descuento >= (0)::numeric),
	CONSTRAINT "chk_total_no_negativo" CHECK (total >= (0)::numeric)
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "clientes" (
	"id" serial PRIMARY KEY NOT NULL,
	"nombre" varchar(50) NOT NULL,
	"primer_apellido" varchar(50) NOT NULL,
	"segundo_apellido" varchar(50),
	"correo" varchar(100) NOT NULL,
	"contrasena_hash" varchar(255) NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"estado" "estado_simple_enum" DEFAULT 'ACTIVO' NOT NULL,
	CONSTRAINT "uq_clientes_correo" UNIQUE("correo"),
	CONSTRAINT "chk_correo_valido" CHECK ((correo)::text ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+.[A-Za-z]{2,}$'::text),
	CONSTRAINT "chk_nombre_no_vacio" CHECK (((nombre)::text !~ '^s*$'::text) AND ((primer_apellido)::text !~ '^s*$'::text))
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "compras_proveedor" (
	"id" serial PRIMARY KEY NOT NULL,
	"folio" varchar(50) NOT NULL,
	"proveedor_id" integer NOT NULL,
	"fecha" date NOT NULL,
	"fecha_entrega" date,
	"estado" "compras_estado_enum" NOT NULL,
	"moneda" "moneda_mxn_usd_enum" NOT NULL,
	"metodo_pago" varchar(50),
	"condiciones_pago" varchar(50),
	"impuestos" numeric(14, 2),
	"descuento" numeric(14, 2),
	"total" numeric(14, 2) NOT NULL,
	"observaciones" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "uq_compra_folio" UNIQUE("folio"),
	CONSTRAINT "chk_descuento_no_negativo" CHECK (descuento >= (0)::numeric),
	CONSTRAINT "chk_fecha_entrega_valida" CHECK ((fecha_entrega IS NULL) OR (fecha_entrega >= fecha)),
	CONSTRAINT "chk_fecha_valida" CHECK (fecha <= CURRENT_DATE),
	CONSTRAINT "chk_folio_no_vacio" CHECK ((folio)::text !~ '^s*$'::text),
	CONSTRAINT "chk_impuestos_no_negativos" CHECK (impuestos >= (0)::numeric),
	CONSTRAINT "chk_total_positivo" CHECK (total > (0)::numeric)
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "compras_proveedor_items" (
	"compra_id" integer NOT NULL,
	"producto_id" integer NOT NULL,
	"cantidad" integer NOT NULL,
	"precio_unitario" numeric(12, 2) NOT NULL,
	"subtotal" numeric(14, 2) NOT NULL,
	"impuestos" numeric(14, 2),
	"descuento" numeric(14, 2),
	CONSTRAINT "compras_proveedor_items_pkey" PRIMARY KEY("compra_id","producto_id"),
	CONSTRAINT "chk_cantidad_compra_positiva" CHECK (cantidad > 0),
	CONSTRAINT "chk_descuento_compra_no_negativo" CHECK (descuento >= (0)::numeric),
	CONSTRAINT "chk_impuestos_compra_no_negativos" CHECK (impuestos >= (0)::numeric),
	CONSTRAINT "chk_precio_proveedor_positivo" CHECK (precio_unitario > (0)::numeric),
	CONSTRAINT "chk_subtotal_positivo" CHECK (subtotal > (0)::numeric)
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "cupones_descuento" (
	"codigo" varchar(50) PRIMARY KEY NOT NULL,
	"tipo" "cupon_tipo_enum" NOT NULL,
	"valor" numeric(10, 2) NOT NULL,
	"fecha_inicio" date NOT NULL,
	"fecha_fin" date NOT NULL,
	"estado" "cupon_estado_enum" DEFAULT 'ACTIVO' NOT NULL,
	"uso_maximo" integer,
	"uso_por_usuario" integer,
	"orden_minimo" numeric(14, 2),
	"acumulable" boolean DEFAULT false,
	"alcance" "cupon_alcance_enum" NOT NULL,
	"condiciones" text,
	"version" integer DEFAULT 1 NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "chk_codigo_no_vacio" CHECK ((codigo)::text !~ '^s*$'::text),
	CONSTRAINT "chk_fechas_cupon_validas" CHECK (fecha_fin > fecha_inicio),
	CONSTRAINT "chk_orden_minimo_valido" CHECK ((orden_minimo IS NULL) OR (orden_minimo > (0)::numeric)),
	CONSTRAINT "chk_uso_maximo_valido" CHECK ((uso_maximo IS NULL) OR (uso_maximo > 0)),
	CONSTRAINT "chk_uso_por_usuario_valido" CHECK ((uso_por_usuario IS NULL) OR (uso_por_usuario > 0)),
	CONSTRAINT "chk_valor_cupon_positivo" CHECK (valor > (0)::numeric)
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "devoluciones" (
	"id" serial PRIMARY KEY NOT NULL,
	"pedido_id" integer NOT NULL,
	"motivo" text NOT NULL,
	"evidencia" text,
	"estado" "devolucion_estado_enum" NOT NULL,
	"monto_reembolsado" numeric(14, 2) NOT NULL,
	"metodo_reembolso" varchar(50),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"comentarios" text,
	"fecha_aprobacion" timestamp with time zone,
	"fecha_reembolso" timestamp with time zone,
	CONSTRAINT "chk_fecha_aprobacion_valida" CHECK ((fecha_aprobacion IS NULL) OR (fecha_aprobacion >= created_at)),
	CONSTRAINT "chk_fecha_reembolso_valida" CHECK ((fecha_reembolso IS NULL) OR (fecha_reembolso >= created_at)),
	CONSTRAINT "chk_monto_reembolsado_positivo" CHECK (monto_reembolsado > (0)::numeric),
	CONSTRAINT "chk_motivo_no_vacio" CHECK (motivo !~ '^s*$'::text)
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "dieta_items" (
	"id" serial PRIMARY KEY NOT NULL,
	"dieta_id" integer NOT NULL,
	"producto_id" integer,
	"cantidad" numeric(10, 2) NOT NULL,
	"unidad" "unidad_medida_enum",
	"frecuencia" "dieta_frecuencia_enum",
	"orden" smallint NOT NULL,
	"proteinas" numeric(10, 2),
	"grasas" numeric(10, 2),
	"carbohidratos" numeric(10, 2),
	"fibra" numeric(10, 2),
	"calorias" numeric(10, 2) NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "chk_calorias_positivas" CHECK (calorias > (0)::numeric),
	CONSTRAINT "chk_cantidad_positiva" CHECK (cantidad > (0)::numeric),
	CONSTRAINT "chk_carbohidratos_validos" CHECK ((carbohidratos IS NULL) OR ((carbohidratos >= (0)::numeric) AND (carbohidratos <= (100)::numeric))),
	CONSTRAINT "chk_fibra_valida" CHECK ((fibra IS NULL) OR ((fibra >= (0)::numeric) AND (fibra <= (100)::numeric))),
	CONSTRAINT "chk_grasas_validas" CHECK ((grasas IS NULL) OR ((grasas >= (0)::numeric) AND (grasas <= (100)::numeric))),
	CONSTRAINT "chk_nutricion_item_valida" CHECK (((proteinas IS NULL) AND (grasas IS NULL) AND (carbohidratos IS NULL) AND (fibra IS NULL)) OR ((((COALESCE(proteinas, (0)::numeric) + COALESCE(grasas, (0)::numeric)) + COALESCE(carbohidratos, (0)::numeric)) + COALESCE(fibra, (0)::numeric)) <= (100)::numeric)),
	CONSTRAINT "chk_orden_positivo" CHECK (orden > 0),
	CONSTRAINT "chk_proteinas_validas" CHECK ((proteinas IS NULL) OR ((proteinas >= (0)::numeric) AND (proteinas <= (100)::numeric)))
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "dieta_progreso" (
	"id" serial PRIMARY KEY NOT NULL,
	"dieta_id" integer,
	"fecha" date,
	"cumplimiento_porcentaje" numeric(5, 2),
	"calorias_estimadas" numeric(10, 2),
	"peso_actual_kg" numeric(6, 3),
	"observaciones" text,
	"estado" "progreso_estado_enum" NOT NULL,
	"alertas_generadas" integer,
	"comentarios_cliente" text,
	"comentarios_veterinario" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "chk_alertas_generadas_validas" CHECK ((alertas_generadas IS NULL) OR (alertas_generadas >= 0)),
	CONSTRAINT "chk_calorias_estimadas_validas" CHECK ((calorias_estimadas IS NULL) OR (calorias_estimadas >= (0)::numeric)),
	CONSTRAINT "chk_cumplimiento_porcentaje_valido" CHECK ((cumplimiento_porcentaje IS NULL) OR ((cumplimiento_porcentaje >= (0)::numeric) AND (cumplimiento_porcentaje <= (100)::numeric))),
	CONSTRAINT "chk_fecha_progreso_valida" CHECK ((fecha IS NULL) OR (fecha <= CURRENT_DATE)),
	CONSTRAINT "chk_peso_actual_positivo" CHECK ((peso_actual_kg IS NULL) OR (peso_actual_kg > (0)::numeric))
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "dieta_resenas" (
	"id" integer PRIMARY KEY DEFAULT nextval('resenas_base_id_seq'::regclass) NOT NULL,
	"cliente_id" integer NOT NULL,
	"puntuacion" integer NOT NULL,
	"comentario" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"dieta_id" integer NOT NULL,
	CONSTRAINT "dieta_resenas_cliente_id_dieta_id_key" UNIQUE("cliente_id","dieta_id"),
	CONSTRAINT "chk_puntuacion_valida" CHECK ((puntuacion >= 1) AND (puntuacion <= 10)),
	CONSTRAINT "resenas_base_puntuacion_check" CHECK ((puntuacion >= 1) AND (puntuacion <= 10))
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "dietas" (
	"id" serial PRIMARY KEY NOT NULL,
	"mascota_id" integer NOT NULL,
	"veterinario_id" integer NOT NULL,
	"fecha_inicio" date NOT NULL,
	"fecha_fin" date NOT NULL,
	"estado" "dieta_estado_enum" NOT NULL,
	"objetivos" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"comentarios" text,
	"version" integer DEFAULT 1 NOT NULL,
	"consentimiento" boolean DEFAULT false NOT NULL,
	"motivo_cierre" text,
	CONSTRAINT "chk_fecha_inicio_valida" CHECK (fecha_inicio >= (CURRENT_DATE - '1 day'::interval)),
	CONSTRAINT "chk_fechas_dieta_validas" CHECK (fecha_fin > fecha_inicio),
	CONSTRAINT "chk_objetivos_no_vacios" CHECK (objetivos !~ '^s*$'::text),
	CONSTRAINT "chk_version_positiva" CHECK (version > 0)
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "direcciones" (
	"id" serial PRIMARY KEY NOT NULL,
	"cliente_id" integer NOT NULL,
	"codigo_postal" varchar(5) NOT NULL,
	"estado" varchar(20) NOT NULL,
	"municipio" varchar(20),
	"colonia" varchar(30) NOT NULL,
	"calle" varchar(30) NOT NULL,
	"numero_exterior" varchar(20) NOT NULL,
	"numero_interior" varchar(20),
	"referencias" varchar(50),
	"principal" boolean DEFAULT false NOT NULL,
	CONSTRAINT "chk_codigo_postal_valido" CHECK ((codigo_postal)::text ~ '^d{5}$'::text),
	CONSTRAINT "chk_numero_exterior_valido" CHECK ((numero_exterior)::text !~ '^s*$'::text)
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "documentos_medicos" (
	"id" serial PRIMARY KEY NOT NULL,
	"mascota_id" integer NOT NULL,
	"titulo" varchar(200) NOT NULL,
	"archivo" text NOT NULL,
	"tipo" "doc_tipo_enum" NOT NULL,
	"fecha_documento" date NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "chk_archivo_no_vacio" CHECK (archivo !~ '^s*$'::text),
	CONSTRAINT "chk_titulo_no_vacio" CHECK ((titulo)::text !~ '^s*$'::text)
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "ejercicio_ejecuciones" (
	"id" serial PRIMARY KEY NOT NULL,
	"mascota_id" integer NOT NULL,
	"ejercicio_id" integer NOT NULL,
	"fecha" date NOT NULL,
	"hora" time,
	"duracion_min" smallint NOT NULL,
	"series_efectivas" smallint NOT NULL,
	"repeticiones_totales" smallint,
	"estado" "progreso_estado_enum" NOT NULL,
	"observaciones" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "chk_duracion_min_positiva_ejec" CHECK (duracion_min > 0),
	CONSTRAINT "chk_fecha_ejecucion_valida" CHECK (fecha <= CURRENT_DATE),
	CONSTRAINT "chk_repeticiones_totales_validas" CHECK ((repeticiones_totales IS NULL) OR (repeticiones_totales > 0)),
	CONSTRAINT "chk_series_efectivas_positivas" CHECK (series_efectivas > 0)
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "ejercicios_catalogo" (
	"id" serial PRIMARY KEY NOT NULL,
	"nombre" varchar(150) NOT NULL,
	"nivel" "ejercicio_nivel_enum" NOT NULL,
	"tipo" varchar(50) NOT NULL,
	"duracion_sugerida_min" smallint NOT NULL,
	"duracion_maxima_min" smallint,
	"intensidad" "intensidad_enum" NOT NULL,
	"calorias_estimadas" numeric(10, 2),
	"equipamiento_requerido" varchar(150),
	"instrucciones" text NOT NULL,
	"contraindicaciones" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "chk_calorias_positivas" CHECK ((calorias_estimadas IS NULL) OR (calorias_estimadas >= (0)::numeric)),
	CONSTRAINT "chk_duracion_maxima_valida" CHECK ((duracion_maxima_min IS NULL) OR (duracion_maxima_min >= duracion_sugerida_min)),
	CONSTRAINT "chk_duracion_sugerida_positiva" CHECK (duracion_sugerida_min > 0),
	CONSTRAINT "chk_instrucciones_no_vacias" CHECK (instrucciones !~ '^s*$'::text),
	CONSTRAINT "chk_nombre_ejercicio_valido" CHECK ((nombre)::text !~ '^s*$'::text),
	CONSTRAINT "chk_tipo_ejercicio_valido" CHECK ((tipo)::text !~ '^s*$'::text)
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "envios" (
	"id" serial PRIMARY KEY NOT NULL,
	"pedido_id" integer NOT NULL,
	"transportista" varchar(100) NOT NULL,
	"tracking" varchar(150) NOT NULL,
	"tipo_servicio" "envio_servicio_enum",
	"estado" "envio_estado_enum" NOT NULL,
	"estado_detalle" varchar(50),
	"fecha_envio" timestamp with time zone NOT NULL,
	"fecha_estimada" date NOT NULL,
	"fecha_entrega" timestamp with time zone,
	"costo_envio" numeric(10, 2),
	"comentarios" text,
	CONSTRAINT "uq_envios_tracking" UNIQUE("tracking"),
	CONSTRAINT "chk_costo_envio_no_negativo" CHECK (costo_envio >= (0)::numeric),
	CONSTRAINT "chk_fecha_entrega_valida" CHECK ((fecha_entrega IS NULL) OR (fecha_entrega >= fecha_envio)),
	CONSTRAINT "chk_fecha_envio_valida" CHECK (fecha_envio <= CURRENT_TIMESTAMP),
	CONSTRAINT "chk_fecha_estimada_valida" CHECK (fecha_estimada >= (fecha_envio)::date),
	CONSTRAINT "chk_tracking_no_vacio" CHECK ((tracking)::text !~ '^s*$'::text),
	CONSTRAINT "chk_transportista_no_vacio" CHECK ((transportista)::text !~ '^s*$'::text)
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "estado_animo_resumen" (
	"id" serial PRIMARY KEY NOT NULL,
	"mascota_id" integer NOT NULL,
	"periodo" "periodo_enum" NOT NULL,
	"fecha_inicio" date NOT NULL,
	"fecha_fin" date NOT NULL,
	"indice_promedio" numeric(5, 2) NOT NULL,
	"total_registros" integer NOT NULL,
	"positivos" integer,
	"negativos" integer,
	"observaciones" text,
	"alertas_generadas" integer,
	"comentarios_cliente" text,
	"comentarios_veterinario" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "chk_alertas_generadas_valido" CHECK ((alertas_generadas IS NULL) OR (alertas_generadas >= 0)),
	CONSTRAINT "chk_fechas_resumen_validas" CHECK (fecha_fin > fecha_inicio),
	CONSTRAINT "chk_indice_promedio_valido" CHECK ((indice_promedio >= (0)::numeric) AND (indice_promedio <= (100)::numeric)),
	CONSTRAINT "chk_positivos_negativos_validos" CHECK (((positivos IS NULL) OR (positivos >= 0)) AND ((negativos IS NULL) OR (negativos >= 0)) AND ((COALESCE(positivos, 0) + COALESCE(negativos, 0)) <= total_registros)),
	CONSTRAINT "chk_total_registros_positivo" CHECK (total_registros > 0)
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "etiquetas_clinicas" (
	"id" serial PRIMARY KEY NOT NULL,
	"nombre" varchar(150) NOT NULL,
	"descripcion" text,
	"estado" "estado_simple_enum" DEFAULT 'ACTIVO' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "uq_categoria_nombre" UNIQUE("nombre"),
	CONSTRAINT "chk_nombre_etiqueta_valido" CHECK ((nombre)::text !~ '^s*$'::text)
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "facturas" (
	"id" serial PRIMARY KEY NOT NULL,
	"pedido_id" integer NOT NULL,
	"serie" varchar(10) NOT NULL,
	"folio" varchar(50) NOT NULL,
	"rfc_receptor" varchar(13) NOT NULL,
	"nombre_receptor" varchar(50) NOT NULL,
	"regimen_fiscal_receptor" varchar(50) NOT NULL,
	"codigo_postal_receptor" varchar(10) NOT NULL,
	"fecha_emision" timestamp with time zone NOT NULL,
	"fecha_timbre" timestamp with time zone NOT NULL,
	"sello_emisor" text NOT NULL,
	"certificado_sat" text NOT NULL,
	"forma_pago" varchar(20) NOT NULL,
	"metodo_pago" varchar(20) NOT NULL,
	"moneda" varchar(10) NOT NULL,
	"subtotal" numeric(14, 2) NOT NULL,
	"impuestos" numeric(14, 2) NOT NULL,
	"descuento" numeric(14, 2),
	"total" numeric(14, 2) NOT NULL,
	"url_pdf" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "uq_facturas_folio" UNIQUE("folio"),
	CONSTRAINT "chk_codigo_postal_receptor_valido" CHECK ((codigo_postal_receptor)::text ~ '^d{5}$'::text),
	CONSTRAINT "chk_folio_factura_no_vacio" CHECK ((folio)::text !~ '^s*$'::text),
	CONSTRAINT "chk_impuestos_factura_no_negativos" CHECK (impuestos >= (0)::numeric),
	CONSTRAINT "chk_nombre_receptor_no_vacio" CHECK ((nombre_receptor)::text !~ '^s*$'::text),
	CONSTRAINT "chk_rfc_receptor_valido" CHECK ((rfc_receptor)::text ~ '^[A-Z&Ñ]{3,4}[0-9]{6}[A-Z0-9]{3}$'::text),
	CONSTRAINT "chk_serie_no_vacia" CHECK ((serie)::text !~ '^s*$'::text),
	CONSTRAINT "chk_subtotal_factura_positivo" CHECK (subtotal > (0)::numeric),
	CONSTRAINT "chk_total_factura_positivo" CHECK (total > (0)::numeric),
	CONSTRAINT "chk_url_pdf_no_vacia" CHECK (url_pdf !~ '^s*$'::text)
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "favoritos" (
	"cliente_id" integer NOT NULL,
	"producto_id" integer NOT NULL,
	"fecha_agregar" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "favoritos_pkey" PRIMARY KEY("cliente_id","producto_id")
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "heces_resumen" (
	"id" serial PRIMARY KEY NOT NULL,
	"mascota_id" integer NOT NULL,
	"periodo" "periodo_enum" NOT NULL,
	"fecha_inicio" date NOT NULL,
	"fecha_fin" date NOT NULL,
	"promedio_frecuencia" numeric(5, 2),
	"colores_detectados" text,
	"consistencias_detectadas" text,
	"alertas_generadas" integer,
	"total_registros" integer NOT NULL,
	"observaciones" text,
	"comentarios_cliente" text,
	"comentarios_veterinario" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "chk_alertas_generadas_valido" CHECK ((alertas_generadas IS NULL) OR (alertas_generadas >= 0)),
	CONSTRAINT "chk_fechas_resumen_validas" CHECK (fecha_fin > fecha_inicio),
	CONSTRAINT "chk_promedio_frecuencia_valido" CHECK ((promedio_frecuencia IS NULL) OR ((promedio_frecuencia >= (0)::numeric) AND (promedio_frecuencia <= (10)::numeric))),
	CONSTRAINT "chk_total_registros_positivo" CHECK (total_registros > 0)
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "marcas" (
	"id" serial PRIMARY KEY NOT NULL,
	"nombre" varchar(150) NOT NULL,
	"estado" "estado_simple_enum" DEFAULT 'ACTIVO' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "uq_marca_nombre" UNIQUE("nombre"),
	CONSTRAINT "chk_nombre_marca_valido" CHECK ((nombre)::text !~ '^s*$'::text)
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "mascota_alergias" (
	"id" serial PRIMARY KEY NOT NULL,
	"mascota_id" integer NOT NULL,
	"tipo" "alergia_tipo_enum" NOT NULL,
	"descripcion" text NOT NULL,
	"gravedad" "gravedad_enum" NOT NULL,
	"fecha_deteccion" date,
	"observaciones" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "chk_descripcion_no_vacia" CHECK (descripcion !~ '^s*$'::text)
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "mascota_condiciones" (
	"id" serial PRIMARY KEY NOT NULL,
	"mascota_id" integer NOT NULL,
	"diagnostico" varchar(200) NOT NULL,
	"observaciones" text NOT NULL,
	"fecha_diagnostico" date,
	"gravedad" "gravedad_enum" NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "chk_diagnostico_no_vacio" CHECK ((diagnostico)::text !~ '^s*$'::text),
	CONSTRAINT "chk_observaciones_no_vacias" CHECK (observaciones !~ '^s*$'::text)
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "mascota_estado_animo" (
	"id" serial PRIMARY KEY NOT NULL,
	"mascota_id" integer NOT NULL,
	"estado_animo" varchar(30) NOT NULL,
	"categoria" "animo_categoria_enum" NOT NULL,
	"observaciones" text,
	"alerta_generada" boolean DEFAULT false,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "chk_estado_animo_no_vacio" CHECK ((estado_animo)::text !~ '^s*$'::text)
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "mascota_eventos_medicos" (
	"id" serial PRIMARY KEY NOT NULL,
	"mascota_id" integer NOT NULL,
	"evento" varchar(200) NOT NULL,
	"fecha" date NOT NULL,
	"estado" "evento_estado_enum" NOT NULL,
	"tratamiento" text,
	"gravedad" "gravedad_enum" NOT NULL,
	"observaciones" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "chk_evento_no_vacio" CHECK ((evento)::text !~ '^s*$'::text),
	CONSTRAINT "chk_fecha_evento_valida" CHECK (fecha <= CURRENT_DATE)
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "mascota_heces_registros" (
	"id" serial PRIMARY KEY NOT NULL,
	"mascota_id" integer NOT NULL,
	"color" varchar(30) NOT NULL,
	"consistencia" varchar(30) NOT NULL,
	"frecuencia_dia" smallint NOT NULL,
	"observaciones" text,
	"alerta_generada" boolean DEFAULT false,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "chk_color_no_vacio" CHECK ((color)::text !~ '^s*$'::text),
	CONSTRAINT "chk_consistencia_no_vacia" CHECK ((consistencia)::text !~ '^s*$'::text),
	CONSTRAINT "chk_frecuencia_dia_valida" CHECK ((frecuencia_dia >= 0) AND (frecuencia_dia <= 10))
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "mascota_operaciones" (
	"id" serial PRIMARY KEY NOT NULL,
	"mascota_id" integer NOT NULL,
	"tipo_operacion" varchar(200) NOT NULL,
	"fecha" date NOT NULL,
	"observaciones" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "chk_fecha_operacion_valida" CHECK (fecha <= CURRENT_DATE),
	CONSTRAINT "chk_tipo_operacion_no_vacio" CHECK ((tipo_operacion)::text !~ '^s*$'::text)
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "mascota_peso_registros" (
	"id" serial PRIMARY KEY NOT NULL,
	"mascota_id" integer NOT NULL,
	"peso_kg" numeric(6, 3) NOT NULL,
	"metodo_medicion" varchar(50),
	"contexto" varchar(50),
	"observaciones" text,
	"alerta_generada" boolean DEFAULT false,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "chk_peso_kg_positivo" CHECK (peso_kg > (0)::numeric)
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "mascota_vacunas" (
	"id" serial PRIMARY KEY NOT NULL,
	"mascota_id" integer NOT NULL,
	"vacuna" varchar(150) NOT NULL,
	"fecha_aplicacion" date NOT NULL,
	"fecha_refuerzo" date,
	"observaciones" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "chk_fecha_aplicacion_valida" CHECK (fecha_aplicacion <= CURRENT_DATE),
	CONSTRAINT "chk_fecha_refuerzo_valida" CHECK ((fecha_refuerzo IS NULL) OR (fecha_refuerzo >= fecha_aplicacion)),
	CONSTRAINT "chk_vacuna_no_vacia" CHECK ((vacuna)::text !~ '^s*$'::text)
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "mascotas" (
	"id" serial PRIMARY KEY NOT NULL,
	"cliente_id" integer NOT NULL,
	"nombre" varchar(50) NOT NULL,
	"ruac" varchar(30),
	"microchip" varchar(50),
	"especie" "especie_enum" NOT NULL,
	"raza_id" integer NOT NULL,
	"sexo" "sexo_enum" NOT NULL,
	"fecha_nacimiento" date NOT NULL,
	"esterilizado" boolean DEFAULT false NOT NULL,
	"color_principal" varchar(20),
	"color_secundario" varchar(20),
	"tamano" "tamano_enum" NOT NULL,
	"altura_cm" numeric(5, 2),
	"peso_inicial_kg" numeric(6, 3) NOT NULL,
	"foto" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"estado" "mascota_estado_enum" DEFAULT 'ACTIVO' NOT NULL,
	CONSTRAINT "chk_fecha_nacimiento_realista" CHECK (fecha_nacimiento >= '2000-01-01'::date),
	CONSTRAINT "chk_fecha_nacimiento_valida" CHECK (fecha_nacimiento <= CURRENT_DATE),
	CONSTRAINT "chk_nombre_mascota_valido" CHECK ((nombre)::text !~ '^s*$'::text),
	CONSTRAINT "chk_peso_razonable" CHECK ((peso_inicial_kg > 0.1) AND (peso_inicial_kg < (200)::numeric)),
	CONSTRAINT "mascotas_altura_cm_check" CHECK ((altura_cm > (0)::numeric) AND (altura_cm <= (200)::numeric))
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "notificaciones" (
	"id" serial PRIMARY KEY NOT NULL,
	"cliente_id" integer NOT NULL,
	"tipo" "tipo_notificacion_enum" NOT NULL,
	"mensaje" text,
	"estado" "estado_notificacion_enum" NOT NULL,
	"fecha_envio" timestamp with time zone DEFAULT now(),
	"fecha_lectura" timestamp with time zone,
	CONSTRAINT "chk_fecha_lectura_valida" CHECK ((fecha_lectura IS NULL) OR (fecha_lectura >= fecha_envio))
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "pagos" (
	"id" serial PRIMARY KEY NOT NULL,
	"pedido_id" integer NOT NULL,
	"cliente_id" integer NOT NULL,
	"metodo" "pagos_metodo_enum" NOT NULL,
	"proveedor_pago" varchar(50),
	"tipo_transaccion" "pago_tipo_enum" NOT NULL,
	"moneda" varchar(10) NOT NULL,
	"monto" numeric(14, 2) NOT NULL,
	"comision" numeric(14, 2),
	"estado" "pago_estado_enum" NOT NULL,
	"transaccion_ref" varchar(100) NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"fecha_confirmacion" timestamp with time zone,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "chk_comision_no_negativa" CHECK (comision >= (0)::numeric),
	CONSTRAINT "chk_fecha_confirmacion_valida" CHECK ((fecha_confirmacion IS NULL) OR (fecha_confirmacion >= created_at)),
	CONSTRAINT "chk_moneda_valida" CHECK ((moneda)::text = ANY ((ARRAY['MXN'::character varying, 'USD'::character varying])::text[])),
	CONSTRAINT "chk_monto_positivo" CHECK (monto > (0)::numeric),
	CONSTRAINT "chk_transaccion_ref_no_vacia" CHECK ((transaccion_ref)::text !~ '^s*$'::text)
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "parametros_alerta_animo" (
	"id" serial PRIMARY KEY NOT NULL,
	"mascota_id" integer NOT NULL,
	"veterinario_id" integer NOT NULL,
	"nombre_criterio" text NOT NULL,
	"eventos_minimos" smallint NOT NULL,
	"ventana_dias" smallint,
	"sensibilidad" "sensibilidad_enum",
	"metodo_evaluacion" "metodo_eval_enum" NOT NULL,
	"activo" boolean DEFAULT true NOT NULL,
	"version" integer DEFAULT 1 NOT NULL,
	"motivo_cambio" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "chk_eventos_minimos_positivos" CHECK (eventos_minimos > 0),
	CONSTRAINT "chk_nombre_criterio_no_vacio" CHECK (nombre_criterio !~ '^s*$'::text),
	CONSTRAINT "chk_ventana_dias_valida" CHECK ((ventana_dias IS NULL) OR (ventana_dias > 0))
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "parametros_alerta_heces" (
	"id" serial PRIMARY KEY NOT NULL,
	"mascota_id" integer,
	"veterinario_id" integer NOT NULL,
	"nombre_criterio" text NOT NULL,
	"color_permitidos" "heces_color_enum"[],
	"color_prohibidos" "heces_color_enum"[],
	"consistencia_permitidos" "heces_consistencia_enum"[],
	"consistencia_prohibidos" "heces_consistencia_enum"[],
	"frecuencia_min" smallint,
	"frecuencia_max" smallint,
	"ventana_dias" smallint,
	"eventos_minimos" smallint,
	"sensibilidad" "sensibilidad_enum",
	"metodo_evaluacion" "metodo_eval_enum",
	"activo" boolean DEFAULT true,
	"version" integer DEFAULT 1 NOT NULL,
	"motivo_cambio" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "chk_eventos_minimos_positivos" CHECK ((eventos_minimos IS NULL) OR (eventos_minimos > 0)),
	CONSTRAINT "chk_frecuencia_valida" CHECK ((frecuencia_min IS NULL) OR (frecuencia_max IS NULL) OR (frecuencia_max >= frecuencia_min)),
	CONSTRAINT "chk_nombre_criterio_no_vacio" CHECK (nombre_criterio !~ '^s*$'::text),
	CONSTRAINT "chk_ventana_dias_valida" CHECK ((ventana_dias IS NULL) OR (ventana_dias > 0))
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "parametros_alerta_peso" (
	"id" serial PRIMARY KEY NOT NULL,
	"mascota_id" integer,
	"veterinario_id" integer NOT NULL,
	"nombre_criterio" text,
	"eventos_minimos" smallint NOT NULL,
	"ventana_dias" smallint,
	"sensibilidad" "sensibilidad_enum",
	"metodo_evaluacion" "metodo_eval_enum" NOT NULL,
	"umbral_sobrepeso_pct" numeric(5, 2) NOT NULL,
	"umbral_perdida_rapida_pct" numeric(5, 2) NOT NULL,
	"activo" boolean DEFAULT true NOT NULL,
	"version" integer DEFAULT 1 NOT NULL,
	"motivo_cambio" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "chk_eventos_minimos_positivos" CHECK (eventos_minimos > 0),
	CONSTRAINT "chk_umbral_perdida_positivo" CHECK (umbral_perdida_rapida_pct > (0)::numeric),
	CONSTRAINT "chk_umbral_sobrepeso_positivo" CHECK (umbral_sobrepeso_pct > (0)::numeric),
	CONSTRAINT "chk_ventana_dias_valida" CHECK ((ventana_dias IS NULL) OR (ventana_dias > 0))
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "pedido_items" (
	"pedido_id" integer NOT NULL,
	"producto_id" integer NOT NULL,
	"cantidad" integer NOT NULL,
	"precio_unitario" numeric(12, 2) NOT NULL,
	"descuento" numeric(14, 2),
	"impuestos" numeric(14, 2),
	"subtotal" numeric(14, 2) NOT NULL,
	CONSTRAINT "pedido_items_pkey" PRIMARY KEY("pedido_id","producto_id"),
	CONSTRAINT "chk_cantidad_pedido_positiva" CHECK (cantidad > 0),
	CONSTRAINT "chk_descuento_pedido_no_negativo" CHECK (descuento >= (0)::numeric),
	CONSTRAINT "chk_impuestos_pedido_no_negativos" CHECK (impuestos >= (0)::numeric),
	CONSTRAINT "chk_precio_unitario_positivo" CHECK (precio_unitario > (0)::numeric),
	CONSTRAINT "chk_subtotal_pedido_positivo" CHECK (subtotal > (0)::numeric)
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "pedidos" (
	"id" serial PRIMARY KEY NOT NULL,
	"cliente_id" integer NOT NULL,
	"direccion_envio_id" integer NOT NULL,
	"estado" "pedido_estado_enum" NOT NULL,
	"subtotal" numeric(14, 2) NOT NULL,
	"impuestos" numeric(14, 2),
	"descuento" numeric(14, 2),
	"total" numeric(14, 2) NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"fecha_confirmacion" timestamp with time zone,
	"fecha_entrega_estimada" date NOT NULL,
	CONSTRAINT "chk_descuento_no_negativo" CHECK (descuento >= (0)::numeric),
	CONSTRAINT "chk_fecha_entrega_estimada_valida" CHECK (fecha_entrega_estimada >= (created_at)::date),
	CONSTRAINT "chk_impuestos_no_negativos" CHECK (impuestos >= (0)::numeric),
	CONSTRAINT "chk_subtotal_positivo" CHECK (subtotal > (0)::numeric),
	CONSTRAINT "chk_total_positivo" CHECK (total > (0)::numeric)
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "permisos_granulares" (
	"id" serial PRIMARY KEY NOT NULL,
	"rol_id" integer NOT NULL,
	"tabla_id" integer NOT NULL,
	"operacion" "operacion_enum" NOT NULL,
	"puede_acceder" boolean DEFAULT false NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "uq_perm_rol_tabla_op" UNIQUE("rol_id","tabla_id","operacion")
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "peso_resumen" (
	"id" serial PRIMARY KEY NOT NULL,
	"mascota_id" integer NOT NULL,
	"periodo" "periodo_enum" NOT NULL,
	"fecha_inicio" date NOT NULL,
	"fecha_fin" date NOT NULL,
	"peso_promedio_kg" numeric(6, 3) NOT NULL,
	"peso_min_kg" numeric(6, 3),
	"peso_max_kg" numeric(6, 3),
	"variacion_pct" numeric(5, 2),
	"total_registros" integer NOT NULL,
	"observaciones" text,
	"alertas_generadas" integer,
	"comentarios_cliente" text,
	"comentarios_veterinario" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "chk_alertas_generadas_valido" CHECK ((alertas_generadas IS NULL) OR (alertas_generadas >= 0)),
	CONSTRAINT "chk_fechas_resumen_validas" CHECK (fecha_fin > fecha_inicio),
	CONSTRAINT "chk_peso_max_valido" CHECK ((peso_max_kg IS NULL) OR ((peso_max_kg > (0)::numeric) AND (peso_max_kg >= peso_promedio_kg))),
	CONSTRAINT "chk_peso_min_valido" CHECK ((peso_min_kg IS NULL) OR ((peso_min_kg > (0)::numeric) AND (peso_min_kg <= peso_promedio_kg))),
	CONSTRAINT "chk_peso_promedio_positivo" CHECK (peso_promedio_kg > (0)::numeric),
	CONSTRAINT "chk_total_registros_positivo" CHECK (total_registros > 0),
	CONSTRAINT "chk_variacion_pct_valida" CHECK ((variacion_pct IS NULL) OR ((variacion_pct >= ('-100'::integer)::numeric) AND (variacion_pct <= (100)::numeric)))
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "plan_ejercicio_items" (
	"id" serial PRIMARY KEY NOT NULL,
	"plan_id" integer NOT NULL,
	"ejercicio_id" integer NOT NULL,
	"dia_semana" "dias_semana_enum" NOT NULL,
	"orden" "orden_enum",
	"duracion_min" smallint NOT NULL,
	"repeticiones" smallint NOT NULL,
	"series" smallint NOT NULL,
	"descanso_min" smallint,
	"observaciones" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "uq_plan_dia_orden" UNIQUE("plan_id","dia_semana","orden"),
	CONSTRAINT "chk_descanso_min_valido" CHECK ((descanso_min IS NULL) OR (descanso_min >= 0)),
	CONSTRAINT "chk_duracion_min_positiva" CHECK (duracion_min > 0),
	CONSTRAINT "chk_repeticiones_positivas" CHECK (repeticiones > 0),
	CONSTRAINT "chk_series_positivas" CHECK (series > 0)
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "plan_ejercicio_progreso" (
	"id" serial PRIMARY KEY NOT NULL,
	"plan_id" integer NOT NULL,
	"cumplimiento_porcentaje" numeric(5, 2) NOT NULL,
	"peso_actual_kg" numeric(6, 3) NOT NULL,
	"sesiones_planeadas" smallint NOT NULL,
	"sesiones_realizadas" smallint NOT NULL,
	"duracion_total_real_min" smallint,
	"calorias_quemadas" numeric(10, 2),
	"intensidad_promedio" "intensidad_enum",
	"estado" "progreso_estado_enum" NOT NULL,
	"alertas_generadas" integer,
	"observaciones" text,
	"comentarios_cliente" text,
	"comentarios_veterinario" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "chk_alertas_generadas_validas" CHECK ((alertas_generadas IS NULL) OR (alertas_generadas >= 0)),
	CONSTRAINT "chk_calorias_quemadas_validas" CHECK ((calorias_quemadas IS NULL) OR (calorias_quemadas >= (0)::numeric)),
	CONSTRAINT "chk_cumplimiento_porcentaje_valido" CHECK ((cumplimiento_porcentaje >= (0)::numeric) AND (cumplimiento_porcentaje <= (100)::numeric)),
	CONSTRAINT "chk_duracion_total_real_valida" CHECK ((duracion_total_real_min IS NULL) OR (duracion_total_real_min >= 0)),
	CONSTRAINT "chk_peso_actual_positivo" CHECK (peso_actual_kg > (0)::numeric),
	CONSTRAINT "chk_peso_razonable" CHECK ((peso_actual_kg > 0.1) AND (peso_actual_kg < (200)::numeric)),
	CONSTRAINT "chk_sesiones_planeadas_positivas" CHECK (sesiones_planeadas >= 0),
	CONSTRAINT "chk_sesiones_realizadas_validas" CHECK ((sesiones_realizadas >= 0) AND (sesiones_realizadas <= sesiones_planeadas))
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "plan_ejercicio_resenas" (
	"id" integer PRIMARY KEY DEFAULT nextval('resenas_base_id_seq'::regclass) NOT NULL,
	"cliente_id" integer NOT NULL,
	"puntuacion" integer NOT NULL,
	"comentario" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"plan_ejercicio_id" integer NOT NULL,
	CONSTRAINT "plan_ejercicio_resenas_cliente_id_plan_ejercicio_id_key" UNIQUE("cliente_id","plan_ejercicio_id"),
	CONSTRAINT "chk_puntuacion_valida" CHECK ((puntuacion >= 1) AND (puntuacion <= 10)),
	CONSTRAINT "resenas_base_puntuacion_check" CHECK ((puntuacion >= 1) AND (puntuacion <= 10))
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "planes_ejercicio" (
	"id" serial PRIMARY KEY NOT NULL,
	"mascota_id" integer NOT NULL,
	"veterinario_id" integer NOT NULL,
	"fecha_inicio" date NOT NULL,
	"fecha_fin" date NOT NULL,
	"estado" "plan_estado_enum" NOT NULL,
	"objetivos" text NOT NULL,
	"observaciones" text,
	"intensidad_global" "intensidad_enum" NOT NULL,
	"frecuencia_semanal" smallint NOT NULL,
	"duracion_total_min" smallint NOT NULL,
	"calorias_objetivo" numeric(10, 2),
	"version" integer DEFAULT 1 NOT NULL,
	"motivo_cierre" text,
	"consentimiento" boolean DEFAULT false NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "chk_calorias_objetivo_positivas" CHECK ((calorias_objetivo IS NULL) OR (calorias_objetivo >= (0)::numeric)),
	CONSTRAINT "chk_duracion_total_positiva" CHECK (duracion_total_min > 0),
	CONSTRAINT "chk_fechas_plan_validas" CHECK (fecha_fin > fecha_inicio),
	CONSTRAINT "chk_frecuencia_semanal_valida" CHECK ((frecuencia_semanal > 0) AND (frecuencia_semanal <= 7)),
	CONSTRAINT "chk_objetivos_no_vacios" CHECK (objetivos !~ '^s*$'::text)
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "preferencias_notificacion" (
	"cliente_id" integer PRIMARY KEY NOT NULL,
	"correo" boolean DEFAULT false,
	"push" boolean DEFAULT false,
	"sms" boolean DEFAULT false,
	"frecuencia" "notif_frecuencia_enum" NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "chk_al_menos_un_canal" CHECK ((correo = true) OR (push = true) OR (sms = true))
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "producto_fotos" (
	"id" serial PRIMARY KEY NOT NULL,
	"producto_id" integer NOT NULL,
	"url" varchar(255) NOT NULL,
	"formato" "imagen_formato_enum",
	"descripcion" varchar(150),
	"orden" smallint,
	"principal" boolean DEFAULT false NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "uq_producto_fotos_orden" UNIQUE("producto_id","orden"),
	CONSTRAINT "chk_orden_positivo" CHECK ((orden IS NULL) OR (orden > 0)),
	CONSTRAINT "chk_url_formato_valido" CHECK ((url)::text ~ '^https?://[^s/$.?#].[^s]*$'::text),
	CONSTRAINT "chk_url_no_vacia" CHECK ((url)::text !~ '^s*$'::text)
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "producto_resenas" (
	"id" integer PRIMARY KEY DEFAULT nextval('resenas_base_id_seq'::regclass) NOT NULL,
	"cliente_id" integer NOT NULL,
	"puntuacion" integer NOT NULL,
	"comentario" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"producto_id" integer NOT NULL,
	CONSTRAINT "producto_resenas_cliente_id_producto_id_key" UNIQUE("cliente_id","producto_id"),
	CONSTRAINT "chk_puntuacion_valida" CHECK ((puntuacion >= 1) AND (puntuacion <= 10)),
	CONSTRAINT "resenas_base_puntuacion_check" CHECK ((puntuacion >= 1) AND (puntuacion <= 10))
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "productos" (
	"id" serial PRIMARY KEY NOT NULL,
	"nombre" varchar(200) NOT NULL,
	"codigo" varchar(50) NOT NULL,
	"marca_id" integer NOT NULL,
	"especie" "especie_enum" NOT NULL,
	"raza_id" integer,
	"etiquetas_clinicas_id" integer,
	"descripcion" text,
	"precio" numeric(12, 2) NOT NULL,
	"stock" integer NOT NULL,
	"activo" boolean DEFAULT true NOT NULL,
	"edad_recomendada" "producto_edad_enum",
	"tamano_recomendado" "tamano_enum",
	"tipo_alimento" "producto_tipo_alimento_enum",
	"sabor_principal" varchar(50),
	"tipo_empaque" "producto_tipo_empaque_enum",
	"cantidad" numeric(10, 2) NOT NULL,
	"unidad" "unidad_medida_enum" NOT NULL,
	"proteinas" numeric(10, 2),
	"grasas" numeric(10, 2),
	"carbohidratos" numeric(10, 2),
	"fibra" numeric(10, 2),
	"version" integer DEFAULT 1 NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "uq_productos_codigo" UNIQUE("codigo"),
	CONSTRAINT "chk_cantidad_positiva" CHECK (cantidad > (0)::numeric),
	CONSTRAINT "chk_carbohidratos_validos" CHECK ((carbohidratos IS NULL) OR ((carbohidratos >= (0)::numeric) AND (carbohidratos <= (100)::numeric))),
	CONSTRAINT "chk_codigo_producto_valido" CHECK ((codigo)::text !~ '^s*$'::text),
	CONSTRAINT "chk_fibra_valida" CHECK ((fibra IS NULL) OR ((fibra >= (0)::numeric) AND (fibra <= (100)::numeric))),
	CONSTRAINT "chk_grasas_validas" CHECK ((grasas IS NULL) OR ((grasas >= (0)::numeric) AND (grasas <= (100)::numeric))),
	CONSTRAINT "chk_nombre_producto_valido" CHECK ((nombre)::text !~ '^s*$'::text),
	CONSTRAINT "chk_nutricion_valida" CHECK (((proteinas IS NULL) AND (grasas IS NULL) AND (carbohidratos IS NULL) AND (fibra IS NULL)) OR ((((COALESCE(proteinas, (0)::numeric) + COALESCE(grasas, (0)::numeric)) + COALESCE(carbohidratos, (0)::numeric)) + COALESCE(fibra, (0)::numeric)) <= (100)::numeric)),
	CONSTRAINT "chk_precio_positivo" CHECK (precio >= (0)::numeric),
	CONSTRAINT "chk_proteinas_validas" CHECK ((proteinas IS NULL) OR ((proteinas >= (0)::numeric) AND (proteinas <= (100)::numeric))),
	CONSTRAINT "chk_stock_no_negativo" CHECK (stock >= 0)
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "promocion_productos" (
	"promocion_id" integer NOT NULL,
	"producto_id" integer NOT NULL,
	CONSTRAINT "promocion_productos_pkey" PRIMARY KEY("promocion_id","producto_id")
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "promociones" (
	"id" serial PRIMARY KEY NOT NULL,
	"tipo" "cupon_tipo_enum" NOT NULL,
	"valor" numeric(10, 2) NOT NULL,
	"fecha_inicio" date NOT NULL,
	"fecha_fin" date NOT NULL,
	"alcance" varchar(20) NOT NULL,
	"condiciones" text,
	"estado" "estado_simple_enum" DEFAULT 'ACTIVO' NOT NULL,
	"version" integer DEFAULT 1 NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "chk_alcance_no_vacio" CHECK ((alcance)::text !~ '^s*$'::text),
	CONSTRAINT "chk_fechas_promocion_validas" CHECK (fecha_fin > fecha_inicio),
	CONSTRAINT "chk_valor_positivo" CHECK (valor > (0)::numeric)
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "proveedores" (
	"id" serial PRIMARY KEY NOT NULL,
	"nombre" varchar(200) NOT NULL,
	"rfc" varchar(20) NOT NULL,
	"regimen_fiscal" varchar(50) NOT NULL,
	"pais" varchar(50) NOT NULL,
	"direccion" text NOT NULL,
	"correo" varchar(50) NOT NULL,
	"correo_alterno" varchar(50),
	"telefono" varchar(20) NOT NULL,
	"estado" "estado_simple_enum" DEFAULT 'ACTIVO' NOT NULL,
	"constancia_situacion" boolean,
	"opinion_fiscal" boolean,
	"condiciones_pago" varchar(50),
	"cuenta_bancaria" varchar(18),
	"observaciones" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "uq_prov_rfc" UNIQUE("rfc"),
	CONSTRAINT "chk_correo_alterno_valido" CHECK ((correo_alterno IS NULL) OR ((correo_alterno)::text ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+.[A-Za-z]{2,}$'::text)),
	CONSTRAINT "chk_correo_proveedor_valido" CHECK ((correo)::text ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+.[A-Za-z]{2,}$'::text),
	CONSTRAINT "chk_cuenta_bancaria_valida" CHECK ((cuenta_bancaria IS NULL) OR ((cuenta_bancaria)::text ~ '^[0-9]{10,18}$'::text)),
	CONSTRAINT "chk_direccion_no_vacia" CHECK (direccion !~ '^s*$'::text),
	CONSTRAINT "chk_nombre_proveedor_valido" CHECK ((nombre)::text !~ '^s*$'::text),
	CONSTRAINT "chk_pais_no_vacio" CHECK ((pais)::text !~ '^s*$'::text),
	CONSTRAINT "chk_regimen_fiscal_no_vacio" CHECK ((regimen_fiscal)::text !~ '^s*$'::text),
	CONSTRAINT "chk_rfc_valido" CHECK ((rfc)::text ~ '^[A-Z&Ñ]{3,4}[0-9]{6}[A-Z0-9]{3}$'::text),
	CONSTRAINT "chk_telefono_proveedor_valido" CHECK ((telefono)::text ~ '^[0-9()+ -]{10,20}$'::text)
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "razas" (
	"id" serial PRIMARY KEY NOT NULL,
	"nombre" varchar(150) NOT NULL,
	"descripcion" text,
	CONSTRAINT "chk_nombre_raza_valido" CHECK ((nombre)::text !~ '^s*$'::text)
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "recomendaciones_clinicas" (
	"id" serial PRIMARY KEY NOT NULL,
	"alerta_id" integer,
	"veterinario_id" integer NOT NULL,
	"motivo" text NOT NULL,
	"instrucciones" text NOT NULL,
	"prioridad" "prioridad_enum" NOT NULL,
	"estado" "recomendacion_estado_enum" NOT NULL,
	"comentarios" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "chk_instrucciones_no_vacias" CHECK (instrucciones !~ '^s*$'::text),
	CONSTRAINT "chk_motivo_no_vacio" CHECK (motivo !~ '^s*$'::text)
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "resenas_base" (
	"id" serial PRIMARY KEY NOT NULL,
	"cliente_id" integer NOT NULL,
	"puntuacion" integer NOT NULL,
	"comentario" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "chk_puntuacion_valida" CHECK ((puntuacion >= 1) AND (puntuacion <= 10)),
	CONSTRAINT "resenas_base_puntuacion_check" CHECK ((puntuacion >= 1) AND (puntuacion <= 10))
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "roles" (
	"id" serial PRIMARY KEY NOT NULL,
	"nombre" varchar(200) NOT NULL,
	"descripcion" varchar(255) NOT NULL,
	"estado" "estado_simple_enum" DEFAULT 'ACTIVO' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "uq_rol_nombre" UNIQUE("nombre"),
	CONSTRAINT "chk_descripcion_rol_valida" CHECK ((descripcion)::text !~ '^s*$'::text),
	CONSTRAINT "chk_nombre_rol_valido" CHECK ((nombre)::text !~ '^s*$'::text)
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "soporte_resenas" (
	"id" integer PRIMARY KEY DEFAULT nextval('resenas_base_id_seq'::regclass) NOT NULL,
	"cliente_id" integer NOT NULL,
	"puntuacion" integer NOT NULL,
	"comentario" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"soporte_ticket_id" integer NOT NULL,
	CONSTRAINT "soporte_resenas_cliente_id_soporte_ticket_id_key" UNIQUE("cliente_id","soporte_ticket_id"),
	CONSTRAINT "chk_puntuacion_valida" CHECK ((puntuacion >= 1) AND (puntuacion <= 10)),
	CONSTRAINT "resenas_base_puntuacion_check" CHECK ((puntuacion >= 1) AND (puntuacion <= 10))
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "soporte_tickets" (
	"id" serial PRIMARY KEY NOT NULL,
	"cliente_id" integer,
	"asunto" varchar(200),
	"mensaje" text,
	"categoria" "soporte_categoria_enum",
	"prioridad" "prioridad_enum",
	"estado" "soporte_estado_enum" NOT NULL,
	"canal" "soporte_canal_enum",
	"comentarios_internos" text,
	"updated_at" timestamp with time zone,
	"fecha_cierre" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "chk_asunto_no_vacio" CHECK ((asunto)::text !~ '^s*$'::text),
	CONSTRAINT "chk_mensaje_no_vacio" CHECK (mensaje !~ '^s*$'::text)
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "tablas_sistema" (
	"id" serial PRIMARY KEY NOT NULL,
	"nombre" varchar(100) NOT NULL,
	"descripcion" text,
	"modulo" varchar(50),
	"estado" "estado_simple_enum" DEFAULT 'ACTIVO' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "uq_tablas_nombre" UNIQUE("nombre"),
	CONSTRAINT "chk_nombre_tabla_valido" CHECK ((nombre)::text !~ '^s*$'::text)
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "telefonos" (
	"id" serial PRIMARY KEY NOT NULL,
	"cliente_id" integer NOT NULL,
	"telefono" varchar(15) NOT NULL,
	"tipo" "telefono_enum",
	CONSTRAINT "chk_telefono_formato" CHECK ((telefono)::text ~ '^[0-9()+ -]{10,15}$'::text)
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "veterinario_resenas" (
	"id" integer PRIMARY KEY DEFAULT nextval('resenas_base_id_seq'::regclass) NOT NULL,
	"cliente_id" integer NOT NULL,
	"puntuacion" integer NOT NULL,
	"comentario" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"veterinario_id" integer NOT NULL,
	CONSTRAINT "veterinario_resenas_cliente_id_veterinario_id_key" UNIQUE("cliente_id","veterinario_id"),
	CONSTRAINT "chk_puntuacion_valida" CHECK ((puntuacion >= 1) AND (puntuacion <= 10)),
	CONSTRAINT "resenas_base_puntuacion_check" CHECK ((puntuacion >= 1) AND (puntuacion <= 10))
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "veterinarios" (
	"id" serial PRIMARY KEY NOT NULL,
	"nombre" varchar(50) NOT NULL,
	"primer_apellido" varchar(50) NOT NULL,
	"segundo_apellido" varchar(50),
	"cedula_profesional" varchar(50) NOT NULL,
	"especialidad" varchar(50) NOT NULL,
	"correo" varchar(100) NOT NULL,
	"telefono" varchar(12) NOT NULL,
	"estado" "estado_simple_enum" DEFAULT 'ACTIVO' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "uq_vet_cedula" UNIQUE("cedula_profesional"),
	CONSTRAINT "uq_vet_correo" UNIQUE("correo"),
	CONSTRAINT "chk_vet_correo_valido" CHECK ((correo)::text ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+.[A-Za-z]{2,}$'::text),
	CONSTRAINT "chk_vet_telefono_valido" CHECK ((telefono)::text ~ '^[0-9()+ -]{10,12}$'::text)
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "vistos_recientemente" (
	"id" serial PRIMARY KEY NOT NULL,
	"cliente_id" integer,
	"producto_id" integer,
	"fecha_visto" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
DROP TABLE "detalle_dieta" CASCADE;--> statement-breakpoint
DROP TABLE "detalle_pedido" CASCADE;--> statement-breakpoint
DROP TABLE "dieta" CASCADE;--> statement-breakpoint
DROP TABLE "direccion" CASCADE;--> statement-breakpoint
DROP TABLE "especie" CASCADE;--> statement-breakpoint
DROP TABLE "habitos_alimenticios" CASCADE;--> statement-breakpoint
DROP TABLE "historial_operacion" CASCADE;--> statement-breakpoint
DROP TABLE "historial_salud" CASCADE;--> statement-breakpoint
DROP TABLE "mascota" CASCADE;--> statement-breakpoint
DROP TABLE "pedido" CASCADE;--> statement-breakpoint
DROP TABLE "producto" CASCADE;--> statement-breakpoint
DROP TABLE "raza" CASCADE;--> statement-breakpoint
DROP TABLE "registro_alimentacion" CASCADE;--> statement-breakpoint
DROP TABLE "registro_dieta" CASCADE;--> statement-breakpoint
DROP TABLE "usuario" CASCADE;--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "alertas" ADD CONSTRAINT "alertas_mascota_id_fkey" FOREIGN KEY ("mascota_id") REFERENCES "public"."mascotas"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "alertas" ADD CONSTRAINT "alertas_veterinario_id_fkey" FOREIGN KEY ("veterinario_id") REFERENCES "public"."veterinarios"("id") ON DELETE restrict ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "alimentos_consumidos" ADD CONSTRAINT "alimentos_consumidos_mascota_id_fkey" FOREIGN KEY ("mascota_id") REFERENCES "public"."mascotas"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "alimentos_consumidos" ADD CONSTRAINT "alimentos_consumidos_producto_id_fkey" FOREIGN KEY ("producto_id") REFERENCES "public"."productos"("id") ON DELETE restrict ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "alimentos_consumidos_libre" ADD CONSTRAINT "alimentos_consumidos_libre_mascota_id_fkey" FOREIGN KEY ("mascota_id") REFERENCES "public"."mascotas"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "carrito_items" ADD CONSTRAINT "carrito_items_carrito_id_fkey" FOREIGN KEY ("carrito_id") REFERENCES "public"."carritos"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "carrito_items" ADD CONSTRAINT "carrito_items_producto_id_fkey" FOREIGN KEY ("producto_id") REFERENCES "public"."productos"("id") ON DELETE restrict ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "carritos" ADD CONSTRAINT "carritos_cliente_id_fkey" FOREIGN KEY ("cliente_id") REFERENCES "public"."clientes"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "compras_proveedor" ADD CONSTRAINT "compras_proveedor_proveedor_id_fkey" FOREIGN KEY ("proveedor_id") REFERENCES "public"."proveedores"("id") ON DELETE restrict ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "compras_proveedor_items" ADD CONSTRAINT "compras_proveedor_items_compra_id_fkey" FOREIGN KEY ("compra_id") REFERENCES "public"."compras_proveedor"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "compras_proveedor_items" ADD CONSTRAINT "compras_proveedor_items_producto_id_fkey" FOREIGN KEY ("producto_id") REFERENCES "public"."productos"("id") ON DELETE restrict ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "devoluciones" ADD CONSTRAINT "devoluciones_pedido_id_fkey" FOREIGN KEY ("pedido_id") REFERENCES "public"."pedidos"("id") ON DELETE restrict ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "dieta_items" ADD CONSTRAINT "dieta_items_dieta_id_fkey" FOREIGN KEY ("dieta_id") REFERENCES "public"."dietas"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "dieta_items" ADD CONSTRAINT "dieta_items_producto_id_fkey" FOREIGN KEY ("producto_id") REFERENCES "public"."productos"("id") ON DELETE set null ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "dieta_progreso" ADD CONSTRAINT "dieta_progreso_dieta_id_fkey" FOREIGN KEY ("dieta_id") REFERENCES "public"."dietas"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "dieta_resenas" ADD CONSTRAINT "dieta_resenas_dieta_id_fkey" FOREIGN KEY ("dieta_id") REFERENCES "public"."dietas"("id") ON DELETE restrict ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "dietas" ADD CONSTRAINT "dietas_mascota_id_fkey" FOREIGN KEY ("mascota_id") REFERENCES "public"."mascotas"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "dietas" ADD CONSTRAINT "dietas_veterinario_id_fkey" FOREIGN KEY ("veterinario_id") REFERENCES "public"."veterinarios"("id") ON DELETE restrict ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "direcciones" ADD CONSTRAINT "direcciones_cliente_id_fkey" FOREIGN KEY ("cliente_id") REFERENCES "public"."clientes"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "documentos_medicos" ADD CONSTRAINT "documentos_medicos_mascota_id_fkey" FOREIGN KEY ("mascota_id") REFERENCES "public"."mascotas"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "ejercicio_ejecuciones" ADD CONSTRAINT "ejercicio_ejecuciones_ejercicio_id_fkey" FOREIGN KEY ("ejercicio_id") REFERENCES "public"."ejercicios_catalogo"("id") ON DELETE restrict ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "ejercicio_ejecuciones" ADD CONSTRAINT "ejercicio_ejecuciones_mascota_id_fkey" FOREIGN KEY ("mascota_id") REFERENCES "public"."mascotas"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "envios" ADD CONSTRAINT "envios_pedido_id_fkey" FOREIGN KEY ("pedido_id") REFERENCES "public"."pedidos"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "estado_animo_resumen" ADD CONSTRAINT "estado_animo_resumen_mascota_id_fkey" FOREIGN KEY ("mascota_id") REFERENCES "public"."mascotas"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "facturas" ADD CONSTRAINT "facturas_pedido_id_fkey" FOREIGN KEY ("pedido_id") REFERENCES "public"."pedidos"("id") ON DELETE restrict ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "favoritos" ADD CONSTRAINT "favoritos_cliente_id_fkey" FOREIGN KEY ("cliente_id") REFERENCES "public"."clientes"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "favoritos" ADD CONSTRAINT "favoritos_producto_id_fkey" FOREIGN KEY ("producto_id") REFERENCES "public"."productos"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "heces_resumen" ADD CONSTRAINT "heces_resumen_mascota_id_fkey" FOREIGN KEY ("mascota_id") REFERENCES "public"."mascotas"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "mascota_alergias" ADD CONSTRAINT "mascota_alergias_mascota_id_fkey" FOREIGN KEY ("mascota_id") REFERENCES "public"."mascotas"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "mascota_condiciones" ADD CONSTRAINT "mascota_condiciones_mascota_id_fkey" FOREIGN KEY ("mascota_id") REFERENCES "public"."mascotas"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "mascota_estado_animo" ADD CONSTRAINT "mascota_estado_animo_mascota_id_fkey" FOREIGN KEY ("mascota_id") REFERENCES "public"."mascotas"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "mascota_eventos_medicos" ADD CONSTRAINT "mascota_eventos_medicos_mascota_id_fkey" FOREIGN KEY ("mascota_id") REFERENCES "public"."mascotas"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "mascota_heces_registros" ADD CONSTRAINT "mascota_heces_registros_mascota_id_fkey" FOREIGN KEY ("mascota_id") REFERENCES "public"."mascotas"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "mascota_operaciones" ADD CONSTRAINT "mascota_operaciones_mascota_id_fkey" FOREIGN KEY ("mascota_id") REFERENCES "public"."mascotas"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "mascota_peso_registros" ADD CONSTRAINT "mascota_peso_registros_mascota_id_fkey" FOREIGN KEY ("mascota_id") REFERENCES "public"."mascotas"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "mascota_vacunas" ADD CONSTRAINT "mascota_vacunas_mascota_id_fkey" FOREIGN KEY ("mascota_id") REFERENCES "public"."mascotas"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "mascotas" ADD CONSTRAINT "mascotas_cliente_id_fkey" FOREIGN KEY ("cliente_id") REFERENCES "public"."clientes"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "mascotas" ADD CONSTRAINT "mascotas_raza_id_fkey" FOREIGN KEY ("raza_id") REFERENCES "public"."razas"("id") ON DELETE restrict ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "notificaciones" ADD CONSTRAINT "notificaciones_cliente_id_fkey" FOREIGN KEY ("cliente_id") REFERENCES "public"."clientes"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "pagos" ADD CONSTRAINT "pagos_cliente_id_fkey" FOREIGN KEY ("cliente_id") REFERENCES "public"."clientes"("id") ON DELETE restrict ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "pagos" ADD CONSTRAINT "pagos_pedido_id_fkey" FOREIGN KEY ("pedido_id") REFERENCES "public"."pedidos"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "parametros_alerta_animo" ADD CONSTRAINT "parametros_alerta_animo_mascota_id_fkey" FOREIGN KEY ("mascota_id") REFERENCES "public"."mascotas"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "parametros_alerta_animo" ADD CONSTRAINT "parametros_alerta_animo_veterinario_id_fkey" FOREIGN KEY ("veterinario_id") REFERENCES "public"."veterinarios"("id") ON DELETE restrict ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "parametros_alerta_heces" ADD CONSTRAINT "parametros_alerta_heces_mascota_id_fkey" FOREIGN KEY ("mascota_id") REFERENCES "public"."mascotas"("id") ON DELETE set null ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "parametros_alerta_heces" ADD CONSTRAINT "parametros_alerta_heces_veterinario_id_fkey" FOREIGN KEY ("veterinario_id") REFERENCES "public"."veterinarios"("id") ON DELETE restrict ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "parametros_alerta_peso" ADD CONSTRAINT "parametros_alerta_peso_mascota_id_fkey" FOREIGN KEY ("mascota_id") REFERENCES "public"."mascotas"("id") ON DELETE set null ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "parametros_alerta_peso" ADD CONSTRAINT "parametros_alerta_peso_veterinario_id_fkey" FOREIGN KEY ("veterinario_id") REFERENCES "public"."veterinarios"("id") ON DELETE restrict ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "pedido_items" ADD CONSTRAINT "pedido_items_pedido_id_fkey" FOREIGN KEY ("pedido_id") REFERENCES "public"."pedidos"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "pedido_items" ADD CONSTRAINT "pedido_items_producto_id_fkey" FOREIGN KEY ("producto_id") REFERENCES "public"."productos"("id") ON DELETE restrict ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "pedidos" ADD CONSTRAINT "pedidos_cliente_id_fkey" FOREIGN KEY ("cliente_id") REFERENCES "public"."clientes"("id") ON DELETE restrict ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "pedidos" ADD CONSTRAINT "pedidos_direccion_envio_id_fkey" FOREIGN KEY ("direccion_envio_id") REFERENCES "public"."direcciones"("id") ON DELETE restrict ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "permisos_granulares" ADD CONSTRAINT "permisos_granulares_rol_id_fkey" FOREIGN KEY ("rol_id") REFERENCES "public"."roles"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "permisos_granulares" ADD CONSTRAINT "permisos_granulares_tabla_id_fkey" FOREIGN KEY ("tabla_id") REFERENCES "public"."tablas_sistema"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "peso_resumen" ADD CONSTRAINT "peso_resumen_mascota_id_fkey" FOREIGN KEY ("mascota_id") REFERENCES "public"."mascotas"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "plan_ejercicio_items" ADD CONSTRAINT "plan_ejercicio_items_ejercicio_id_fkey" FOREIGN KEY ("ejercicio_id") REFERENCES "public"."ejercicios_catalogo"("id") ON DELETE restrict ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "plan_ejercicio_items" ADD CONSTRAINT "plan_ejercicio_items_plan_id_fkey" FOREIGN KEY ("plan_id") REFERENCES "public"."planes_ejercicio"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "plan_ejercicio_progreso" ADD CONSTRAINT "plan_ejercicio_progreso_plan_id_fkey" FOREIGN KEY ("plan_id") REFERENCES "public"."planes_ejercicio"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "plan_ejercicio_resenas" ADD CONSTRAINT "plan_ejercicio_resenas_plan_ejercicio_id_fkey" FOREIGN KEY ("plan_ejercicio_id") REFERENCES "public"."planes_ejercicio"("id") ON DELETE restrict ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "planes_ejercicio" ADD CONSTRAINT "planes_ejercicio_mascota_id_fkey" FOREIGN KEY ("mascota_id") REFERENCES "public"."mascotas"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "planes_ejercicio" ADD CONSTRAINT "planes_ejercicio_veterinario_id_fkey" FOREIGN KEY ("veterinario_id") REFERENCES "public"."veterinarios"("id") ON DELETE restrict ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "preferencias_notificacion" ADD CONSTRAINT "preferencias_notificacion_cliente_id_fkey" FOREIGN KEY ("cliente_id") REFERENCES "public"."clientes"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "producto_fotos" ADD CONSTRAINT "producto_fotos_producto_id_fkey" FOREIGN KEY ("producto_id") REFERENCES "public"."productos"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "producto_resenas" ADD CONSTRAINT "producto_resenas_producto_id_fkey" FOREIGN KEY ("producto_id") REFERENCES "public"."productos"("id") ON DELETE restrict ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "productos" ADD CONSTRAINT "productos_etiquetas_clinicas_id_fkey" FOREIGN KEY ("etiquetas_clinicas_id") REFERENCES "public"."etiquetas_clinicas"("id") ON DELETE set null ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "productos" ADD CONSTRAINT "productos_marca_id_fkey" FOREIGN KEY ("marca_id") REFERENCES "public"."marcas"("id") ON DELETE restrict ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "productos" ADD CONSTRAINT "productos_raza_id_fkey" FOREIGN KEY ("raza_id") REFERENCES "public"."razas"("id") ON DELETE set null ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "promocion_productos" ADD CONSTRAINT "promocion_productos_producto_id_fkey" FOREIGN KEY ("producto_id") REFERENCES "public"."productos"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "promocion_productos" ADD CONSTRAINT "promocion_productos_promocion_id_fkey" FOREIGN KEY ("promocion_id") REFERENCES "public"."promociones"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "recomendaciones_clinicas" ADD CONSTRAINT "recomendaciones_clinicas_alerta_id_fkey" FOREIGN KEY ("alerta_id") REFERENCES "public"."alertas"("id") ON DELETE set null ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "recomendaciones_clinicas" ADD CONSTRAINT "recomendaciones_clinicas_veterinario_id_fkey" FOREIGN KEY ("veterinario_id") REFERENCES "public"."veterinarios"("id") ON DELETE restrict ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "resenas_base" ADD CONSTRAINT "resenas_base_cliente_id_fkey" FOREIGN KEY ("cliente_id") REFERENCES "public"."clientes"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "soporte_resenas" ADD CONSTRAINT "soporte_resenas_soporte_ticket_id_fkey" FOREIGN KEY ("soporte_ticket_id") REFERENCES "public"."soporte_tickets"("id") ON DELETE restrict ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "soporte_tickets" ADD CONSTRAINT "soporte_tickets_cliente_id_fkey" FOREIGN KEY ("cliente_id") REFERENCES "public"."clientes"("id") ON DELETE set null ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "telefonos" ADD CONSTRAINT "telefonos_cliente_id_fkey" FOREIGN KEY ("cliente_id") REFERENCES "public"."clientes"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "veterinario_resenas" ADD CONSTRAINT "veterinario_resenas_veterinario_id_fkey" FOREIGN KEY ("veterinario_id") REFERENCES "public"."veterinarios"("id") ON DELETE restrict ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "vistos_recientemente" ADD CONSTRAINT "vistos_recientemente_cliente_id_fkey" FOREIGN KEY ("cliente_id") REFERENCES "public"."clientes"("id") ON DELETE set null ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "vistos_recientemente" ADD CONSTRAINT "vistos_recientemente_producto_id_fkey" FOREIGN KEY ("producto_id") REFERENCES "public"."productos"("id") ON DELETE set null ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "idx_alertas_fecha_creacion" ON "alertas" USING btree ("created_at" timestamptz_ops);--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "idx_alertas_fecha_tipo" ON "alertas" USING btree ("created_at" enum_ops,"tipo" enum_ops);--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "idx_alertas_mascota_estado" ON "alertas" USING btree ("mascota_id" int4_ops,"estado" int4_ops);--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "idx_alertas_veterinario" ON "alertas" USING btree ("veterinario_id" int4_ops,"estado" int4_ops);--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "idx_alimentos_consumidos_producto" ON "alimentos_consumidos" USING btree ("producto_id" int4_ops);--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "idx_alimentos_consumidos_libre_mascota_fecha" ON "alimentos_consumidos_libre" USING btree ("mascota_id" int4_ops,"fecha" int4_ops);--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "idx_carrito_items_producto" ON "carrito_items" USING btree ("producto_id" int4_ops);--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "idx_carritos_cliente_estado" ON "carritos" USING btree ("cliente_id" int4_ops,"estado" int4_ops);--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "idx_clientes_correo_estado" ON "clientes" USING btree ("correo" enum_ops,"estado" text_ops);--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "idx_clientes_nombre_apellido" ON "clientes" USING btree ("nombre" text_ops,"primer_apellido" text_ops);--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "idx_dieta_items_dieta" ON "dieta_items" USING btree ("dieta_id" int4_ops);--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "idx_dieta_items_producto" ON "dieta_items" USING btree ("producto_id" int4_ops);--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "idx_dieta_resenas_dieta" ON "dieta_resenas" USING btree ("dieta_id" int4_ops);--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "idx_dietas_estado_fecha" ON "dietas" USING btree ("estado" date_ops,"fecha_inicio" enum_ops);--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "idx_dietas_fechas" ON "dietas" USING btree ("fecha_inicio" date_ops,"fecha_fin" date_ops);--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "idx_dietas_mascota" ON "dietas" USING btree ("mascota_id" int4_ops);--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "idx_dietas_veterinario" ON "dietas" USING btree ("veterinario_id" int4_ops);--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "idx_dietas_veterinario_estado" ON "dietas" USING btree ("veterinario_id" date_ops,"estado" int4_ops,"fecha_inicio" date_ops);--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "idx_mascota_estado_animo_mascota_fecha" ON "mascota_estado_animo" USING btree ("mascota_id" int4_ops,"created_at" int4_ops);--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "idx_mascota_heces_registros_mascota_fecha" ON "mascota_heces_registros" USING btree ("mascota_id" int4_ops,"created_at" int4_ops);--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "idx_mascota_peso_registros_mascota_fecha" ON "mascota_peso_registros" USING btree ("mascota_id" int4_ops,"created_at" int4_ops);--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "idx_mascotas_cliente_estado" ON "mascotas" USING btree ("cliente_id" int4_ops,"estado" int4_ops);--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "idx_mascotas_especie_raza" ON "mascotas" USING btree ("especie" enum_ops,"raza_id" int4_ops);--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "idx_mascotas_nombre" ON "mascotas" USING btree ("nombre" text_ops);--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "idx_notificaciones_cliente_fecha" ON "notificaciones" USING btree ("cliente_id" int4_ops,"fecha_envio" int4_ops);--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "idx_pedido_items_producto" ON "pedido_items" USING btree ("producto_id" int4_ops);--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "idx_pedidos_cliente_estado" ON "pedidos" USING btree ("cliente_id" int4_ops,"estado" enum_ops);--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "idx_pedidos_fecha_entrega" ON "pedidos" USING btree ("fecha_entrega_estimada" date_ops);--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "idx_pedidos_fecha_estado" ON "pedidos" USING btree ("created_at" timestamptz_ops,"estado" timestamptz_ops);--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "idx_pedidos_ventas_diarias" ON "pedidos" USING btree (((created_at AT TIME ZONE 'UTC'::text))::date,estado,total);--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "idx_plan_ejercicio_resenas_plan" ON "plan_ejercicio_resenas" USING btree ("plan_ejercicio_id" int4_ops);--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "idx_planes_ejercicio_estado" ON "planes_ejercicio" USING btree ("estado" date_ops,"fecha_inicio" date_ops);--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "idx_planes_ejercicio_vet_mascota" ON "planes_ejercicio" USING btree ("veterinario_id" date_ops,"mascota_id" int4_ops,"estado" date_ops,"fecha_inicio" enum_ops);--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "idx_producto_resenas_producto" ON "producto_resenas" USING btree ("producto_id" int4_ops);--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "idx_producto_resenas_puntuacion" ON "producto_resenas" USING btree ("producto_id" int4_ops,"puntuacion" int4_ops);--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "idx_productos_edad" ON "productos" USING btree ("edad_recomendada" enum_ops);--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "idx_productos_especie" ON "productos" USING btree ("especie" enum_ops);--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "idx_productos_especie_edad" ON "productos" USING btree ("especie" enum_ops,"edad_recomendada" enum_ops);--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "idx_productos_etiqueta_clinica" ON "productos" USING btree ("etiquetas_clinicas_id" int4_ops) WHERE (etiquetas_clinicas_id IS NOT NULL);--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "idx_productos_marca_activo" ON "productos" USING btree ("marca_id" int4_ops,"activo" int4_ops);--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "idx_productos_nombre_busqueda" ON "productos" USING gin (to_tsvector('spanish'::regconfig);--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "idx_productos_precio_stock" ON "productos" USING btree ("precio" int4_ops,"stock" numeric_ops) WHERE (activo = true);--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "idx_productos_recomendacion" ON "productos" USING btree ("especie" bool_ops,"edad_recomendada" bool_ops,"tamano_recomendado" enum_ops,"activo" enum_ops) WHERE (activo = true);--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "idx_productos_stock_bajo" ON "productos" USING btree ("stock" int4_ops) WHERE (stock < 10);--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "idx_productos_tamano" ON "productos" USING btree ("tamano_recomendado" enum_ops);--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "idx_resenas_base_cliente" ON "resenas_base" USING btree ("cliente_id" int4_ops);--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "idx_resenas_base_creacion" ON "resenas_base" USING btree ("created_at" timestamptz_ops);--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "idx_soporte_resenas_ticket" ON "soporte_resenas" USING btree ("soporte_ticket_id" int4_ops);--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "idx_veterinario_resenas_vet" ON "veterinario_resenas" USING btree ("veterinario_id" int4_ops);--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "idx_veterinarios_especialidad" ON "veterinarios" USING btree ("especialidad" text_ops);