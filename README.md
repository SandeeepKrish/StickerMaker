# StickerMaker

StickerMaker is an interactive web application that allows users to **upload images or stickers** and **convert them into animated or Studio Ghibli-style stickers** using AI. The project combines a **React frontend** with a **Node.js backend** and leverages **Hugging Face AI models** for sticker generation.

---

## Features

- **Upload and convert images** into Ghibli-style or AI-enhanced stickers.
- **Interactive frontend** built with React.js and Tailwind CSS for a modern, responsive UI.
- **AI-powered backend** using Node.js that communicates with Hugging Face APIs.
- Supports multiple AI models for creative sticker generation.
- Users can **save and view generated stickers**.

---

## Tech Stack

### Frontend
- **React.js** – Component-based UI framework
- **Tailwind CSS** – Utility-first CSS for fast and responsive styling
- Additional libraries for interactivity and animations

### Backend
- **Node.js** – Server-side runtime
- **Express.js** – Backend framework for APIs
- **Hugging Face API** – Generates AI-powered stickers
- **Database** – (My SQL) for storing sticker metadata

---

## Hugging Face & AI Models

This project uses **Hugging Face** to access pre-trained AI models. Hugging Face provides a wide range of machine learning models for text-to-image generation, image transformation, and more.

- **Model used:** `stabilityai/stable-diffusion-2`
  - This is a **text-to-image generation model** capable of creating high-quality, detailed images from textual prompts.
  - In this project, it is used to convert uploaded images into **Ghibli-style stickers**.

- Users can see their uploaded photos transformed into unique AI-generated stickers, leveraging the power of modern AI.

---
