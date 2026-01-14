CREATE TABLE IF NOT EXISTS "detalle_dieta" (
	"id_detalle_dieta" serial PRIMARY KEY NOT NULL,
	"id_dieta" integer NOT NULL,
	"id_producto" integer NOT NULL,
	"cantidad_recomendada" numeric(8, 2),
	"frecuencia" varchar(20),
	"momento_dia" varchar(20)
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "detalle_pedido" (
	"id_detalle_pedido" serial PRIMARY KEY NOT NULL,
	"id_pedido" integer NOT NULL,
	"id_producto" integer NOT NULL,
	"cantidad" integer NOT NULL,
	"precio_unitario" numeric(10, 2) NOT NULL,
	"subtotal" numeric(10, 2) NOT NULL
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "dieta" (
	"id_dieta" serial PRIMARY KEY NOT NULL,
	"id_mascota" integer NOT NULL,
	"fecha_creacion" date DEFAULT CURRENT_DATE,
	"estado" varchar(20),
	"calorias_totales" numeric(8, 2),
	"proteina_total" numeric(8, 2),
	"grasa_total" numeric(8, 2),
	"fibra_total" numeric(8, 2),
	"tiempo_ejercicio_recomendado" integer,
	"tipo_ejercicio_recomendado" text,
	"comentario" text
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "direccion" (
	"id_direccion" serial PRIMARY KEY NOT NULL,
	"id_usuario" integer NOT NULL,
	"calle" varchar(255) NOT NULL,
	"numero_exterior" varchar(10),
	"numero_interior" varchar(10),
	"colonia" varchar(100) NOT NULL,
	"codigo_postal" varchar(10) NOT NULL,
	"estado" varchar(100) NOT NULL
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "especie" (
	"id_especie" serial PRIMARY KEY NOT NULL,
	"nombre" varchar(100) NOT NULL
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "habitos_alimenticios" (
	"id_habito" serial PRIMARY KEY NOT NULL,
	"id_mascota" integer NOT NULL,
	"alimento_principal" text,
	"cantidad_diaria" numeric(8, 2),
	"recibe_sobras" boolean DEFAULT false,
	"tipo_sobras" text,
	"cantidad_sobras" numeric(8, 2),
	"recibe_premios" boolean DEFAULT false,
	"tipo_premios" text,
	"cantidad_premios" numeric(8, 2)
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "historial_operacion" (
	"id_operacion" serial PRIMARY KEY NOT NULL,
	"id_mascota" integer NOT NULL,
	"tipo_operacion" text,
	"fecha_operacion" date
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "historial_salud" (
	"id_historial" serial PRIMARY KEY NOT NULL,
	"id_mascota" integer NOT NULL,
	"enfermedades" text,
	"medicamentos" text,
	"alergias_alimento" text,
	"sintomas_alergia" text
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "mascota" (
	"id_mascota" serial PRIMARY KEY NOT NULL,
	"id_usuario" integer NOT NULL,
	"id_raza" integer NOT NULL,
	"nombre" varchar(100) NOT NULL,
	"sexo" varchar(10),
	"fecha_nacimiento" date,
	"peso_inicial" numeric(5, 2),
	"altura" numeric(5, 2),
	"tamaño" varchar(20),
	"esterilizado" boolean DEFAULT false,
	"actividad" varchar(50),
	"fecha_registro" date DEFAULT CURRENT_DATE
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "pedido" (
	"id_pedido" serial PRIMARY KEY NOT NULL,
	"id_usuario" integer NOT NULL,
	"fecha_pedido" timestamp(6) DEFAULT CURRENT_TIMESTAMP,
	"total" numeric(10, 2) NOT NULL,
	"estado" varchar(20),
	"id_direccion_entrega" integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "producto" (
	"id_producto" serial PRIMARY KEY NOT NULL,
	"codigo_sku" varchar(100) NOT NULL,
	"nombre" varchar(255) NOT NULL,
	"marca" varchar(100),
	"id_especie" integer NOT NULL,
	"edad_recomendada" varchar(100),
	"tamaño" varchar(50),
	"tipo_alimento" varchar(100),
	"sabor_principal" varchar(100),
	"condiciones_especiales" text,
	"caracteristicas_especiales" text,
	"proteina" numeric(5, 2),
	"grasa" numeric(5, 2),
	"fibra" numeric(5, 2),
	"humedad" numeric(5, 2),
	"calorias_por_kg" numeric(8, 2),
	"peso_empaque_kg" numeric(8, 2),
	"tipo_empaque" varchar(100),
	"precio" numeric(10, 2) NOT NULL,
	"cantidad_disponible" integer DEFAULT 0
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "raza" (
	"id_raza" serial PRIMARY KEY NOT NULL,
	"id_especie" integer NOT NULL,
	"nombre" varchar(100) NOT NULL
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "registro_alimentacion" (
	"id_alimentacion" serial PRIMARY KEY NOT NULL,
	"id_registro" integer NOT NULL,
	"id_producto" integer NOT NULL,
	"cantidad_consumida" numeric(8, 2),
	"hora_alimentacion" varchar(20)
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "registro_dieta" (
	"id_registro" serial PRIMARY KEY NOT NULL,
	"id_mascota" integer NOT NULL,
	"fecha" date DEFAULT CURRENT_DATE,
	"peso" numeric(5, 2),
	"tiempo_ejercicio" integer,
	"tipo_ejercicio" text,
	"observaciones" text,
	"estado_animo" varchar(50)
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "usuario" (
	"id_usuario" serial PRIMARY KEY NOT NULL,
	"nombre" varchar(100) NOT NULL,
	"primer_apellido" varchar(100) NOT NULL,
	"segundo_apellido" varchar(100),
	"correo" varchar(255) NOT NULL,
	"contraseña_hash" varchar(255) NOT NULL,
	"telefono" varchar(20),
	"fecha_registro" date DEFAULT CURRENT_DATE
);
--> statement-breakpoint
DROP TABLE "guestBook" CASCADE;--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "detalle_dieta" ADD CONSTRAINT "detalle_dieta_id_dieta_fkey" FOREIGN KEY ("id_dieta") REFERENCES "public"."dieta"("id_dieta") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "detalle_dieta" ADD CONSTRAINT "detalle_dieta_id_producto_fkey" FOREIGN KEY ("id_producto") REFERENCES "public"."producto"("id_producto") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "detalle_pedido" ADD CONSTRAINT "detalle_pedido_id_pedido_fkey" FOREIGN KEY ("id_pedido") REFERENCES "public"."pedido"("id_pedido") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "detalle_pedido" ADD CONSTRAINT "detalle_pedido_id_producto_fkey" FOREIGN KEY ("id_producto") REFERENCES "public"."producto"("id_producto") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "dieta" ADD CONSTRAINT "dieta_id_mascota_fkey" FOREIGN KEY ("id_mascota") REFERENCES "public"."mascota"("id_mascota") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "direccion" ADD CONSTRAINT "direccion_id_usuario_fkey" FOREIGN KEY ("id_usuario") REFERENCES "public"."usuario"("id_usuario") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "habitos_alimenticios" ADD CONSTRAINT "habitos_alimenticios_id_mascota_fkey" FOREIGN KEY ("id_mascota") REFERENCES "public"."mascota"("id_mascota") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "historial_operacion" ADD CONSTRAINT "historial_operacion_id_mascota_fkey" FOREIGN KEY ("id_mascota") REFERENCES "public"."mascota"("id_mascota") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "historial_salud" ADD CONSTRAINT "historial_salud_id_mascota_fkey" FOREIGN KEY ("id_mascota") REFERENCES "public"."mascota"("id_mascota") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "mascota" ADD CONSTRAINT "mascota_id_raza_fkey" FOREIGN KEY ("id_raza") REFERENCES "public"."raza"("id_raza") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "mascota" ADD CONSTRAINT "mascota_id_usuario_fkey" FOREIGN KEY ("id_usuario") REFERENCES "public"."usuario"("id_usuario") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "pedido" ADD CONSTRAINT "pedido_id_direccion_entrega_fkey" FOREIGN KEY ("id_direccion_entrega") REFERENCES "public"."direccion"("id_direccion") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "pedido" ADD CONSTRAINT "pedido_id_usuario_fkey" FOREIGN KEY ("id_usuario") REFERENCES "public"."usuario"("id_usuario") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "producto" ADD CONSTRAINT "producto_id_especie_fkey" FOREIGN KEY ("id_especie") REFERENCES "public"."especie"("id_especie") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "raza" ADD CONSTRAINT "raza_id_especie_fkey" FOREIGN KEY ("id_especie") REFERENCES "public"."especie"("id_especie") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "registro_alimentacion" ADD CONSTRAINT "registro_alimentacion_id_producto_fkey" FOREIGN KEY ("id_producto") REFERENCES "public"."producto"("id_producto") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "registro_alimentacion" ADD CONSTRAINT "registro_alimentacion_id_registro_fkey" FOREIGN KEY ("id_registro") REFERENCES "public"."registro_dieta"("id_registro") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "registro_dieta" ADD CONSTRAINT "registro_dieta_id_mascota_fkey" FOREIGN KEY ("id_mascota") REFERENCES "public"."mascota"("id_mascota") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS "producto_codigo_sku_key" ON "producto" USING btree ("codigo_sku" text_ops);--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS "usuario_correo_key" ON "usuario" USING btree ("correo" text_ops);