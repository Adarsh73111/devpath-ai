import { Router } from "express";
import { learnTopic, getQuiz, getSuggestions, getUserProgress } from "../controllers/learn";
import { authenticateToken } from "../middleware/auth";

const router = Router();

router.use(authenticateToken);
router.post("/topic", learnTopic);
router.post("/quiz", getQuiz);
router.post("/suggest", getSuggestions);
router.get("/progress", getUserProgress);

export default router;
