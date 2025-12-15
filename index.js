import { financialRecommendation } from "./response.js";
import express from "express";
import { config } from "dotenv";
config();

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.post("/generate-response", async (req, res) => {
  try {
    const { userData, userId } = req.body;

    const response = await financialRecommendation(userData, userId);

    return res.status(200).json({ data: response });
  } catch (error) {
    console.log(error);
    if (error.message) {
      return res.status(500).json({ error: error.message });
    }

    return res.status(500).json({ error: "something went wrong" });
  }
});

app.get("/ping", (req, res) => {
  return res.status(200).json({ message: "pong" });
});

app.listen(port, () => console.log(`listening on port ${port}`));
