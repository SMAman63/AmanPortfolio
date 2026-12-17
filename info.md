# Portfolio Data Sections and Filled Information

This document details where each piece of data is configured and what data is currently filled in the portfolio.

---

## 1. Profile & Basic Info (`src/features/portfolio/data/user.ts`)

This file contains the core profile information of the user.

- **First Name**: `"Mohammed Aman"`
- **Last Name**: `"Shaikh"`
- **Display Name**: `"Aman Shaikh"`
- **Username**: `"aman"`
- **Pronouns**: `"he/him"`
- **Bio**: `"Creating with code. Small details matter."`
- **Status/Flip Sentences**:
  - `"Creating with code. Small details matter."`
  - `"Full Stack Developer"`
  - `"Backend & DevOps Engineer"`
- **Address**: `"Ahmedabad, Gujarat, India"`
- **Phone Number**: Base64 encoded phone number
- **Email**: Base64 encoded email (`aman15362177@gmail.com`)
- **Website**: `https://aman-portfolio-ashen-three.vercel.app`
- **Current Job**:
  - Full Stack Developer at **Torus IT Solution**
- **About (Markdown Text)**:
  - Full Stack Developer with ~2 years of hands-on experience building and maintaining production-ready web and backend systems.
  - Started as a Backend Intern at Webify.ai, later promoted to Junior Backend Developer.
  - Worked as a Freelance Backend & DevOps Engineer (Dec 2025 – Mar 2026).
  - Since Mar 2026, working as a Full Stack Developer at Torus IT Solution.
  - Experienced in Python, .NET, React, TypeScript, Next.js, Django, FastAPI, Docker, Linux, and cloud-based deployments.
- **Avatar / OG Image URL**: GitHub avatar link (`https://avatars.githubusercontent.com/u/171734598?v=4`)
- **Audio Name Pronunciation**: `/audio/shaikhaman.mp3`
- **Time Zone**: `Asia/Kolkata`
- **Keywords**: SEO search keywords (`aman shaikh`, `full stack developer`, `backend engineer`, `devops engineer`, `torus it solution`, `python`, `.net`, `react`, `typescript`, etc.)

---

## 2. Work Experiences & Education (`src/features/portfolio/data/experiences.ts`)

This file contains details about work history and education.

### **Experiences**:

1.  **Webify.ai**
    - _Backend Developer Intern_ (12.2024 - 06.2025)
      - Django & DRF backend APIs, database design, authentication & role-based access control.
      - Skills: Python, Django, Django REST Framework, PostgreSQL, Node.js, Git, Linux.
    - _Junior Backend Developer_ (06.2025 - 12.2025)
      - Scalable REST APIs, background jobs, payment gateways, Docker deployments.
      - Skills: Python, Django, DRF, FastAPI, Node.js, Docker, NGINX, PostgreSQL, AWS, AI/ML, n8n.
2.  **Freelance**
    - _Freelance Backend & DevOps Engineer_ (12.2025 - 03.2026)
      - Building backend systems, secure OTP/token authentication, APIs with Django/FastAPI, AI-driven automation using n8n.
      - Skills: Python, Django, FastAPI, Node.js, n8n, Docker, AWS, Linux, CI/CD, AI/ML.
3.  **Torus IT Solution** (Current Employer)
    - _Full Stack Developer_ (03.2026 - Present)
      - End-to-end web applications, scalable APIs, dashboards, relational databases, and Docker/cloud deployments.
      - Skills: React, TypeScript, Next.js, Python, .NET, C#, Node.js, PostgreSQL, Docker, Git.

### **Education**:

- **Bachelor’s Degree — Computer Science** (08.2022 - 06.2026)
  - Data structures, algorithms, databases, operating systems, AI/ML, backend design.
  - Skills: Data Structures, Algorithms, Databases, Operating Systems, Software Engineering, AI/ML.

---

## 3. Projects (`src/features/portfolio/data/projects.ts`)

Contains portfolio projects with showcase routes (`/projects` and `/projects/[slug]`), descriptions, architecture notes, screenshots, links, and tech stack skills:

- **Stylix** (Multi-role barber & salon slot booking app: Customer, Barber, Owner & Super Admin workspaces, React Native / Expo / Node.js / Express / DynamoDB / AWS S3 / PhonePe, with 10 app screenshots)
- **Befach** (End-to-end B2B global import platform, Next.js / Django / DRF / PostgreSQL, deployed on Hostinger, with 5 live page screenshots)
- **Dar Al Kuwait** (Luxury Perfume & Attar E-commerce Storefront & Admin Panel, Next.js / Node / Express / Prisma / PostgreSQL / AWS, with 4 storefront screenshots)
- **Invoice & Inventory Management** (Barcode-scannable product inventory, drag-and-drop VAT invoice builder, delivery notes & PDF/DOCX export, Next.js / Redux / TanStack Table / Django / DRF, with 4 app screenshots)

---

## 4. Tech Stack (`src/features/portfolio/data/tech-stack.ts`)

Technologies, libraries, frameworks, databases, and DevOps tools displayed:

- **Languages**: Python, .NET, C#, TypeScript, JavaScript, Java
- **Backend & Runtimes**: Django, FastAPI, Node.js, Express.js
- **Frontend & Mobile**: React, Next.js, React Native, Tailwind CSS, shadcn/ui, Redux, TanStack, Motion
- **Databases**: PostgreSQL, MongoDB, MySQL, Redis
- **DevOps, Cloud & Tools**: Docker, AWS, NGINX, Linux, Git, n8n, Figma, ChatGPT

---

## 5. Certifications (`src/features/portfolio/data/certifications.ts`)

13 verified certifications:

- **AWS & Hack2skill**: AI for Bharat Hackathon — Certificate of Participation (2026-06-03)
- **IBM (Coursera)**: Machine Learning with Python, Deep Learning and Reinforcement Learning, Supervised Machine Learning (Classification & Regression), Unsupervised Machine Learning, Flutter and Dart, Building Generative AI-Powered Applications with Python, Exploratory Data Analysis for Machine Learning
- **Amazon Web Services (Coursera)**: AWS Cloud Technical Essentials
- **Johns Hopkins University (Coursera)**: HTML, CSS, and Javascript for Web Developers
- **University of Pennsylvania (Coursera)**: Inheritance and Data Structures in Java
- **LearnQuest (Coursera)**: Introduction to Java

---

## 6. Awards & Competitions (`src/features/portfolio/data/awards.ts`)

Currently empty (`AWARDS = []`) and hidden from the UI when empty.

---

## 7. Social Links (`src/features/portfolio/data/social-links.ts`)

Filled active accounts:

- **X (Twitter)**: `@AmanShaikh33134`
- **GitHub**: `SMAman63`
- **LinkedIn**: `Aman Shaikh`

---

## 8. Bookmarks (`src/features/portfolio/data/bookmarks.ts`)

Curated Backend Architecture and DevOps articles:

- **Backend Architecture & Fundamentals**: _The Twelve-Factor App_, _Microservices_ (Martin Fowler & James Lewis), _Timeouts, retries, and backoff with jitter_ (AWS Builders' Library)
- **DevOps**: _Monitoring Distributed Systems_ (Google SRE Book), _Intro Guide to Dockerfile Best Practices_ (Docker), _Continuous Integration_ (Martin Fowler)
