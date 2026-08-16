# ClearCut AI — AI Background Remover & Image Enhancement Studio

A professional-grade, browser-based image processing tool with AI-powered background removal, one-click enhancement, and advanced image adjustments. Built with a premium dark UI inspired by modern SaaS design patterns.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?logo=tailwindcss)
![FastAPI](https://img.shields.io/badge/FastAPI-0.115-009688?logo=fastapi)
![Python](https://img.shields.io/badge/Python-3.10+-3776ab?logo=python)

## Features

- **AI Background Removal** — Intelligent subject detection with clean, precise edge handling
- **One-Click Enhancement** — Auto-adjusts contrast, sharpness, color balance, and exposure
- **Advanced Adjustments** — Fine-grained control over brightness, contrast, saturation, hue, blur, grayscale, sepia, and invert
- **Transform Tools** — Zoom, flip (horizontal/vertical), and rotate images
- **Drag & Drop Upload** — Supports JPG, PNG, WebP formats
- **Real-Time Preview** — All adjustments render instantly on canvas
- **HD Download** — Export processed images at full resolution with no watermarks
- **Premium Dark UI** — Glass-morphism design with smooth animations and gradient accents
- **Animated Loading Screen** — Branded splash screen with gradient progress bar
- **Fully Responsive** — Works on desktop, tablet, and mobile

## Tech Stack

### Frontend
- **Next.js 16** (App Router) — React framework with server components
- **TypeScript** — Type-safe codebase
- **Tailwind CSS 4** — Utility-first styling with custom design tokens
- **Lucide React** — Beautiful consistent icons
- **Canvas API** — Client-side image processing

### Backend (Optional)
- **FastAPI** — High-performance Python API
- **rembg** — AI background removal using U2-Net ONNX model
- **Pillow** — Professional image enhancement pipeline
- **ONNX Runtime** — Optimized model inference

## Getting Started

### Frontend

```bash
cd ai-vision-studio
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the landing page.
Navigate to [http://localhost:3000/studio](http://localhost:3000/studio) to use the image studio.

### Backend (Optional — for advanced AI processing)

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

API docs available at [http://localhost:8000/docs](http://localhost:8000/docs).

## Project Structure

```
ai-vision-studio/
├── src/
│   └── app/
│       ├── globals.css          # Design tokens, animations, glass-morphism styles
│       ├── layout.tsx           # Root layout with metadata
│       ├── page.tsx             # Landing page (loading screen, hero, features, CTA)
│       └── studio/
│           └── page.tsx         # Image processing studio
├── backend/
│   ├── main.py                  # FastAPI server with CORS
│   ├── requirements.txt
│   └── services/
│       ├── background_remover.py  # rembg AI background removal
│       └── image_enhancer.py      # Pillow enhancement pipeline
├── public/
├── package.json
└── README.md
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Health check |
| POST | `/api/remove-background` | Remove image background (multipart file upload) |
| POST | `/api/enhance` | Enhance image quality (multipart file upload) |

## Design System

The UI follows a premium dark theme with glass-morphism patterns:

- **Background**: `#020202` / `#09080b`
- **Primary**: `#f63d70` (Pink)
- **Secondary**: `#f86f3c` (Orange)
- **Accent**: `#00949b` (Teal)
- **Gradient**: Pink to Orange to Teal
- **Fonts**: Outfit (body) + Playfair Display (headings)
- **Cards**: Glass-morphism with backdrop-blur, subtle borders
- **Buttons**: Gradient fills with hover lift animations
- **Navbar**: Floating pill-shaped with glass effect

## License

MIT
