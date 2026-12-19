# E-Kizere MySQL development setup

The project is moving from the planned Supabase backend to a self-managed MySQL backend.

## Start MySQL and phpMyAdmin in GitHub Codespaces

1. In the Codespaces terminal, copy the example environment file:
   `cp .env.example .env`
2. Open `.env` in the editor and replace both placeholder passwords with strong, unique passwords. Do not commit or share this file; it is ignored by Git.
3. Run `npm install`.
4. Start the database services with `docker compose up -d`.
5. Check their status with `docker compose ps`. Wait until MySQL reports healthy.
6. Open the Ports tab and open port 8080 to use phpMyAdmin.
7. Sign in to phpMyAdmin with server `mysql`, username `ekizere_user`, and the value of `MYSQL_PASSWORD`.
8. Keep port 3306 private. Never expose the database publicly.

## Configure Prisma

The `.env` file is also read by Prisma. After MySQL is healthy, run:

```bash
npx prisma generate
npx prisma migrate dev --name init_mysql
```

The initial Prisma schema defines the users table only. Additional E-Kizere modules will be added in reviewed migrations.

## Important

A database running inside a Codespace is for development only. Codespaces can stop or be deleted, and its local Docker volume is not a production backup. Before public launch, move MySQL to a managed or persistent server and configure automated backups, TLS, access restrictions, and monitoring.

The former PostgreSQL/Supabase SQL migration is historical and must not be run against MySQL.
