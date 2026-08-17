import { Router} from "express";
import { añadirClasificacion, obtenerClasificaciones } from "../controllers/clasificacion.controller.js";

const router = Router()

router.post("/", añadirClasificacion)
router.get("/", obtenerClasificaciones)

export default router;