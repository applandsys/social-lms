const { Client } = require('pg');
require('dotenv').config();
const fs = require('fs');

const client = new Client({ connectionString: process.env.DATABASE_URL });
async function run() {
  try {
    await client.connect();
    const sql = fs.readFileSync('drizzle/0003_famous_imperial_guard.sql', 'utf8');
    await client.query(sql);
    console.log('Migration completed successfully');
  } catch (error) {
    console.error('Migration failed:', error);
  } finally {
    await client.end();
  }
}
run();
