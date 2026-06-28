# AI Image Generation App

This repository contains a full-stack AI image generation application built with React/Vite on the client and Express/MongoDB on the server. It uses the OpenAI images API to generate images from prompts and Cloudinary to store submitted images.

## Project structure

- `client/` - React frontend built with Vite
- `server/` - Express backend with MongoDB and Cloudinary integration

## Setup

1. Install dependencies
   - `cd client && npm install`
   - `cd ../server && npm install`

2. Copy environment variables
   - `cd server`
   - `cp .env.example .env`
   - Edit `server/.env` with your keys and connection strings

## Environment variables

Add the following to `server/.env`:

```env
OPENAI_API_KEY=your_openai_api_key_here
MONGODB_URL=your_mongodb_connection_string_here
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name_here
CLOUDINARY_API_KEY=your_cloudinary_api_key_here
CLOUDINARY_API_SECRET=your_cloudinary_api_secret_here
```

> Do not commit `server/.env` to Git. It should remain private.

## Run locally

Start the backend:

```bash
cd server
npm start
```

Start the frontend:

```bash
cd client
npm run dev
```

Then open the local Vite URL shown in your terminal.

