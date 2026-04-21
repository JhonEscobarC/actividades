import { Router } from "express";
import * as ctrl from "../controllers/actividades.controller.js";

console.log("Routes loaded, ctrl.getStats:", typeof ctrl.getStats);

const router = Router();

router.get("/", ctrl.getAll);
router.get("/stats", ctrl.getStats);
router.post("/", ctrl.create);
router.put("/:id", ctrl.update);
router.delete("/:id", ctrl.remove);

export default router;