# Birthday 30

A little adventure for a very special 30th birthday.

Birthday 30 is a personalised, interactive birthday website designed to turn a day of celebrations into a chapter-by-chapter adventure. Each chapter reveals a new experience, with hidden clues, unlockable activities and a little surprise waiting at the end.

Built to make turning 30 a little more memorable.

## Features

- **PIN-protected access** — A private birthday experience with JWT-based authentication.
- **Interactive chapters** — Complete activities and enter unique codes to unlock the next chapter.
- **Hidden clues** — Discover hints about the next activity without revealing the entire itinerary.
- **Persistent progress** — Chapter completion is saved across sessions and devices.
- **Memory Lane** — Capture moments throughout the day with photos, timestamps and captions.
- **Memory management** — Create, edit and delete memories.
- **A final surprise** — An animated birthday letter revealed upon completing the adventure.
- **Responsive design** — A mobile-friendly interface with smooth animations and transitions.

## Tech Stack

| Category       | Technologies                 |
| -------------- | ---------------------------- |
| Frontend       | React, TypeScript, Vite      |
| UI             | Material UI (MUI), Emotion   |
| Animations     | Motion                       |
| Routing        | React Router                 |
| Backend        | Node.js, Express, TypeScript |
| Database       | Supabase (PostgreSQL)        |
| Image Storage  | Cloudinary                   |
| Authentication | JSON Web Token (JWT)         |

## Getting Started

### Prerequisites

- Node.js
- npm
- A Supabase project
- A Cloudinary account

### 1. Install Dependencies

Install the backend dependencies:

```bash
cd backend
npm ci
```

Install the frontend dependencies:

```bash
cd frontend
npm ci
```

### 2. Configure Environment Variables

Create a `.env` file in the `backend` directory:

```env
PORT=3000
PIN=your_login_pin
JWT_SECRET=your_jwt_secret

SUPABASE_URL=your_supabase_url
SUPABASE_SECRET_KEY=your_supabase_secret_key

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

Create a `.env` file in the `frontend` directory:

```env
VITE_API_URL=http://localhost:3000/api
VITE_CLOUDINARY_CLOUD_NAME=your_cloud_name
VITE_CLOUDINARY_UPLOAD_PRESET=your_upload_preset
```

Ensure the Cloudinary upload preset supports unsigned image uploads with appropriate upload restrictions.

Never commit environment files or expose backend credentials in the frontend.

### 3. Database Setup

The application uses two Supabase tables:

| Table              | Purpose                                           |
| ------------------ | ------------------------------------------------- |
| `chapter_progress` | Stores completed chapters                         |
| `memories`         | Stores memory timestamps, captions and image URLs |

The database must contain the required tables before running the application.

Chapter progress is shared and stored under the record ID `main`.

### 4. Run the Application

Start the backend:

```bash
cd backend
npm run dev
```

Start the frontend in a separate terminal:

```bash
cd frontend
npm run dev
```

The application will be available at:

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:3000`

## API Endpoints

### Authentication

| Method | Endpoint          | Description                |
| ------ | ----------------- | -------------------------- |
| POST   | `/api/auth/login` | Authenticate using a PIN   |
| GET    | `/api/auth/me`    | Verify the current session |

### Chapters

| Method | Endpoint                          | Description                              |
| ------ | --------------------------------- | ---------------------------------------- |
| GET    | `/api/chapters`                   | Retrieve chapters and completion status  |
| POST   | `/api/chapters/:chapterId/unlock` | Complete a chapter using its unique code |

### Memories

| Method | Endpoint                  | Description                               |
| ------ | ------------------------- | ----------------------------------------- |
| GET    | `/api/memories`           | Retrieve all memories                     |
| POST   | `/api/memories`           | Create a memory                           |
| PUT    | `/api/memories/:memoryId` | Update a memory                           |
| DELETE | `/api/memories/:memoryId` | Delete a memory and its associated images |

### Health Check

| Method | Endpoint      | Description                |
| ------ | ------------- | -------------------------- |
| GET    | `/api/health` | Check backend availability |

All chapter and memory endpoints require a valid JWT.

## Customisation

The birthday itinerary, chapter descriptions, clues and unlock codes can be configured in:

```text
backend/src/data/chapters.ts
```

The final birthday letter can be customised in:

```text
frontend/src/components/chapters/FinalLetter.tsx
```

## Production Build

Build the frontend:

```bash
cd frontend
npm run build
```

Build and start the backend:

```bash
cd backend
npm run build
npm start
```

The frontend includes a Vercel configuration to support client-side routing.

For production deployment, configure `VITE_API_URL` to point to the deployed backend API and set the required environment variables on the respective hosting platforms.

## A Little Note

More than just a website, this is a little collection of experiences, surprises and memories made for someone special.

Made with love, a little too much code, and absolutely no intention of making 30 feel old. ♡
