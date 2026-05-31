import express from "express";

import {
    getAllCategories,   
    getCategoriesById,
    createNewCategories,
    updateCategories,
    deleteCategories
} from "../controllers/categoryController.js";

const router = express.Router();

router.get("/", getAllCategories);
router.get("/:id", getCategoriesById);
router.post("/", createNewCategories);
router.put("/:id", updateCategories);
router.delete("/:id", deleteCategories);

export default router;