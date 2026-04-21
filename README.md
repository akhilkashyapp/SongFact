# SongFacts

Sign in with Google, set your favorite song, and get AI-generated facts about it.

**Stack:** Next.js 16, NextAuth v5, Prisma, PostgreSQL, OpenAI

## Setup

### 1. Clone and install

```bash
git clone https://github.com/akhilkashyapp/SongFact.git
cd SongFact
npm install
```

### 2. Environment variables

```bash
cp .env.example .env.local
```

Fill in `.env.local`:

| Variable | Where to get it |
|---|---|
| `DATABASE_URL` | [neon.tech](https://neon.tech) (free) or any PostgreSQL |
| `AUTH_SECRET` | Run `openssl rand -base64 32` |
| `AUTH_GOOGLE_ID` / `AUTH_GOOGLE_SECRET` | [console.cloud.google.com](https://console.cloud.google.com) → APIs & Services → Credentials |
| `OPENAI_API_KEY` | [platform.openai.com](https://platform.openai.com) → API Keys |

For Google OAuth, add these to your OAuth client:
- **Authorized JavaScript origins:** `http://localhost:3000`
- **Authorized redirect URIs:** `http://localhost:3000/api/auth/callback/google`

### 3. Database

```bash
npx prisma db push
```

### 4. Run

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## API Routes

| Method | Route | Description |
|---|---|---|
| `GET` | `/api/user/profile` | Get current user profile |
| `POST` | `/api/user/favorite-song` | Save favorite song |
| `POST` | `/api/song-fact` | Generate AI fact about a song |
