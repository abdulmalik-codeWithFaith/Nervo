# Nervo

Voice interview platform with two sides: **companies** create hiring campaigns, and **candidates** practise interviews out loud.

> **Status: early development.** The interface is largely in place, but several features are still prototypes. See [Project status](#project-status).

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router), React 19, TypeScript
- Firebase Authentication and Cloud Firestore
- Tailwind CSS 4 (alongside component-level CSS)
- Browser Web Speech API for speech recognition and synthesis

## Getting started

### Requirements

- Node.js 20.9 or newer
- A Firebase project
- A browser with speech recognition support for voice interviews (Chrome recommended)

### 1. Install

```bash
git clone https://github.com/abdulmalik-codeWithFaith/Nervo.git
cd Nervo
npm install
```

### 2. Set up Firebase

In the [Firebase console](https://console.firebase.google.com):

1. Create a project and add a web app.
2. Under **Authentication**, enable the **Email/Password** and **Google** providers.
3. Create a **Cloud Firestore** database and set security rules for it.

### 3. Add environment variables

Create `.env.local` in the project root, using the values from your Firebase web app:

```bash
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
```

When deploying (for example to Vercel), add the same variables to the hosting settings. The production build needs them.

### 4. Run

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |

## Routes

| Route | Description |
| --- | --- |
| `/` | Landing page |
| `/get-started` | Sign up, sign in and password reset |
| `/dashboard` | Candidate dashboard |
| `/dashboard/practice` | Voice interview practice |
| `/companies` | Company dashboard |
| `/companies/campaigns` | Campaign list |
| `/companies/campaigns/new` | Campaign creation wizard |
| `/companies/campaigns/[id]` | Campaign details |
| `/companies/candidates` | Candidate list |
| `/companies/candidates/[id]` | Candidate report |
| `/companies/settings` | Company settings |

## Project structure

```
app/            Pages and layouts
components/     Auth screens, sidebars and shared UI
lib/firebase.ts Firebase initialisation
lib/hooks/      Authentication and Firestore data hooks
public/         Static assets
```

## Data model

| Collection | Contents |
| --- | --- |
| `users/{uid}` | Name, email, account type (`company` or `candidate`) and profile details |
| `campaigns` | Role, skills, applicant cap, interview slots and link token |
| `practiceSessions` | Role, interview type, duration and scores (read by the app, not yet written) |

The data hooks need two composite indexes in Firestore:

| Collection | Fields |
| --- | --- |
| `campaigns` | `companyId` ascending, `createdAt` descending |
| `practiceSessions` | `userId` ascending, `createdAt` descending |

## Project status

**Working**

- Email and Google authentication, and password reset
- Company and candidate account types
- Saving a new campaign to Firestore
- A spoken practice interview using a fixed set of questions

**Prototype (sample data)**

- Company dashboard, campaign pages and candidate reports

**Not built yet**

- AI-generated questions, scoring and feedback
- Saving practice sessions
- The feedback page (`/dashboard/feedback`)
- The public application page for campaign links
- Campaign editing
- Terms of Service and Privacy Policy pages

**Known issues**

- The production build fails on missing speech recognition types in `app/dashboard/practice/page.tsx`.
- The practice interview repeats the second question.
- Mute and End call do not stop speech recognition.
