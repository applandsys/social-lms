import { Pool } from 'pg';
import 'dotenv/config';

async function dropTable() {
  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
  });
  try {
    await pool.query('DROP TABLE IF EXISTS "friendship" CASCADE;');
    console.log('Successfully dropped friendship table');
  } catch (error) {
    console.error('Error dropping table:', error);
  } finally {
    await pool.end();
  }
}

dropTable();
