import { Router } from "express";
import { crearPerfil, obtenerPerfiles } from "../controllers/perfil.controller.js";

const router = Router()

router.post("/", crearPerfil);
router.get("/", obtenerPerfiles);

export default router;