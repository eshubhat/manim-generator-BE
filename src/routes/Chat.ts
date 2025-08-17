import express from "express";
import {
  createChat,
  fetchChatHistoryOfUser,
  fetchChatBySession,
} from "../controller/Chat";

const router = express.Router();

router.post("/new", createChat);
router.get("/history", fetchChatHistoryOfUser);
router.get("/:session_id", fetchChatBySession);

export default router;
