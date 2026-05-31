import express from "express";
import {
  getAllArticals,
  getArticalById,
  createNewArtical,
  updateArtical,
  deleteArtical
} from "../controllers/articalController.js";

const router = express.Router();

router.get("/", getAllArticals);
router.get("/:id", getArticalById);
router.post("/", createNewArtical);
router.put("/:id", updateArtical);
router.delete("/:id", deleteArtical);

export default router;