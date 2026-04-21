import { useState } from "react";
import type { Actividad } from "../types/actividad";

export const ActivityCard = ({
  actividad,
  onToggle,
  onEdit,
  onDelete
}:{
  actividad: Actividad;
  onToggle:(a:Actividad)=>void;
  onEdit?: (id:number, data:Partial<Actividad>) => Promise<Actividad | undefined>;
  onDelete?: (id:number) => void;
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    descripcion: actividad.descripcion,
    tiempo_minutos: actividad.tiempo_minutos,
    fecha: actividad.fecha
  });

  const handleSave = async () => {
    if (onEdit) {
      await onEdit(actividad.id, editData);
      setIsEditing(false);
    }
  };

  if (isEditing) {
    return (
      <div className="card editing">
        <input
          type="text"
          value={editData.descripcion}
          onChange={(e) => setEditData({...editData, descripcion: e.target.value})}
          placeholder="Descripción"
        />
        <input
          type="number"
          value={editData.tiempo_minutos}
          onChange={(e) => setEditData({...editData, tiempo_minutos: Number(e.target.value)})}
          placeholder="Tiempo (minutos)"
        />
        <input
          type="date"
          value={editData.fecha}
          onChange={(e) => setEditData({...editData, fecha: e.target.value})}
        />
        <div className="button-group">
          <button className="btn-save" onClick={handleSave}>Guardar</button>
          <button className="btn-cancel" onClick={() => setIsEditing(false)}>Cancelar</button>
        </div>
      </div>
    );
  }

  return (
    <div className={`card ${actividad.completada ? "completed":""}`}>
      <div className="card-content">
        <h3>{actividad.descripcion}</h3>
        <div className="card-info">
          <span className="time">⏱️ {actividad.tiempo_minutos} min</span>
          <span className="date">📅 {new Date(actividad.fecha).toLocaleDateString()}</span>
        </div>
      </div>

      <div className="card-actions">
        <button 
          className="btn-toggle" 
          onClick={() => {
            console.log("[Card] Click en toggle para tarea:", actividad.id);
            onToggle(actividad);
          }}
        >
          {actividad.completada ? "↩️ Deshacer" : "✓ Completar"}
        </button>
        {onEdit && (
          <button className="btn-edit" onClick={() => setIsEditing(true)}>
            ✏️ Editar
          </button>
        )}
        {onDelete && (
          <button className="btn-delete" onClick={() => onDelete(actividad.id)}>
            🗑️ Eliminar
          </button>
        )}
      </div>
    </div>
  );
};