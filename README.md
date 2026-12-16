# ebukaar Portfolio (Web2 & Web3)

Personal portfolio website for **ebukaar** (Ebuka Chinemerem), built with Next.js, React, TypeScript, and Tailwind CSS.

## Pages

- **`/` (and `/web2`)** — **Web2 Page:** Full-Stack Video Editor portfolio with specialties, featured works, software proficiency, production workflow, work experience, and PDF resume download.
- **`/web3`** — **Web3 Page:** Business Development, Collaboration, and Partnership Manager portfolio featuring all 8 Web3 ecosystems and official logos.

## Run Locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Open `http://localhost:3000` in your web browser.

## Update Content Later

Edit `src/data/portfolio.ts` to update your details:

- Add your Web3 biography to `web3Data.shortBio`. The page displays it automatically when the text is not empty.
- Update projects, experience entries, or contact details in `profileData`, `web2Data`, and `web3Data`.
- Replace `public/Ebuka-Chinemerem-Resume.pdf` when you update your resume file.
