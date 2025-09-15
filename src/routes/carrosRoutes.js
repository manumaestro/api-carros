import { Router } from "express";
import { getAllCarros, getCarrosById, createCarro, update, remove, getCarroComMaisVitorias } from "../controllers/carrosController.js";

const router = Router();

router.get("/:", getAllCarros);
router.get("/:id", getCarrosById);
router.post("/:id", createCarro);
router.delete("/:id", remove);
router.get("/", getCarroComMaisVitorias);

export default router;

