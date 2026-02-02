import express from "express";
import { getEvents, getIdEvents, addEvents, updateEvents } from "../controllers/eventsController.js";

const router = express.Router();

router.get("/", getEvents);
router.get("/:id", getIdEvents);
router.post("/add", addEvents);
router.patch("/update", updateEvents);

export default router;
