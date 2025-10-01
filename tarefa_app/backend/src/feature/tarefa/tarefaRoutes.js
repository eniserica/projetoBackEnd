import {Router } from "express"
import {
    criarTarefa
} from "./tarefaController.js"

const router = Router()

router.post("/", criarTarefa)

export default router; 