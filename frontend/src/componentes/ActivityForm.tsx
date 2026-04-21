import { useState } from "react";
import type { NuevaActividad } from "../types/actividad";

export const ActivityForm = ({onAdd}:{onAdd:(a:NuevaActividad)=>void}) => {
  const [form,setForm] = useState<NuevaActividad>({
    descripcion:"",
    tiempo_minutos:0,
    fecha: new Date().toISOString().split('T')[0]
  });

  const submit=(e:React.FormEvent)=>{
    e.preventDefault();
    if (form.descripcion.trim() && form.fecha) {
      onAdd(form);
      setForm({
        descripcion:"",
        tiempo_minutos:0,
        fecha: new Date().toISOString().split('T')[0]
      });
    }
  };

  return (
    <form onSubmit={submit}>
      <input 
        type="text"
        placeholder="Descripción de la actividad"
        value={form.descripcion}
        onChange={e=>setForm({...form,descripcion:e.target.value})}
        required
      />

      <input 
        type="number"
        placeholder="Tiempo (minutos)"
        value={form.tiempo_minutos}
        onChange={e=>setForm({...form,tiempo_minutos:Number(e.target.value)})}
        min="0"
      />

      <input 
        type="date"
        value={form.fecha}
        onChange={e=>setForm({...form,fecha:e.target.value})}
        required
      />

      <button type="submit">➕ Agregar Actividad</button>
    </form>
  );
};