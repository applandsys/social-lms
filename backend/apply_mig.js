const { Client } = require('pg');
const fs = require('fs');
require('dotenv').config();

const client = new Client({
  connectionString: process.env.DATABASE_URL
});

client.connect()
  .then(() => {
    const sql = fs.readFileSync('drizzle/0006_low_komodo.sql', 'utf8');
    return client.query(sql);
  })
  .then(() => {
    return client.query('UPDATE "marketplacePost" SET status = $1', ['pending']);
  })
  .then(() => {
    console.log('Migration applied and posts updated to pending');
    client.end();
  })
  .catch(e => {
    console.error(e);
    client.end();
  });
