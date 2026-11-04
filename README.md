# Nisha Bhatt — Personal Portfolio Website

A modern, responsive personal portfolio website for **Nisha Bhatt** (Aspiring AI & Creative Technology Professional, Graphic Designer, and Grade 11 Computer Science student at Morning Glory Secondary School, Nepal).

Built with **React 19**, **TypeScript**, **Tailwind CSS v4**, **Vite**, and **Lucide Icons**.

---

## 🚀 How to Run Locally

Follow these quick steps to run this website on your local computer (Windows, macOS, or Linux).

### 1. Prerequisites
Make sure you have **Node.js** (version 18 or newer) and **npm** installed on your system.
- Check if you have Node.js installed by running in your terminal/command prompt:
  ```bash
  node -v
  npm -v
  ```
- If not installed, download and install the LTS version from [nodejs.org](https://nodejs.org/).

---

### 2. Download / Extract the Project
If you downloaded this project as a ZIP archive:
1. Extract the ZIP file into a folder on your computer (e.g., `Documents/nisha-bhatt-portfolio`).
2. Open your terminal or Command Prompt / PowerShell.
3. Navigate into the project folder:
   ```bash
   cd path/to/nisha-bhatt-portfolio
   ```

---

### 3. Install Dependencies
Run the following command to install all necessary packages:
```bash
npm install
```

---

### 4. Start the Local Development Server
Run the local dev command:
```bash
npm run dev
```

Once started, open your web browser and visit:
```
http://localhost:3000
```
*(If port 3000 is in use, Vite will indicate the alternative port in your terminal, e.g., `http://localhost:3001`)*.

---

### 5. Build for Production
To create an optimized production build for deployment (e.g. on Vercel, Netlify, or GitHub Pages):
```bash
npm run build
```
This generates a fast, static `dist/` directory ready for any web hosting provider.

To preview your production build locally:
```bash
npm run preview
```

---

## 📁 Project Structure

```
├── index.html                   # HTML entry point with fonts and meta tags
├── package.json                 # Project dependencies and npm scripts
├── tsconfig.json                # TypeScript compiler configuration
├── vite.config.ts               # Vite configuration with Tailwind CSS v4 plugin
├── src/
│   ├── main.tsx                 # React DOM mount point
│   ├── App.tsx                  # Root application component
│   ├── index.css                # Tailwind CSS v4 styling & print styles
│   ├── data/
│   │   └── portfolioData.ts     # Central data for bio, skills, tools, education, projects, timeline
│   ├── components/
│   │   ├── Navbar.tsx           # Responsive navigation bar
│   │   ├── Hero.tsx             # Hero section with 3D abstract visual
│   │   ├── About.tsx            # About me bento grid
│   │   ├── Skills.tsx           # Skills matrix (no fake percentages)
│   │   ├── Projects.tsx         # Filterable gallery with Web Audio synthesizer demo
│   │   ├── Tools.tsx            # Canva, ChatGPT, Google Gemini, Claude
│   │   ├── EducationTraining.tsx# Morning Glory Secondary School & 20-day trainings
│   │   ├── Journey.tsx          # Chronological timeline and future ambitions
│   │   ├── CvSection.tsx        # Printable CV section on page
│   │   ├── CvModal.tsx          # Full-screen CV modal with PDF print layout
│   │   ├── Contact.tsx          # Functional email composer and socials
│   │   ├── EditModal.tsx        # Live in-browser data customizer with localStorage
│   │   └── Footer.tsx           # Footer with required quote
│   ├── utils/
│   │   └── audioPlayer.ts       # Browser Web Audio API synthesizer for project previews
│   └── assets/
│       └── images/              # High-resolution generated visual assets
```

---

## 🛠️ Customizing Your Content

You can easily update your details:
1. **Directly in the Web Interface**: Click the **"Edit Data"** button in the top navigation or footer. Any changes you make will be saved in your browser's local storage.
2. **In the Codebase**: Open `src/data/portfolioData.ts` to update your email, bio, project titles, images, and social links permanently.
