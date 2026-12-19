# E-Kizere MySQL development setup

The project is moving from the planned Supabase backend to a self-managed MySQL backend.

## Start MySQL and phpMyAdmin in GitHub Codespaces

1. Copy `.env.example` to `.env.local` and set strong local-only database passwords.
2. Run `docker compose up -d` in the Codespaces terminal.
3. Open the Ports tab and open port 8080 to use phpMyAdmin.
4. Sign in to phpMyAdmin with server `mysql`, username `ekizere_user`, and the value of `MYSQL_PASSWORD`.
5. Keep port 3306 private. Never expose the database publicly.

## Configure Prisma

Set `DATABASE_URL` in `.env.local`, then run:

```bash
npm install
npx prisma generate
npx prisma migrate dev --name init_mysql
```

The initial Prisma schema defines the users table only. Additional E-Kizere modules will be added in reviewed migrations.

## Important

A database running inside a Codespace is for development only. Codespaces can stop or be deleted, and its local Docker volume is not a production backup. Before public launch, move MySQL to a managed or persistent server and configure automated backups, TLS, access restrictions, and monitoring.

The former PostgreSQL/Supabase SQL migration is historical and must not be run against MySQL.
