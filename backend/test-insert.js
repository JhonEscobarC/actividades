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
    console.log('Testing INSERT...');
    console.log('═══════════════════════════════════════════\n');
    
    const data = {
      descripcion: 'Tarea de prueba desde test',
      tiempo_minutos: 30,
      fecha: '2024-04-21'
    };
    
    console.log('Inserting:', data);
    
    const result = await pool.query(
      `INSERT INTO actividades (descripcion, tiempo_minutos, fecha)
       VALUES ($1,$2,$3) RETURNING *`,
      [data.descripcion, data.tiempo_minutos, data.fecha]
    );
    
    console.log('\n✅ Insert successful!');
    console.log('Returned row:', result.rows[0]);
    
    await pool.end();
  } catch (error) {
    console.error('❌ Error:', error.message);
    console.error('Full error:', error);
    process.exit(1);
  }
}

test();
