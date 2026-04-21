import pg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const { Pool } = pg;

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: 'postgres', // Connect to postgres DB to recreate activitiesDB
  password: process.env.DB_PASSWORD,
  port: Number(process.env.DB_PORT),
});

async function setup() {
  try {
    console.log('═══════════════════════════════════════════');
    console.log('Setting up Database...');
    console.log('═══════════════════════════════════════════\n');
    
    // Terminate existing connections
    await pool.query(`
      SELECT pg_terminate_backend(pg_stat_activity.pid)
      FROM pg_stat_activity
      WHERE pg_stat_activity.datname = 'activitiesDB'
      AND pid <> pg_backend_pid();
    `);
    console.log('✓ Terminated existing connections');
    
    // Drop and recreate database
    console.log('📋 Recreating database and table...\n');
    
    await pool.query('DROP DATABASE IF EXISTS "activitiesDB";');
    console.log('✓ Dropped old database');
    
    await pool.query('CREATE DATABASE "activitiesDB";');
    console.log('✓ Created new database');
    
    await pool.end();
    
    // Connect to new database
    const pool2 = new Pool({
      user: process.env.DB_USER,
      host: process.env.DB_HOST,
      database: process.env.DB_NAME,
      password: process.env.DB_PASSWORD,
      port: Number(process.env.DB_PORT),
    });
    
    // Create table
    await pool2.query(`
      CREATE TABLE actividades (
        id SERIAL PRIMARY KEY,
        descripcion TEXT NOT NULL,
        tiempo_minutos INT NOT NULL,
        fecha DATE NOT NULL,
        completada BOOLEAN DEFAULT false,
        created_at TIMESTAMP DEFAULT NOW()
      );
    `);
    console.log('✓ Created actividades table');
    
    // Test insert
    const result = await pool2.query(
      `INSERT INTO actividades (descripcion, tiempo_minutos, fecha)
       VALUES ($1,$2,$3) RETURNING *`,
      ['Tarea de prueba', 30, '2024-04-21']
    );
    console.log('✓ Test insert successful\n');
    
    console.log('═══════════════════════════════════════════');
    console.log('✅ Database setup complete!');
    console.log('═══════════════════════════════════════════\n');
    
    await pool2.end();
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

setup();
