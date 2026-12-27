import express from "express";
import * as Controller from "../controllers/productController.js";
import { validateId } from "../middleware/validateId.js";

const router = express.Router();

router.get("/", Controller.list);
router.get("/:id", validateId, Controller.getOne);
router.post("/", Controller.create);
router.put("/:id", validateId, Controller.update);
router.delete("/:id", validateId, Controller.remove);

export default router;