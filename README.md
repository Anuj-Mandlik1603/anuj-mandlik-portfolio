# Anuj Mandlik — AI/ML Engineer & Software Developer Portfolio

A production-ready personal portfolio built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**, showcasing AI/ML engineering projects, internship experience, published AutoML research, and direct contact capabilities.

## Routes & Architecture

- `/` — Main portfolio landing page (Hero + Interactive Systems Illustration, About, Featured Projects with category filter & verified GitHub repo index, Experience Timeline, Skills by context, Education, Research & Credentials, Contact)
- `/projects/autoinsight-ai` — Case study for **AutoInsight AI** (verified repo: `AutoInsight-AI`)
- `/projects/automl-model-comparator` — Case study for **AutoML-Based Machine Learning Model Comparator & Visual Report Generator**
- `/projects/failureguardai` — Case study for **FailureGuardAI** (verified repo: `Dipex_2026`)
- `/research` — Dedicated research & publication page linking to `http://www.ijrar.org/papers/IJRAR25C2985.pdf`
- `/contact` — Dedicated contact page backed by `/api/contact`

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Verification Scripts

```bash
npm run typecheck
npm run lint
npm run build
npm run start
```

## Configuration

Copy `.env.example` to `.env.local` (never commit `.env.local`):

```bash
cp .env.example .env.local
```

### 1. Production Site URL (Canonical, Sitemap, Open Graph)

Set `NEXT_PUBLIC_SITE_URL` in `.env.local` or in Vercel Project Settings:

```env
NEXT_PUBLIC_SITE_URL=https://your-domain.vercel.app
```

### 2. Contact Form Email Delivery (Resend)

The `/api/contact` endpoint performs server-side input validation, CRLF sanitization, and honeypot spam protection.

- If `RESEND_API_KEY` is **not** configured, the API returns HTTP `503` with `configured: false`, and the UI clearly displays a pre-filled `mailto:anujmandlik2006@gmail.com` fallback instead of pretending the message was sent.
- To enable automated email delivery via [Resend](https://resend.com):

```env
RESEND_API_KEY=re_xxxxxxxxxxxxx
CONTACT_TO_EMAIL=anujmandlik2006@gmail.com
CONTACT_FROM_EMAIL=onboarding@resend.dev
```

*(For production domains, verify your sender domain in Resend and update `CONTACT_FROM_EMAIL` accordingly.)*

### 3. Adding the Public Resume PDF

No resume PDF is bundled publicly by default so private phone/address details are never exposed unintentionally.

To activate the **Resume** download button automatically:
1. Prepare a public-safe version of your resume PDF (without residential street address or personal phone number).
2. Save it at:
   ```
   public/resume/Anuj_Mandlik_Resume.pdf
   ```
3. Rebuild or restart the app—the server detects the file via `src/lib/resume.ts` and enables the download buttons in the navigation bar and hero section.

## Deploying to Vercel

1. Push this repository to GitHub (confirm `.env.local` is ignored).
2. Import the repository in [Vercel](https://vercel.com/new).
3. Framework preset: **Next.js** (build command `npm run build`, output `.next`).
4. Add environment variables in **Project Settings → Environment Variables**:
   - `NEXT_PUBLIC_SITE_URL` (your deployed Vercel URL or custom domain)
   - `RESEND_API_KEY` (optional, for automated contact form delivery)
   - `CONTACT_TO_EMAIL` (`anujmandlik2006@gmail.com`)
   - `CONTACT_FROM_EMAIL` (your verified Resend sender)
5. Deploy and verify `/`, `/projects/autoinsight-ai`, `/projects/automl-model-comparator`, `/projects/failureguardai`, `/research`, `/contact`, `/sitemap.xml`, and `/robots.txt`.
