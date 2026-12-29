# login-lab

Proyecto educativo para aprender autenticación web con Next.js y TypeScript.

## Funcionalidades

- Inicio de sesión con correo y contraseña.
- Sesiones persistidas en PostgreSQL.
- Dashboard protegido en el servidor.
- Cierre de sesión.
- Cambio de contraseña con Argon2id.
- Invalidación de todas las sesiones al cambiar la contraseña.
- Sin registro público.

## Tecnologías

- Next.js y React.
- TypeScript.
- Better Auth.
- Argon2id.
- Drizzle ORM y Drizzle Kit.
- PostgreSQL en Docker Compose.
- Tailwind CSS.
- Zod.

## Requisitos

- Node.js 22.
- npm.
- Docker con Docker Compose.

## Configuración local

1. Instala las dependencias:

   ```bash
   npm install
   ```

2. Crea el archivo local de variables:

   ```bash
   cp .env.example .env
   ```

3. Edita `.env` y configura:

   - credenciales de PostgreSQL;
   - `DATABASE_URL`;
   - `BETTER_AUTH_URL`;
   - un `BETTER_AUTH_SECRET` aleatorio de al menos 32 caracteres.

4. Inicia PostgreSQL:

   ```bash
   docker compose up -d
   ```

5. Aplica las migraciones:

   ```bash
   npx drizzle-kit migrate
   ```

6. Crea la cuenta inicial usando las variables `LOGIN_LAB_INITIAL_*`:

   ```bash
   npm run auth:init
   ```

7. Inicia Next.js:

   ```bash
   npm run dev
   ```

Abre <http://localhost:3000/login>.

## Comandos útiles

```bash
npm run typecheck
npm run build
npx drizzle-kit generate --name=nombre-del-cambio
npx drizzle-kit migrate
```

Para restablecer la contraseña de la cuenta existente, configura temporalmente
`LOGIN_LAB_RESET_EMAIL` y `LOGIN_LAB_RESET_PASSWORD` en `.env` y ejecuta:

```bash
npm run auth:reset-password
```

Después elimina esas variables temporales de `.env`.

## Seguridad

- `.env` nunca debe subirse a Git.
- Las contraseñas se almacenan únicamente como hashes Argon2id.
- Better Auth tiene el registro público desactivado.
- Las operaciones protegidas comprueban la sesión en el servidor.

La versión actual de Drizzle Kit tiene una advertencia transitoria de `esbuild`
reportada por `npm audit`. La corrección automática requiere un cambio
incompatible, por lo que no se ejecuta `npm audit fix --force` sin revisar antes
la compatibilidad.
