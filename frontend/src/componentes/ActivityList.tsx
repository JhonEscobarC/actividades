import type { Actividad } from "../types/actividad";
import { ActivityCard } from "./ActivityCard";

export const ActivityList = ({
  actividades,
  onToggle,
  onEdit,
  onDelete
}:{
  actividades:Actividad[];
  onToggle:(a:Actividad)=>void;
  onEdit?: (id:number, data:Partial<Actividad>) => Promise<Actividad | undefined>;
  onDelete?: (id:number) => void;
}) => (
  <div className="activity-list">
    {actividades.length === 0 ? (
      <p className="no-activities">No hay actividades para mostrar</p>
    ) : (
      actividades.map(a=>(
        <ActivityCard 
          key={a.id} 
          actividad={a} 
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))
    )}
  </div>
);