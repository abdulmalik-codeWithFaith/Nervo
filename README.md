# Nervo

**Practise job interviews out loud, and collect job applications with a single link.**

Nervo is a website for two kinds of people:

- **Job seekers** who want to get better at interviews.
- **Companies** that want a simple way to collect and organise applicants.

---

## The problem

Interviews are hard to prepare for. Reading sample questions is not the same as answering them out loud, and many people only find out what went wrong after losing the job.

Hiring has its own problem. Applications arrive in different places, and someone has to gather them and keep track of who wants to be interviewed and when.

## How Nervo helps

### For job seekers

Nervo works like a practice partner. It asks you a question, you answer by speaking, and it asks the next one.

1. **Create a free account.**
2. **Choose the job** you are preparing for and your level of experience.
3. **Talk through the interview.** It has four questions, and an AI (a computer program that can read and write like a person) shapes them around your answers.
4. **Read your feedback.** You get scores out of 100 and a few sentences of advice.

| Score | What it looks at |
| --- | --- |
| Technical | How well you know the work |
| Communication | How clearly you explain yourself |
| Confidence | How sure your wording sounds |
| Problem solving | How you work through a challenge |

Your past sessions are saved, so you can see how you are doing over time.

### For companies

1. **Create a campaign.** This is a page for one job opening: the role, the skills you need, how many applicants you want and the times you can interview.
2. **Share the link.** Post it on social media, a job board or send it by message. Applicants do not need an account.
3. **See who applied.** Names, email addresses and chosen interview times appear in your account.

The link stops accepting applications once you reach your limit. You can also pause or close a campaign at any time.

---

## What you need

**To practise interviews:** a computer or phone with a microphone, an internet connection and a web browser. Google Chrome is recommended.

**To apply for a job:** only the link the company shared.

## What is available today

| Feature | Status |
| --- | --- |
| Spoken practice interviews | Available |
| AI questions, scores and advice | Available |
| Job campaigns with a shareable link | Available |
| List of applicants | Available |
| AI interviews for a company's applicants | Coming soon |
| Resume analyser | Coming soon |
| Automatic emails to applicants | Not yet available |

Nervo is in early development, so you may come across rough edges.

## Your privacy

- Nervo saves the **written text** of your practice answers, not a recording of your voice.
- Your web browser turns speech into text, and may use its own online service to do so.
- Your answers are sent to an outside AI service to create questions and scores. That service may use them to improve its systems, so **do not share personal or confidential details**.
- When you apply for a job, the company receives your name, email address and chosen interview time.

The scores are a practice aid. They are not a judgement of your ability, and they can be wrong.

---

## For developers

The sections above are for everyone. This part is for the people who build and run Nervo.

### Built with

Next.js, React and TypeScript, with Firebase for accounts and data, FreeAI for questions and scoring, and Framer Motion and Lucide for animation and icons.

### Run it on your computer

You need Node.js 20.9 or newer and a Firebase project.

```bash
git clone https://github.com/abdulmalik-codeWithFaith/Nervo.git
cd Nervo
npm install
```

In Firebase, turn on **Email/Password** and **Google** sign-in, create a **Firestore** database and publish your security rules.

Create a file named `.env.local`:

```bash
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
FREEAI_API_KEY=
```

Keep this file private. Then start the app:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

When you publish the site (for example on Vercel), add the same values in your hosting settings.

### Database indexes

Firestore needs these two indexes. If one is missing, the browser console shows a link that creates it.

| Collection | Fields |
| --- | --- |
| `campaigns` | `companyId` ascending, `createdAt` descending |
| `practiceSessions` | `userId` ascending, `createdAt` descending |