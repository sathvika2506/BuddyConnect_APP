import pkg from 'pg';
const { Pool } = pkg;

const pool = new Pool({
  user: 'postgres',           // your PostgreSQL username
  host: 'localhost',
  database: 'Buddy_Connect', // your DB name
  password: 'Vistara@123',    // youVr PostgreSQL password
  port: 5432,
});

export default pool;
