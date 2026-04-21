import pg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const { Pool } = pg;

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: Number(process.env.DB_PORT),
});

async function test() {
  try {
    console.log('═══════════════════════════════════════════');
    console.log('Testing Database Connection...');
    console.log('═══════════════════════════════════════════\n');
    
    console.log('Connection details:');
    console.log(`  User: ${process.env.DB_USER}`);
    console.log(`  Host: ${process.env.DB_HOST}`);
    console.log(`  Database: ${process.env.DB_NAME}`);
    console.log(`  Port: ${process.env.DB_PORT}\n`);
    
    const result = await pool.query('SELECT NOW()');
    console.log('✅ Connected to PostgreSQL successfully!');
    console.log(`  Current time: ${result.rows[0].now}\n`);
    
    // Check if table exists
    const tableCheck = await pool.query(`
      SELECT EXISTS (
        SELECT FROM information_schema.tables 
        WHERE table_schema = 'public' 
        AND table_name = 'actividades'
      );
    `);
    
    if (tableCheck.rows[0].exists) {
      console.log('✅ Table "actividades" exists\n');
      
      // Get table structure
      const structure = await pool.query(`
        SELECT column_name, data_type 
        FROM information_schema.columns 
        WHERE table_name = 'actividades'
      `);
      
      console.log('Table structure:');
      structure.rows.forEach(row => {
        console.log(`  - ${row.column_name}: ${row.data_type}`);
      });
      console.log('');
    } else {
      console.log('❌ Table "actividades" does NOT exist');
      console.log('You need to create the table with this SQL:\n');
      console.log(`CREATE TABLE actividades (
  id SERIAL PRIMARY KEY,
  descripcion VARCHAR(255) NOT NULL,
  tiempo_minutos INT NOT NULL,
  fecha DATE NOT NULL,
  completada BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT NOW()
);\n`);
    }
    
    await pool.end();
  } catch (error) {
    console.error('❌ Error:', error.message);
    console.error('\nMake sure PostgreSQL is running and the credentials are correct.');
    process.exit(1);
  }
}

test();
