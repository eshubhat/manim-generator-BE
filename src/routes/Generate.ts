import express from "express";
import {createNewChatResponse, generateChatFollowUp } from "../controller/Generate";

const router = express.Router();

router.post("/new", createNewChatResponse);
router.post("/followup", generateChatFollowUp)

export default router;
