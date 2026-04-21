import { type Request, type Response } from "express";
import * as service from "../services/actividades.service.js";

export const getAll = async (_: Request, res: Response) => {
  try {
    const data = await service.getAll();
    res.json(data);
  } catch {
    res.status(500).json({ error: "Error al obtener actividades" });
  }
};

export const create = async (req: Request, res: Response) => {
  try {
    const nueva = await service.create(req.body);
    res.status(201).json(nueva);
  } catch (error) {
    console.error("Error en POST:", error);
    res.status(500).json({ error: "Error al crear", details: String(error) });
  }
};

export const update = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const updated = await service.update(id, req.body);
    res.json(updated);
  } catch {
    res.status(500).json({ error: "Error al actualizar" });
  }
};

export const remove = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    await service.remove(id);
    res.json({ message: "Eliminado" });
  } catch {
    res.status(500).json({ error: "Error al eliminar" });
  }
};

export const getStats = async (_: Request, res: Response) => {
  try {
    const stats = await service.getStats();
    res.json(stats);
  } catch (error) {
    console.error("Error en GET stats:", error);
    res.status(500).json({ error: "Error al obtener estadísticas", details: String(error) });
  }
};