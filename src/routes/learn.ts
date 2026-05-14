import { Router } from "express";
import { learnTopic, getQuiz, getSuggestions } from "../controllers/learn";

const router = Router();

router.post("/topic", learnTopic);
router.post("/quiz", getQuiz);
router.post("/suggest", getSuggestions);

export default router;
