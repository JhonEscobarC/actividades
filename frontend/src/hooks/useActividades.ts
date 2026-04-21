import { useEffect, useState } from "react";
import * as api from "../api/actividades.api";
import type { Actividad, NuevaActividad } from "../types/actividad";

export const useActividades = () => {
  const [actividades, set] = useState<Actividad[]>([]);
  const [connected, setConnected] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const connectionResult = await api.testConnection();
      setConnected(connectionResult.connected);
      
      if (connectionResult.connected) {
        try {
          const data = await api.getAll();
          set(data);
        } catch (err) {
          const msg = err instanceof Error ? err.message : String(err);
          setError(`Error cargando tareas: ${msg}`);
          console.error("Error cargando tareas:", err);
        }
      } else {
        const errorMsg = connectionResult.error || "No se puede conectar al backend";
        setError(`Backend desconectado: ${errorMsg}`);
        console.error("Backend connection failed:", connectionResult.error);
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setError(msg);
      console.error("Conexión error:", err);
    } finally {
      setLoading(false);
    }
  };

  const add = async (a:NuevaActividad) => {
    try {
      const nueva = await api.create(a);
      set(prev => [nueva, ...prev]);
      setError(null);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setError(`Error agregando tarea: ${msg}`);
      console.error("Error agregando tarea:", err);
    }
  };

  const toggle = async (a:Actividad) => {
    try {
      const completada = !a.completada;
      console.log(`[Hook] Actualizando tarea ${a.id} - completada: ${a.completada} -> ${completada}`);
      
      const updated = await api.update(a.id, {
        descripcion: a.descripcion,
        tiempo_minutos: a.tiempo_minutos,
        fecha: a.fecha,
        completada: completada
      });
      
      console.log(`[Hook] Tarea actualizada exitosamente:`, updated);
      set(prev => prev.map(x => x.id===a.id ? updated : x));
      setError(null);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setError(`Error actualizando tarea: ${msg}`);
      console.error("Error actualizando tarea:", err);
    }
  };

  const edit = async (id:number, data: Partial<Actividad>) => {
    try {
      const updated = await api.update(id, data);
      set(prev => prev.map(x => x.id===id ? updated : x));
      setError(null);
      return updated;
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setError(`Error editando tarea: ${msg}`);
      console.error("Error editando tarea:", err);
    }
  };

  const deleteTask = async (id:number) => {
    try {
      await api.delete_task(id);
      set(prev => prev.filter(x => x.id!==id));
      setError(null);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setError(`Error eliminando tarea: ${msg}`);
      console.error("Error eliminando tarea:", err);
    }
  };

  useEffect(()=>{load()},[]);

  return { actividades, add, toggle, edit, deleteTask, connected, loading, error };
};