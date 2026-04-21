import type { Actividad } from "../types/actividad";

export const KPI = ({actividades}:{actividades:Actividad[]}) => {
  const total = actividades.reduce((acc,a)=>acc+a.tiempo_minutos,0);
  const completed = actividades.filter(a => a.completada).length;
  const percentage = actividades.length > 0 ? Math.round((completed / actividades.length) * 100) : 0;

  return (
    <div className="kpi">
      <h2>📊 Resumen de Productividad</h2>
      <div style={{display: 'flex', justifyContent: 'space-around', marginTop: '15px', flexWrap: 'wrap'}}>
        <div>
          <p style={{color: '#cbd5e1', margin: '5px 0', fontSize: '0.9rem'}}>Tiempo Total</p>
          <p style={{fontSize: '1.8rem', fontWeight: 'bold', color: '#e0f2fe'}}>⏱️ {total} min</p>
        </div>
        <div>
          <p style={{color: '#cbd5e1', margin: '5px 0', fontSize: '0.9rem'}}>Completadas</p>
          <p style={{fontSize: '1.8rem', fontWeight: 'bold', color: '#86efac'}}>{completed}/{actividades.length}</p>
        </div>
        <div>
          <p style={{color: '#cbd5e1', margin: '5px 0', fontSize: '0.9rem'}}>Progreso</p>
          <p style={{fontSize: '1.8rem', fontWeight: 'bold', color: '#fbbf24'}}>{percentage}%</p>
        </div>
      </div>
    </div>
  );
};