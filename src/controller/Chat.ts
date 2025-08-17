import { session } from "passport";
import { Chat } from "../db/Chat";
import { Session } from "../db/Session";
import { Request, Response } from "express";
import { extractUserIdFromToken } from "../utils/jwtDecode";

export const createChat = async (
  req: Request,
  res: Response
): Promise<Response> => {
  const userId = extractUserIdFromToken(req);
  if (!userId) return res.status(401).json({ error: "Unauthorized" });

  try {
    const existingSession = await Session.findOne({
      user_id: userId,
      title: "New Chat",
    });
    if (existingSession) {
      return res.status(201).json({
        message: "Chat created successfully",
        sessionId: existingSession._id,
      });
    }
    const newSession = await Session.create({
      user_id: userId,
      title: "New Chat",
    });

    return res.status(201).json({
      message: "Chat created successfully",
      sessionId: newSession._id,
    });
  } catch (error) {
    console.error("Error creating chat:", error);
    return res.status(500).json({ error: "Internal Server Error" });
  }
};

export const fetchChatHistoryOfUser = async (
  req: Request,
  res: Response
): Promise<Response> => {
  const userId = extractUserIdFromToken(req);
  if (!userId) return res.status(401).json({ error: "Unauthorized" });

  try {
    const sessions = await Session.find({ user_id: userId });
    return res.status(200).json(sessions);
  } catch (error) {
    console.error("Error fetching chats:", error);
    return res.status(500).json({ error: "Internal Server Error" });
  }
};

export const fetchChatBySession = async (
  req: Request,
  res: Response
): Promise<Response> => {
  const userId = extractUserIdFromToken(req);
  if (!userId) return res.status(401).json({ error: "Unauthorized" });
  const sessionId = req.params.session_id;

  try {
    const chats = await Chat.find({
      user_id: userId,
      session_id: sessionId,
    });
    return res.status(200).json({ chats });
  } catch (error) {
    console.error("Error fetching chats:", error);
    return res.status(500).json({ error: "Internal Server Error" });
  }
};
