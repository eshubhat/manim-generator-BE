import { Queue } from "bullmq";
import { redis } from "./redis";

export const videoQueue = new Queue("manim-video", {
  connection: redis,
});
