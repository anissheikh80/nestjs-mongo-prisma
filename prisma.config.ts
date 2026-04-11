import 'dotenv/config';
import { defineConfig, env } from 'prisma/config';

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: {
    // Docs: `ts-node prisma/seed.ts`. `--project prisma/tsconfig.seed.json` adds ESM + `.ts` import support for the generated `prisma-client` output.
    seed: 'ts-node prisma/seed.ts',
  },
  datasource: {
    url: env('DATABASE_URL'),
  },
});
