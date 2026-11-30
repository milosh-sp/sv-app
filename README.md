<div align="center">
  <a href="https://app.skillverdict.com">
    <img src="public/opengraph/banner.jpg" alt="Skill Verdict" />
  </a>

  <h1>Skill Verdict</h1>

  <p><strong>Your skills, finally proven instead of just claimed.</strong></p>

  <p>Skill Verdict turns claimed skills into evidence. Build a living profile, get endorsed by domain experts in short practical reviews, and let opportunities come to you.</p>

  <p>
    <a href="https://app.skillverdict.com"><strong>Get Started</strong></a>
    ·
    <a href="https://app.skillverdict.com/#how-it-works"><strong>See How It Works</strong></a>
  </p>
</div>

---

## Contents

- [The problem](#the-problem)
- [How it works](#how-it-works)
- [What you get](#what-you-get)
  - [For candidates](#for-candidates)
  - [For expert reviewers](#for-expert-reviewers)
  - [For the Skill Verdict team](#for-the-skill-verdict-team)
- [Screenshots](#screenshots)
- [Layouts](#layouts)
- [Built to scale](#built-to-scale)
- [On the roadmap](#on-the-roadmap)
- [Tech stack](#tech-stack)
- [For the team](#for-the-team)

## The problem

Every CV claims the same things. "Expert in React." "Strong communicator." "5 years of Python." None of it is checked, so hiring teams fall back on proxies like brand names, job titles, and referrals, then spend weeks re-testing skills that candidates already have.

Candidates lose too. Good people get filtered out by keyword matching before anyone looks at what they can actually do, so they spend their time chasing applications instead of being found.

Skill Verdict adds the missing piece: independent proof of ability, reviewed by experts and attached to a profile the candidate owns and can share anywhere.

## How it works

1. **Build your profile.** Bring in your experience, projects, and portfolio.
2. **Pick skills to verify.** Choose the skills you want endorsed and get matched with a reviewer who works in that field.
3. **Complete the assessment.** You get a practical assignment based on a real scenario, submit your work, and get feedback from the reviewer in a real conversation.
4. **Earn your verdict.** Pass the review and a verified badge appears on your profile for anyone you share it with.

Reviews are anonymous. Reviewers assess the work, not the name, the school, or the last logo on the CV.

## What you get

Skill Verdict has three sides, and all three are built. Candidates prove what they can do, domain experts assess them, and the Skill Verdict team runs the verification pipeline.

### For candidates

There are three kinds of proof, and each one can show on your CV.

- **Skill verification.** Pick a skill, get matched with a domain expert, and complete a practical, scenario-based assessment. A verified skill carries a green check on your CV, and hovering it names the reviewer who signed off and their title.
- **Employment history verification.** Prove a job actually happened with a payslip, a contract, or a freelancer profile link. Once the Skill Verdict team confirms it, a green check appears beside the employer's name on your CV.
- **Identity verification.** Confirm you are who you say you are in a short video call. Approved identities carry a green check beside your name on every layout.

Everything you verify is yours to display or hide. Badges show inline on your CV. An optional Verification History section lists each verdict and who issued it, and you can switch off any single badge in Privacy settings.

**Your CV**

The CV builder is based on [Reactive Resume](https://github.com/amruthpillai/reactive-resume), the open-source resume builder by Amruth Pillai (MIT license, see [NOTICE](NOTICE)).

- Full builder with live preview, 16 section types, drag-and-drop ordering, rich text, and undo/redo
- 13 layouts, with control over typography, color, spacing, page size, and custom CSS
- Publish at `app.skillverdict.com/your-name/your-cv`, protect it with a password, or unpublish in one click
- View and download counts on every public CV
- Export to PDF, DOCX, or JSON and take your data with you
- An AI assistant that rewrites or restructures a section when you ask, reviews the whole CV and gives you an action plan, and turns an existing PDF or Word CV into structured data

**Job search**

- Live listings from across the major job boards, filtered by role, location, salary, remote, and employment type
- Tailor your verified CV to any posting in one click before you apply

**Work authorization**

- Record your status for the EU, US, and UK, including sponsorship needs, visa type, and dates
- Stored with your CV for employer matching. Employers only see it after you tick the consent box for that region, and it never appears on your public CV.

**Account**

- Profile details, language, and theme preferences
- Password, two-factor authentication, and linked sign-in providers
- Delete your account and all your data permanently, without filing a support ticket

### For expert reviewers

- A review queue that hides the candidate's identity, so the work is judged on its own
- Issue an assessment, review the submitted solution, attach supporting documents, and propose a verdict
- A public reviewer profile that shows in the badge tooltip on every CV you signed off

### For the Skill Verdict team

- Separate queues for pending skill verdicts, employment history evidence, and identity calls
- A user directory with role assignment, plus reviewer onboarding and the list of skills each reviewer may assess
- Settings for the shared AI provider credentials (with a connection test), the job search API, and scoped API keys

## Screenshots

Each role sees a different version of the app. Names, usernames, employers, and CV content are redacted.

### Candidate

**Resumes**

[![Resumes](.github/assets/screenshots/user/01-resumes.png)](.github/assets/screenshots/user/01-resumes.png)

**Resume editor**

[![Resume editor](.github/assets/screenshots/user/11-resume-editor.png)](.github/assets/screenshots/user/11-resume-editor.png)

**Verification**

[![Verification](.github/assets/screenshots/user/03-verification.png)](.github/assets/screenshots/user/03-verification.png)

**Privacy**

[![Privacy](.github/assets/screenshots/user/05-privacy.png)](.github/assets/screenshots/user/05-privacy.png)

**Job search**

[![Job search](.github/assets/screenshots/user/02-job-search.png)](.github/assets/screenshots/user/02-job-search.png)

**Work authorization**

[![Work authorization](.github/assets/screenshots/user/06-work-authorization.png)](.github/assets/screenshots/user/06-work-authorization.png)

**Contact requests**

[![Contact requests](.github/assets/screenshots/user/04-contact-requests.png)](.github/assets/screenshots/user/04-contact-requests.png)

**Profile**

[![Profile](.github/assets/screenshots/user/07-profile.png)](.github/assets/screenshots/user/07-profile.png)

**Preferences**

[![Preferences](.github/assets/screenshots/user/08-preferences.png)](.github/assets/screenshots/user/08-preferences.png)

**Authentication**

[![Authentication](.github/assets/screenshots/user/09-authentication.png)](.github/assets/screenshots/user/09-authentication.png)

### Expert reviewer

**Review queue**

[![Review queue](.github/assets/screenshots/reviewer/01-queue.png)](.github/assets/screenshots/reviewer/01-queue.png)

**My cases**

[![My cases](.github/assets/screenshots/reviewer/02-my-cases.png)](.github/assets/screenshots/reviewer/02-my-cases.png)

**Review history**

[![Review history](.github/assets/screenshots/reviewer/03-history.png)](.github/assets/screenshots/reviewer/03-history.png)

**Profile**

[![Reviewer profile](.github/assets/screenshots/reviewer/04-profile.png)](.github/assets/screenshots/reviewer/04-profile.png)

### Skill Verdict admin

**Experience queue**

[![Experience queue](.github/assets/screenshots/admin/01-experience-queue.png)](.github/assets/screenshots/admin/01-experience-queue.png)

**Pending verdicts**

[![Pending verdicts](.github/assets/screenshots/admin/02-pending-verdicts.png)](.github/assets/screenshots/admin/02-pending-verdicts.png)

**Identity queue**

[![Identity queue](.github/assets/screenshots/admin/03-identity-queue.png)](.github/assets/screenshots/admin/03-identity-queue.png)

**Users**

[![Users](.github/assets/screenshots/admin/04-users.png)](.github/assets/screenshots/admin/04-users.png)

**Reviewers**

[![Reviewers](.github/assets/screenshots/admin/05-reviewers.png)](.github/assets/screenshots/admin/05-reviewers.png)

**Global AI**

[![Global AI](.github/assets/screenshots/admin/06-global-ai.png)](.github/assets/screenshots/admin/06-global-ai.png)

**Job search API**

[![Job search API](.github/assets/screenshots/admin/07-job-search-api.png)](.github/assets/screenshots/admin/07-job-search-api.png)

**API keys**

[![API keys](.github/assets/screenshots/admin/08-api-keys.png)](.github/assets/screenshots/admin/08-api-keys.png)

**Profile**

[![Admin profile](.github/assets/screenshots/admin/09-profile.png)](.github/assets/screenshots/admin/09-profile.png)

## Layouts

Every layout puts verified badges, outcomes, and real work ahead of decoration.

<table>
  <tr>
    <td align="center">
      <img src="public/templates/jpg/azurill.jpg" alt="Azurill" width="150" />
      <br /><sub><b>Azurill</b></sub>
    </td>
    <td align="center">
      <img src="public/templates/jpg/bronzor.jpg" alt="Bronzor" width="150" />
      <br /><sub><b>Bronzor</b></sub>
    </td>
    <td align="center">
      <img src="public/templates/jpg/chikorita.jpg" alt="Chikorita" width="150" />
      <br /><sub><b>Chikorita</b></sub>
    </td>
    <td align="center">
      <img src="public/templates/jpg/ditto.jpg" alt="Ditto" width="150" />
      <br /><sub><b>Ditto</b></sub>
    </td>
  </tr>
  <tr>
    <td align="center">
      <img src="public/templates/jpg/gengar.jpg" alt="Gengar" width="150" />
      <br /><sub><b>Gengar</b></sub>
    </td>
    <td align="center">
      <img src="public/templates/jpg/glalie.jpg" alt="Glalie" width="150" />
      <br /><sub><b>Glalie</b></sub>
    </td>
    <td align="center">
      <img src="public/templates/jpg/kakuna.jpg" alt="Kakuna" width="150" />
      <br /><sub><b>Kakuna</b></sub>
    </td>
    <td align="center">
      <img src="public/templates/jpg/lapras.jpg" alt="Lapras" width="150" />
      <br /><sub><b>Lapras</b></sub>
    </td>
  </tr>
  <tr>
    <td align="center">
      <img src="public/templates/jpg/leafish.jpg" alt="Leafish" width="150" />
      <br /><sub><b>Leafish</b></sub>
    </td>
    <td align="center">
      <img src="public/templates/jpg/onyx.jpg" alt="Onyx" width="150" />
      <br /><sub><b>Onyx</b></sub>
    </td>
    <td align="center">
      <img src="public/templates/jpg/pikachu.jpg" alt="Pikachu" width="150" />
      <br /><sub><b>Pikachu</b></sub>
    </td>
    <td align="center">
      <img src="public/templates/jpg/rhyhorn.jpg" alt="Rhyhorn" width="150" />
      <br /><sub><b>Rhyhorn</b></sub>
    </td>
  </tr>
  <tr>
    <td align="center">
      <img src="public/templates/jpg/ditgar.jpg" alt="Ditgar" width="150" />
      <br /><sub><b>Ditgar</b></sub>
    </td>
  </tr>
</table>

## Built to scale

- The whole product is translated into 55 languages, including the app itself
- It installs as an app on desktop and mobile and supports offline editing
- Keyboard navigation works everywhere, with a command palette and screen reader support
- Accounts support two-factor authentication, Google and GitHub sign-in, and enterprise SSO through custom OAuth
- A documented API and a Model Context Protocol server let AI agents and internal tools read and update profiles directly

## On the roadmap

- Passive discovery: companies search verified skills and contact candidates directly
- Personality and culture fit: research-based insights shown next to verified skills
- QR sharing: a personal code for sharing your verified profile in person

## Tech stack

Skill Verdict is a single TypeScript package. One codebase serves the frontend, the API, and the server runtime.

| Area                 | Technology                                                     |
| -------------------- | -------------------------------------------------------------- |
| Language             | TypeScript (strict)                                            |
| Full-stack framework | TanStack Start (React 19, Vite, Nitro)                         |
| Routing              | TanStack React Router (file-based)                             |
| Server state         | TanStack React Query                                           |
| Client state         | Zustand, with Zundo for undo/redo and Immer for updates        |
| API                  | oRPC (type-safe RPC with a generated OpenAPI spec)             |
| Database             | PostgreSQL with Drizzle ORM                                    |
| Authentication       | Better Auth (OAuth, 2FA, API keys, OAuth provider for clients) |
| Styling              | Tailwind CSS v4                                                |
| UI components        | shadcn/ui on Base UI, Phosphor icons, Motion                   |
| Forms and validation | React Hook Form with Zod                                       |
| Rich text            | Tiptap                                                         |
| AI                   | Vercel AI SDK (OpenAI, Anthropic, Gemini, Ollama)              |
| Agent access         | Model Context Protocol SDK                                     |
| Internationalization | Lingui, 55 locales                                             |
| PDF export           | Puppeteer Core via Browserless                                 |
| File storage         | S3-compatible, with local filesystem fallback                  |
| Toolchain            | Vite+ (Rolldown, Vitest, Oxlint, Oxfmt, tsgo)                  |

## For the team

Setup, environment variables, and the command reference live in [AGENTS.md](AGENTS.md).

---

<div align="center">
  <p><strong>Don't chase. Attract.</strong></p>
  <p><a href="https://app.skillverdict.com">app.skillverdict.com</a></p>
  <p><sub>Copyright © Skill Verdict. All rights reserved. This software is proprietary and confidential.</sub></p>
</div>
