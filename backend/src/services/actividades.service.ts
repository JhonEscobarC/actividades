import { pool } from "../db.js";
import type { Actividad } from "../types/actividad.js";

export const getAll = async (): Promise<Actividad[]> => {
  const res = await pool.query("SELECT * FROM actividades ORDER BY id DESC");
  return res.rows;
};

export const create = async (data: Omit<Actividad, "id" | "completada">) => {
  const { descripcion, tiempo_minutos, fecha } = data;

  const res = await pool.query(
    `INSERT INTO actividades (descripcion, tiempo_minutos, fecha)
     VALUES ($1,$2,$3) RETURNING *`,
    [descripcion, tiempo_minutos, fecha]
  );

  return res.rows[0];
};

export const update = async (id: number, data: Partial<Actividad>) => {
  const { descripcion, tiempo_minutos, fecha, completada } = data;

  // Construir la consulta dinámicamente solo con campos proporcionados
  const updates: string[] = [];
  const values: any[] = [];
  let paramIndex = 1;

  if (descripcion !== undefined) {
    updates.push(`descripcion=$${paramIndex}`);
    values.push(descripcion);
    paramIndex++;
  }
  if (tiempo_minutos !== undefined) {
    updates.push(`tiempo_minutos=$${paramIndex}`);
    values.push(tiempo_minutos);
    paramIndex++;
  }
  if (fecha !== undefined) {
    updates.push(`fecha=$${paramIndex}`);
    values.push(fecha);
    paramIndex++;
  }
  if (completada !== undefined) {
    updates.push(`completada=$${paramIndex}`);
    values.push(completada);
    paramIndex++;
  }

  if (updates.length === 0) {
    throw new Error("No fields to update");
  }

  values.push(id); // El ID siempre va al final

  const query = `
    UPDATE actividades
    SET ${updates.join(', ')}
    WHERE id=$${paramIndex}
    RETURNING *
  `;

  const res = await pool.query(query, values);
  return res.rows[0];
};

export const remove = async (id: number) => {
  await pool.query("DELETE FROM actividades WHERE id=$1", [id]);
};

export const getStats = async () => {
  const res = await pool.query(`
    SELECT
      COUNT(*) as total_actividades,
      SUM(tiempo_minutos) as tiempo_total_minutos,
      COUNT(CASE WHEN completada = true THEN 1 END) as actividades_completadas,
      COUNT(CASE WHEN completada = false THEN 1 END) as actividades_pendientes
    FROM actividades
  `);

  const stats = res.rows[0];
  return {
    total_actividades: parseInt(stats.total_actividades),
    tiempo_total_minutos: parseInt(stats.tiempo_total_minutos || 0),
    actividades_completadas: parseInt(stats.actividades_completadas),
    actividades_pendientes: parseInt(stats.actividades_pendientes),
    porcentaje_completado: stats.total_actividades > 0
      ? Math.round((stats.actividades_completadas / stats.total_actividades) * 100)
      : 0
  };
};