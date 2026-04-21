import type { Actividad, NuevaActividad } from "../types/actividad";

const API = "/api/actividades";

export const getAll = async (): Promise<Actividad[]> => {
  const res = await fetch(API, {
    method: "GET",
    headers: {"Content-Type":"application/json"},
  });
  if (!res.ok) {
    throw new Error(`Error ${res.status}: ${res.statusText}`);
  }
  return res.json();
};

export const create = async (data: NuevaActividad) => {
  const res = await fetch(API, {
    method: "POST",
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify(data)
  });
  if (!res.ok) {
    throw new Error(`Error ${res.status}: ${res.statusText}`);
  }
  return res.json();
};

export const update = async (id:number, data: Partial<Actividad>) => {
  console.log(`[API] Actualizando tarea ${id} con:`, data);
  const res = await fetch(`${API}/${id}`, {
    method:"PUT",
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify(data)
  });
  console.log(`[API] Response status: ${res.status}`);
  if (!res.ok) {
    throw new Error(`Error ${res.status}: ${res.statusText}`);
  }
  const result = await res.json();
  console.log(`[API] Respuesta actualización:`, result);
  return result;
};

export const delete_task = async (id:number) => {
  const res = await fetch(`${API}/${id}`, {
    method:"DELETE",
    headers: {"Content-Type":"application/json"},
  });
  if (!res.ok) {
    throw new Error(`Error ${res.status}: ${res.statusText}`);
  }
  return res.json();
};

export const testConnection = async (): Promise<{connected: boolean; error?: string}> => {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);
    
    const res = await fetch(API, {
      method: "GET",
      headers: {"Content-Type":"application/json"},
      signal: controller.signal
    });
    
    clearTimeout(timeoutId);
    
    if (!res.ok) {
      return { connected: false, error: `Error ${res.status}` };
    }
    return { connected: true };
  } catch (error) {
    const errorMsg = error instanceof Error ? error.message : String(error);
    return { connected: false, error: errorMsg };
  }
};