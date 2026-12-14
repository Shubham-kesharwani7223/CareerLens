
<div align="center">

<img src="./frontend/public/logo.png" width="150" alt="CareerLens Logo"/>

# C A R E E R L E N S

### Resume Intelligence. Career Confidence.

An AI-powered career development platform that transforms resumes into meaningful insights, actionable recommendations, and better career opportunities.

<br/>

<a href="https://careerlens-1-dhit.onrender.com/">
  <img src="https://img.shields.io/badge/EXPLORE_LIVE_APPLICATION-C9A227?style=for-the-badge&logo=rocket&logoColor=white" alt="Live Application"/>
</a>

<br/><br/>

![React](https://img.shields.io/badge/React-18181B?style=flat-square&logo=react)
![Node.js](https://img.shields.io/badge/Node.js-18181B?style=flat-square&logo=nodedotjs)
![MongoDB](https://img.shields.io/badge/MongoDB-18181B?style=flat-square&logo=mongodb)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-18181B?style=flat-square&logo=postgresql)
![Prisma](https://img.shields.io/badge/Prisma-18181B?style=flat-square&logo=prisma)
![Groq](https://img.shields.io/badge/Groq_AI-18181B?style=flat-square)
![Gemini](https://img.shields.io/badge/Gemini-18181B?style=flat-square&logo=google)
![Docker](https://img.shields.io/badge/Docker-18181B?style=flat-square&logo=docker)

<br/>

[Overview](#overview) ·
[Features](#features) ·
[Architecture](#architecture) ·
[Installation](#installation) ·
[Deployment](#deployment)

</div>

---

## Overview

**CareerLens** is a full-stack, AI-driven resume intelligence platform built to bridge the gap between candidate skills and industry expectations.

It combines intelligent resume analysis, Natural Language Processing, ATS-oriented scoring, job matching, interview preparation, and personalized feedback within a unified career development ecosystem.

The platform is designed around three core principles:

> **Intelligence. Performance. Reliability.**

CareerLens integrates a hybrid AI engine powered by Groq, Google Gemini, and local NLP algorithms to reduce processing latency and dependency on external AI services.

### Live Application

**Visit:** https://careerlens-1-dhit.onrender.com/

The application is deployed on Render. Initial loading may be affected by hosting cold starts.

---

## Features

<table>
<tr>
<td width="50%" valign="top">

### Resume Intelligence

- PDF and DOCX resume analysis
- ATS-oriented scoring
- Skills and keyword extraction
- Missing keyword identification
- Personalized improvement suggestions
- Downloadable analysis reports

</td>
<td width="50%" valign="top">

### Career Development

- AI-powered mock interviews
- Job description matching
- Career recommendations
- Smart resume feedback
- Interview preparation
- Resume analysis history

</td>
</tr>
<tr>
<td width="50%" valign="top">

### Hybrid AI Engine

- Groq-powered text analysis
- Gemini document processing
- Local NLP fallback
- Controlled API concurrency
- Rate-limit management
- Bulk resume processing

</td>
<td width="50%" valign="top">

### Platform Ecosystem

- Google OAuth authentication
- JWT-based authorization
- Razorpay payment integration
- Pro subscriptions and AI credits
- Gamification and rewards
- Referral and admin management

</td>
</tr>
</table>

---

## Engineering Highlights

<table>
<tr>
<td align="center" width="25%">

### 5s

Analysis latency target

</td>
<td align="center" width="25%">

### 20

Resumes per batch

</td>
<td align="center" width="25%">

### 3

AI processing layers

</td>
<td align="center" width="25%">

### 2

Database systems

</td>
</tr>
</table>

The five-second latency is an engineering target for standard text-based resumes, not a guaranteed or benchmarked result.

### Performance Strategy

- Reuse extracted resume text to avoid repeated parsing.
- Apply a three-second timeout to Groq scoring requests.
- Fall back to local NLP when external scoring services fail.
- Limit concurrent API requests.
- Handle API rate limits without prolonged retries.
- Maintain request-specific analysis metrics.

---

## Architecture

### System Design

```mermaid
flowchart TB

    USER([User]) --> WEB[React Application]

    WEB --> API[Express REST API]

    API --> AUTH[Authentication]
    API --> RESUME[Resume Intelligence]
    API --> PAYMENT[Payment Service]
    API --> GAME[Gamification]

    RESUME --> HYBRID[Hybrid AI Engine]

    HYBRID --> GROQ[Groq AI]
    HYBRID --> GEMINI[Google Gemini]
    HYBRID --> NLP[Local NLP]

    AUTH --> PRISMA[Prisma ORM]
    RESUME --> PRISMA
    PAYMENT --> PRISMA

    PRISMA --> MONGO[(MongoDB)]

    PAYMENT --> RAZORPAY[Razorpay]
    GAME --> PG[(PostgreSQL)]
    GAME --> PRISMA

    classDef primary fill:#C9A227,stroke:#92751C,color:#111;
    classDef service fill:#292524,stroke:#A8A29E,color:#fff;
    classDef database fill:#166534,stroke:#15803D,color:#fff;

    class WEB,API,HYBRID primary;
    class AUTH,RESUME,PAYMENT,GAME,GROQ,GEMINI,NLP,PRISMA,RAZORPAY service;
    class MONGO,PG database;
```

### Resume Analysis Pipeline

```mermaid
flowchart LR

    A[Upload] --> B[Extract Text]
    B --> C[Groq AI]

    C -->|Success| E[Analysis Result]
    C -->|Timeout or Limit| D[Local NLP]
    D --> E

    E --> F[Store Results]
    F --> G[Dashboard]

    classDef gold fill:#C9A227,stroke:#92751C,color:#111;
    class A,C,E,G gold;
```

For scanned documents, Gemini is used when document text cannot be extracted through the standard parsing pipeline.

---

## Technology Stack

<table>
<tr>
<td width="25%"><b>Frontend</b></td>
<td>React 19, Vite, Tailwind CSS, Framer Motion, Zustand, Axios, Recharts</td>
</tr>
<tr>
<td><b>Backend</b></td>
<td>Node.js, Express.js, REST APIs, Zod</td>
</tr>
<tr>
<td><b>Artificial Intelligence</b></td>
<td>Groq API, Google Gemini, Natural NLP</td>
</tr>
<tr>
<td><b>Database</b></td>
<td>MongoDB, PostgreSQL, Prisma ORM</td>
</tr>
<tr>
<td><b>Authentication</b></td>
<td>Google OAuth 2.0, JWT, bcryptjs</td>
</tr>
<tr>
<td><b>Document Processing</b></td>
<td>pdf-parse, Mammoth, jsPDF</td>
</tr>
<tr>
<td><b>Payments</b></td>
<td>Razorpay Payments and Subscriptions</td>
</tr>
<tr>
<td><b>Infrastructure</b></td>
<td>Docker, Render, GitHub</td>
</tr>
</table>

---

## Database Design

CareerLens follows a multi-database architecture with clearly separated responsibilities.

### MongoDB + Prisma ORM

The primary application database manages:

- User accounts and authentication
- Resume records and extracted content
- Analysis scores and recommendations
- Payment and subscription records
- AI credits and referrals
- Feedback and administrative logs

### PostgreSQL

The relational database supports gamification services, including quizzes, game scores, and reward-related workflows.

### Razorpay Integration

Razorpay manages payment and subscription processing. Transaction records and AI credit information are maintained in MongoDB through Prisma ORM.

---

## Project Structure

```text
CareerLens
│
├── frontend
│   ├── public
│   ├── src
│   │   ├── api
│   │   ├── assets
│   │   ├── components
│   │   └── pages
│   └── package.json
│
├── backend
│   ├── prisma
│   │   └── schema.prisma
│   ├── sql
│   ├── scripts
│   ├── src
│   │   ├── config
│   │   ├── controllers
│   │   ├── helpers
│   │   ├── middlewares
│   │   ├── routes
│   │   ├── services
│   │   └── validators
│   ├── tests
│   ├── Dockerfile
│   └── package.json
│
└── README.md
```

---

## Installation

### Prerequisites

- Node.js 20.19+ within the 20.x release line
- npm and Git
- MongoDB Atlas or MongoDB instance
- PostgreSQL
- Groq and Gemini API credentials
- Google OAuth credentials
- Razorpay credentials for payment features

The following setup instructions are written for **Windows PowerShell**.

### 01 — Clone Repository

```powershell
git clone https://github.com/Shubham-kesharwani7223/CareerLens.git
cd CareerLens
```

### 02 — Backend Setup

```powershell
cd backend
npm.cmd ci
```

Create a `.env` file inside the backend directory.

<details>
<summary><b>Backend environment configuration</b></summary>

<br/>

```env
NODE_ENV=development
PORT=5000

# Database
DATABASE_URL=your_mongodb_connection_string
GAMIFICATION_DATABASE_URL=your_postgresql_connection_string

# Authentication
JWT_SECRET=your_secure_random_secret
JWT_EXPIRES_IN=3d
GOOGLE_CLIENT_ID=your_google_client_id

# Frontend
FRONTEND_URL=http://localhost:3000
CORS_ORIGIN=http://localhost:3000

# Upload
UPLOAD_DIR=./uploads
MAX_FILE_SIZE=5242880

# Groq AI
GROQ_API_KEY=your_groq_api_key
GROQ_MODEL=openai/gpt-oss-20b
RESUME_AI_MODE=hybrid
GROQ_SCORE_TIMEOUT_MS=3000
GROQ_MAX_CONCURRENCY=4

# Gemini AI
GEMINI_API_KEY=your_gemini_api_key
GEMINI_TEXT_MODEL=your_supported_gemini_model
GEMINI_DOC_MODEL=your_supported_gemini_model
GEMINI_OCR_TIMEOUT_MS=8000

# Razorpay
RAZORPAY_KEY_ID=your_razorpay_key
RAZORPAY_KEY_SECRET=your_razorpay_secret
RAZORPAY_PRO_PLAN_ID=your_plan_id
RAZORPAY_WEBHOOK_SECRET=your_webhook_secret

# Administration
ADMIN_EMAIL=your_admin_email
```

</details>

### 03 — Initialize Prisma

```powershell
npx.cmd prisma validate
npx.cmd prisma generate
```

For a new development database, review the schema before running:

```powershell
npx.cmd prisma db push
```

For existing databases, resolve any index conflicts before synchronizing the schema. Always back up production data.

The PostgreSQL gamification schema is available at:

`backend/sql/gamification_schema.sql`

### 04 — Start Backend

```powershell
npm.cmd run dev
```

Backend runs at:

`http://localhost:5000`

### 05 — Frontend Setup

Open a separate terminal from the project root.

```powershell
cd frontend
npm.cmd ci
```

Create `frontend/.env`:

```env
VITE_API_URL=http://localhost:5000/api
VITE_GOOGLE_CLIENT_ID=your_google_client_id
```

Start the application:

```powershell
npm.cmd run dev
```

Open:

**http://localhost:3000**

---

## AI Configuration

CareerLens supports two resume scoring modes.

| Mode | Processing Strategy |
| :--- | :--- |
| Hybrid | Groq AI with local NLP fallback |
| Local | API-independent NLP scoring |

Configure the preferred mode in `backend/.env`.

```env
RESUME_AI_MODE=hybrid
```

Or:

```env
RESUME_AI_MODE=local
```

Local scoring does not require external AI tokens. Scanned document extraction and generative AI features may still require external services.

---

## Testing

Run the backend test suite:

```powershell
cd backend
node --test tests/fast-ai.test.js tests/fast-analysis.test.js
```

Test coverage includes:

- AI response handling
- Timeout management
- API concurrency
- Rate-limit cooldown
- NLP fallback
- Stored resume text reuse
- Request-specific analysis metrics

### Production Build

Backend:

```powershell
npm.cmd run build
```

Frontend:

```powershell
npm.cmd run lint
npm.cmd run build
```

---

## Deployment

CareerLens uses Docker-based backend deployment and Render cloud hosting.

| Service | Configuration |
| :--- | :--- |
| Backend | Docker / Node.js |
| Frontend | React production build |
| Primary Database | MongoDB Atlas |
| Gamification Database | PostgreSQL |
| Hosting | Render |

### Linux Build Commands

Render and Docker use standard Linux npm commands:

```bash
npm ci
npx prisma generate
npm run build
npm start
```

Windows-specific `.cmd` extensions are not required in Linux containers.

### Google OAuth

Configure authorized JavaScript origins:

```text
http://localhost
http://localhost:3000
https://careerlens-1-dhit.onrender.com
```

The frontend and backend must use matching Google OAuth Client IDs.

---

## Security & Reliability

CareerLens incorporates:

- JWT-based authentication
- Secure password hashing
- Google OAuth integration
- Payment signature verification
- API request validation
- Configurable CORS policies
- File upload restrictions
- Administrative audit logging
- API timeout and fallback mechanisms

Environment secrets and personal resume files must never be committed to version control.

---

## Troubleshooting

<details>
<summary><b>Prisma EPERM error on Windows</b></summary>

<br/>

Stop the backend server before running:

```powershell
npx.cmd prisma generate
```

Ensure no running process is locking the Prisma engine.

</details>

<details>
<summary><b>MongoDB duplicate referral code</b></summary>

<br/>

Resolve duplicate or missing referral codes before applying a unique index.

Do not reset the production database.

</details>

<details>
<summary><b>Google OAuth origin mismatch</b></summary>

<br/>

Register the exact frontend origin in Google Cloud Console and verify the configured OAuth Client ID.

</details>

<details>
<summary><b>AI API quota exceeded</b></summary>

<br/>

Verify provider limits or use local scoring mode:

```env
RESUME_AI_MODE=local
```

</details>

---

## Development Roadmap

- [x] AI-powered resume analysis
- [x] ATS-oriented scoring
- [x] Interview preparation
- [x] Payment and subscription integration
- [x] Gamification ecosystem
- [x] Hybrid AI processing
- [x] Local NLP fallback
- [x] Bulk resume upload
- [ ] Redis caching
- [ ] Distributed job processing with BullMQ
- [ ] Self-hosted language models
- [ ] Local OCR processing
- [ ] Advanced recruiter analytics
- [ ] Automated CI/CD pipelines
- [ ] Production load benchmarking

---

## Developer

<div align="center">

### Shubham Kesharwani

**MCA · Full Stack Development · Artificial Intelligence**

Passionate about building intelligent, scalable, and meaningful software solutions.

<a href="https://github.com/Shubham-kesharwani7223">
  <img src="https://img.shields.io/badge/GitHub-View_Profile-18181B?style=for-the-badge&logo=github"/>
</a>

<a href="https://careerlens-1-dhit.onrender.com/">
  <img src="https://img.shields.io/badge/CareerLens-Live_Project-C9A227?style=for-the-badge"/>
</a>

</div>

---

<div align="center">

<img src="./frontend/public/logo.png" width="65" alt="CareerLens"/>

**Better Resumes. Better Decisions. Better Careers.**

CareerLens — Built for the next step in your journey.

<sub>Designed and developed by Shubham Kesharwani.</sub>

</div>
