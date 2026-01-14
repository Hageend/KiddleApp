# Kiddle 🐾

Kiddle es una aplicación integral de gestión de mascotas diseñada para ayudar a los dueños a realizar un seguimiento de la salud, la dieta y las actividades diarias de sus amigos peludos. Construida con un stack moderno, ofrece planes de dieta personalizados, monitoreo de salud y un registro detallado de alimentos.

## Características ✨

-   **🐶 Perfiles de Mascotas**: Gestiona perfiles detallados para tus mascotas, incluyendo raza, edad, peso y estado de esterilización.
-   **🥗 Planificación de Dieta Inteligente**: Genera planes de dieta personalizados basados en las necesidades específicas, alergias y condiciones de salud de tu mascota.
-   **📝 Registro de Alimentos**: Realiza un seguimiento del consumo diario de alimentos con una base de datos de productos o entradas manuales. Monitorea calorías, proteínas y grasas.
-   **🏥 Seguimiento de Salud**: Mantén un registro de condiciones médicas, alergias, medicamentos e historial quirúrgico.
-   **📊 Panel de Control**: Visualiza la actividad reciente, el historial de peso y la ingesta nutricional de un vistazo.
-   **🔒 Acceso Seguro**: Autenticación de usuarios para mantener privados los datos de tus mascotas.

## Stack Tecnológico 🛠️

-   **Framework**: [React Router](https://reactrouter.com/) (v7)
-   **Estilos**: [TailwindCSS](https://tailwindcss.com/)
-   **Base de Datos**: PostgreSQL
-   **ORM**: [DrizzleORM](https://orm.drizzle.team/)
-   **Lenguaje**: TypeScript
-   **Runtime**: [Bun](https://bun.sh/)

## Comenzando 🚀

Este proyecto utiliza la API de USDA para realizar la búsqueda de alimentos y obtener sus valores nutricionales.
Puedes obtener más información y tu clave de API en: https://fdc.nal.usda.gov/

### Instalación

Instala las dependencias del proyecto:

```bash
bun install
```

### Development

Copia `.env.example` a `.env` y propicia `DATABASE_URL`. `NODE_ENV`, `JWT_SECRET`, `SESSION_SECRET`, `USDA_API_KEY`

Si ya tienes una base de datos creada en PostgreSQL con tablas existentes, ejecuta la introspección para generar el esquema:

```bash
bunx drizzle-kit introspect
```
Si estás comenzando desde cero o quieres aplicar cambios en el esquema, genera y ejecuta las migraciones:
```bash
bunx drizzle-kit generate
bunx drizzle-kit migrate
```

Inicia el servidor de desarrollo:

```bash
bun run dev
```

La aplicacion estará disponible en `http://localhost:3000`.
