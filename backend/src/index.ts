import express from "express";
import routes from "./routes/actividades.routes.js";

const app = express();

app.use(express.json());

// Ruta principal
app.get("/", (req, res) => {
  res.json({ 
    message: "Backend de Actividades",
    version: "1.0.0",
    endpoints: {
      "GET /": "Información del API",
      "GET /api/actividades": "Obtener todas las actividades",
      "GET /api/actividades/stats": "Obtener estadísticas de productividad",
      "POST /api/actividades": "Crear nueva actividad",
      "PUT /api/actividades/:id": "Actualizar actividad",
      "DELETE /api/actividades/:id": "Eliminar actividad"
    }
  });
});

app.use("/api/actividades", routes);

// Manejo de rutas no encontradas
app.use((req, res) => {
  res.status(404).json({ error: "Ruta no encontrada" });
});

app.listen(3000, () => {
  console.log("Backend en http://localhost:3000");
});