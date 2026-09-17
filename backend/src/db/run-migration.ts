import { Client } from 'pg';
import * as dotenv from 'dotenv';
import * as fs from 'fs';
import * as path from 'path';

dotenv.config();

const client = new Client({
  connectionString: process.env.DATABASE_URL,
});

async function run() {
  await client.connect();
  const sql = fs.readFileSync(path.join(__dirname, '../../drizzle/0002_lovely_warbird.sql'), 'utf8');
  await client.query(sql);
  console.log('Migration completed');
  await client.end();
}

run().catch(console.error);
