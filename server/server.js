const express = require("express");
const { InferenceClient } = require("@huggingface/inference");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

const client = new InferenceClient(process.env.HF_TOKEN);

// Route to generate image
app.post("/generate", async (req, res) => {
  try {
    const { prompt } = req.body;

    const image = await client.textToImage({
      model: "black-forest-labs/FLUX.1-schnell",
      inputs: prompt,
    });

    const buffer = Buffer.from(await image.arrayBuffer());

    res.set("Content-Type", "image/png");
    res.send(buffer);

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Something went wrong" });
  }
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});