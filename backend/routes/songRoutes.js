import express from "express";
import { upload, uploadSong, getAllSongs } from "../controllers/songController.js";

const router = express.Router();

router.post("/upload", upload.single("song"), uploadSong);
router.get("/all", getAllSongs);

export default router;
