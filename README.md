# AI Text-to-Image Generator

A simple web application that converts text prompts into AI-generated images using the Hugging Face Inference API.

This project demonstrates how to integrate a state-of-the-art text-to-image model into a full-stack application using Node.js and a basic frontend.

---

## Features

* 📝 Enter any text prompt
* 🤖 Generate images using AI
* ⚡ Fast and simple backend integration
* 🌐 Lightweight frontend interface
* 🔒 Secure API usage via backend

---

## Model Used

* **black-forest-labs/FLUX.1-schnell**

This model is used through the Hugging Face Inference API for generating images from text prompts.

---

## Tech Stack

* **Frontend:** HTML, JavaScript
* **Backend:** Node.js, Express
* **API:** Hugging Face Inference API

---

## Project Structure

```
ai-image-app/
│── server.js
│── .env
│── package.json
│── index.html
```

---

## Setup Instructions

### 1. Clone the repository

```
git clone https://github.com/your-username/ai-image-app.git
cd ai-image-app
```

---

### 2.Install dependencies

```
npm install
```

---

### 3. Add your Hugging Face API key

Create a `.env` file and add:

```
HF_TOKEN=your_api_token_here
```

You can get your API key from Hugging Face.

---

### 4. Run the backend server

```
node server.js
```

Server will run at:

```
http://localhost:5000
```

---

### 5. Open the frontend

Open `index.html` in your browser.

---

## Usage

1. Enter a text prompt (e.g. *"A futuristic city at sunset"*)
2. Click **Generate**
3. Wait a few seconds
4. View the generated image

---

## ⚠️ Limitations

* Free API usage may be rate-limited
* Image generation may take a few seconds
* Requires internet connection

---

## Future Improvements

* Add loading spinner
* Save generated images
* Add prompt history
* Improve UI with React
* Deploy application online

---

## Example Prompt

```
A cinematic shot of a futuristic smart city, ultra realistic, 4k
```

---

## License

This project is for educational purposes.

---

## Acknowledgements

* Hugging Face for providing the Inference API
* Open-source AI community

---
