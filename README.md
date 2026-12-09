# Apeksha's Developer Corner ♡

Personal portfolio website for **Apeksha Dave** — a 2nd-year Bachelor's student in Artificial Intelligence & Data Science exploring Backend Development, AI/ML, and Software Engineering.

> *"Small steps every day build the systems you once thought were out of reach."* ✨

---

## ✨ Features & Pages

- **Home (`/`)**
  - Pastel-lavender aesthetic with light & dark mode (`next-themes`)
  - Hero section with organic wavy frame, floating terminal card, and quick links to **Projects** and **Blog**
  - Tech stack pill showcase (`C`, `Python`, `TypeScript`, `React`, `Tailwind CSS`, `FastAPI`, `Next.js`, `Node.js`, `PostgreSQL`)
  - Interest cards (**Study ♡**, **Shop ♡**, **Sleep ♡**) and a motivating engineering note
- **Blog (`/blog`)**
  - Monthly series preview (*"Coming Soon — A New Blog Post Every Month ♡"*) covering Software Engineering, Backend Development, AI & Machine Learning, and Dev Journey Notes
- **Projects & Engineering Journey (`/projects`)**
  - Showcases experiments, practice code, and learning tracks along with a direct link to the **Engineering Journey Log** on GitHub
- **Contact & About (`/about`)**
  - Profile, Corner Moods gallery, Tech Stack breakdown, and contact links (Email, GitHub, LinkedIn)

---

## 🛠️ Built With

- **Framework:** [Next.js 14](https://nextjs.org/) (App Router)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **UI & Styling:** [React 18](https://react.dev/), [Tailwind CSS](https://tailwindcss.com/)
- **Icons & Theme:** [Lucide React](https://lucide.dev/), [next-themes](https://github.com/pacocoursey/next-themes)
- **Fonts:** Outfit, Plus Jakarta Sans, JetBrains Mono (via Google Fonts)
- **Deployment:** [Vercel](https://vercel.com/) (`vercel.json`)

---

## 📁 Project Structure

```text
├── public/
│   └── images/            # Website illustrations & profile images
├── src/
│   ├── app/
│   │   ├── about/         # Contact & About page (/about)
│   │   ├── blog/          # Monthly blog coming soon page (/blog)
│   │   ├── projects/      # Projects & Engineering Journey page (/projects)
│   │   ├── updates/       # Engineering Journey Log redirect/summary (/updates)
│   │   ├── globals.css    # Theme variables & custom animations
│   │   ├── layout.tsx     # Root layout, fonts, theme provider, navbar & footer
│   │   └── page.tsx       # Home page (/)
│   └── components/
│       ├── Footer.tsx
│       ├── Navbar.tsx
│       ├── ThemeProvider.tsx
│       └── ThemeToggle.tsx
├── next.config.js
├── package.json
├── tailwind.config.js
└── vercel.json
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm

### Run Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/ApekshaDave/Apeksha-Website.git
   cd Apeksha-Website
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Other Scripts

- `npm run build` — Build the production bundle
- `npm run start` — Start the production server
- `npx tsc --noEmit` — Type-check TypeScript files

---

## 🔗 Connect

- **GitHub & Engineering Journey Log:** [github.com/ApekshaDave](https://github.com/ApekshaDave)
- **LinkedIn:** [linkedin.com/in/apeksha-dave-39a339240](https://www.linkedin.com/in/apeksha-dave-39a339240)
- **Email:** [Apekshadave22@gmail.com](mailto:Apekshadave22@gmail.com)
