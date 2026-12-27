import pg from 'pg'; import fs from 'node:fs';
export const db = new pg.Pool({ connectionString: process.env.DATABASE_URL, ssl: process.env.DATABASE_SSL === 'true' });
export const init = () => db.query(fs.readFileSync(new URL('../database/schema.sql', import.meta.url), 'utf8'));
