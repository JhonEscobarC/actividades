export interface Actividad {
  id: number;
  descripcion: string;
  tiempo_minutos: number;
  fecha: string;
  completada: boolean;
}

export type NuevaActividad = Omit<Actividad, "id" | "completada">;