# First Responder Jobs

A public Next.js App Router site for first responder jobs, recruitment dates, and official training and hiring resources in Southern California. No account or environment variables are required to build or browse the site.

## Develop and verify

Use Node.js 22 or later and npm.

```sh
npm ci
npm run dev
npm run build
npm run start
```

Open the local server at http://localhost:3000. Verify that /jobs can combine keywords with position, location, and agency filters, that the result types and empty states are clear, and that calendar month navigation and agency links work.

## Vercel production

Import `JoshuaCho-agent/first-responder-jobs` into Vercel after merging this branch. Select Next.js, set the root to the repository root, use Node.js 22.x or 24.x, and set `main` as the production branch. Keep the default build and install commands. No environment variables are required.

Use the stable production `*.vercel.app` domain in the project’s Domains settings. Ensure production visitors can reach it without Vercel authentication, then verify the home page, job filters, calendar, and outbound links in a signed-out browser. Vercel generates new deployments as changes reach the production branch.

## Content and future integrations

`lib/data.ts` defines the curated records and shared types. Add postings only after verifying the employer bulletin and recording the source, opening date, verification date, and explicit Pacific closing offset when provided. The board drops dated postings after their deadlines. Recheck continuous postings and remove them when closed. The calendar derives filing milestones from the same records. Update official resource records independently of job posting availability.

Future Supabase storage can supply the same typed records through a server-side data layer. Keep public reads scoped to reviewed records. Future n8n workflows can stage candidate records for source verification. OpenRouter can assist with extraction into that staging area, with review before publication. Automated ingestion, storage, and extraction are planned. Configure future credentials on the server through Vercel environment variables. Local environment files are ignored.
