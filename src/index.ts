import express from "express";
import dotenv from "dotenv";
import Auth from "./routes/Auth";
import Chat from "./routes/Chat";
import { connectToDatabase } from "./db/connection";
import Generate from "./routes/Generate";
import cors from "cors";
const app = express();
const port = 3000;
dotenv.config();

app.use(express.json());
app.use(cors());

app.use("/api/auth", Auth);
app.use("/api/chat", Chat);
app.use("/api/generate", Generate);

app.get("/", (req, res) => {
  res.send("Hello World!");
});

connectToDatabase();

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
