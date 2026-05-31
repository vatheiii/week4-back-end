import express from "express";
import {
    getAllJournalists,
    getJournalistById,
    createNewJournalist,
    updateJournalist,
    deleteJournalist,
    getArticalsByJournalistId
}from "../controllers/journalistController.js";

const router = express.Router();

router.get("/", getAllJournalists);
router.get("/:id", getJournalistById);
router.post("/", createNewJournalist);
router.put("/:id", updateJournalist);
router.delete("/:id", deleteJournalist);
router.get("/:id/articals", getArticalsByJournalistId);

export default router;