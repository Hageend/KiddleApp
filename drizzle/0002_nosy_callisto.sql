ALTER TABLE "registro_alimentacion" ALTER COLUMN "id_producto" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "registro_alimentacion" ADD COLUMN "nombre_alimento" text;--> statement-breakpoint
ALTER TABLE "registro_alimentacion" ADD COLUMN "calorias_consumidas" integer;