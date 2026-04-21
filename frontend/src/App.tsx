import { useState } from "react";
import { useActividades } from "./hooks/useActividades";
import { ActivityForm } from "./componentes/ActivityForm";
import { ActivityList } from "./componentes/ActivityList";
import { KPI } from "./componentes/KPI";
import "./styles/global.css";

export default function App(){
  const {actividades, add, toggle, edit, deleteTask, connected, loading, error} = useActividades();
  const [filter, setFilter] = useState<"all" | "pending" | "completed">("all");

  const filteredActividades = actividades.filter(a => {
    if (filter === "pending") return !a.completada;
    if (filter === "completed") return a.completada;
    return true;
  });

  return (
    <div className="container">
      <h1>Productividad</h1>

      {/* Connection Status */}
      <div className={`connection-status ${connected ? "connected" : "disconnected"}`}>
        <span className="status-dot"></span>
        {connected ? "Conectado al backend" : "Desconectado del backend"}
      </div>

      {error && <div className="error-message">{error}</div>}

      {loading && <p>Cargando...</p>}

      {!loading && (
        <>
          <KPI actividades={filteredActividades}/>
          <ActivityForm onAdd={add}/>

          {/* Filter Buttons */}
          <div className="filter-buttons">
            <button 
              className={filter === "all" ? "active" : ""} 
              onClick={() => setFilter("all")}
            >
              Todas ({actividades.length})
            </button>
            <button 
              className={filter === "pending" ? "active" : ""} 
              onClick={() => setFilter("pending")}
            >
              Pendientes ({actividades.filter(a => !a.completada).length})
            </button>
            <button 
              className={filter === "completed" ? "active" : ""} 
              onClick={() => setFilter("completed")}
            >
              Completadas ({actividades.filter(a => a.completada).length})
            </button>
          </div>

          <ActivityList 
            actividades={filteredActividades} 
            onToggle={toggle}
            onEdit={edit}
            onDelete={deleteTask}
          />
        </>
      )}
    </div>
  );
}