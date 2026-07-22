# Krushnal Mahajan — Portfolio

A single-page React + Vite + Tailwind portfolio: Home, About, Skills, Projects,
Certificates (image **or** PDF), Resume, and Contact — with dark mode, scroll
progress bar, scroll-to-top, and a working contact form (EmailJS, no backend
needed).

---

## 1. Install & run locally

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually http://localhost:5173).

Build for production:
```bash
npm run build     # outputs to dist/
npm run preview   # preview the production build locally
```

---

## 2. Personalize — edit ONE file

Everything (name, education, project, certificates, links, phone/WhatsApp,
socials) lives in:

```
src/data/profile.js
```

Open it and replace every placeholder value. You do not need to touch any
component file.

### Add your photo
Put a square image (500×500px or larger) at:
```
public/assets/profile.jpg
```
It's already wired up via `profile.photo` in `profile.js`. If the file is
missing, the site automatically shows your initials instead — so nothing
breaks in the meantime.

### Add your resume
Put your PDF at:
```
public/assets/resume.pdf
```
It's previewed inline on the Resume section and downloadable via the button.

### Add your project screenshot
Put an image at:
```
public/assets/projects/agriflux.png
```
(or update the `image` path in `profile.js` if you name it differently)

### Add certificates (image OR PDF — both supported)
Drop files into:
```
public/certificates/
```
Then list them in `profile.js` under `certificates`, e.g.:
```js
{
  title: "AWS Cloud Practitioner",
  issuer: "Amazon",
  file: "/certificates/aws-cert.pdf",
  type: "pdf",          // or "image"
},
```
Clicking a certificate card opens a preview modal — images render directly,
PDFs render in an embedded viewer, and there's an "Open" link to view the
raw file in a new tab.

### Update links
In `profile.js`:
- `social.github`, `social.linkedin`, `social.leetcode`, `social.medium`,
  `social.instagram`, `social.facebook`
- `contact.email`, `contact.phone`, `contact.whatsapp`
  (WhatsApp link format: `https://wa.me/91XXXXXXXXXX` — country code, no `+`,
  no spaces)

---

## 3. Set up the contact form (EmailJS — free, no backend)

1. Go to https://www.emailjs.com and create a free account.
2. Add an **Email Service** (e.g. Gmail) — note the **Service ID**.
3. Create an **Email Template** with variables `user_name`, `user_email`,
   `message` — note the **Template ID**.
4. Go to Account → General to get your **Public Key**.
5. Paste all three into `src/data/profile.js` under `emailjs: {}`.

That's it — the form on the Contact section will send real emails to your
inbox without any server.

---

## 4. Deploy

### Option A — Vercel (recommended)
1. Push this project to a GitHub repo.
2. Go to https://vercel.com → New Project → import the repo.
3. Framework preset: **Vite**. Build command: `npm run build`. Output dir: `dist`.
4. Deploy. You'll get a live URL instantly, and every future push auto-deploys.

### Option B — Netlify
1. Push to GitHub.
2. https://app.netlify.com → New site from Git → select repo.
3. Build command: `npm run build`, publish directory: `dist`.
4. Deploy.

### Custom domain
Both Vercel and Netlify let you attach a custom domain for free under
Project Settings → Domains.

---

## 5. Project structure

```
portfolio/
├── public/
│   ├── assets/
│   │   ├── profile.jpg        ← your photo (add this)
│   │   ├── resume.pdf         ← your resume (add this)
│   │   └── projects/
│   │       └── agriflux.png   ← project screenshot (add this)
│   └── certificates/          ← certificate images/PDFs (add these)
├── src/
│   ├── components/            ← all UI sections
│   ├── data/
│   │   └── profile.js         ← ⭐ edit this file for everything
│   ├── hooks/
│   │   └── useTheme.js        ← dark mode logic
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── tailwind.config.js
├── vite.config.js
└── package.json
```

---

## 6. Adding more projects later

Just add another object to the `projects` array in `profile.js` — the
Projects section automatically renders a card for each one, no code changes
needed.

## 7. Optional next steps
- Blog section
- GitHub contribution graph / LeetCode stats widget
- Admin panel to edit content without redeploying
- PWA support
