import type { User } from "@/features/portfolio/types/user"

export const USER = {
  firstName: "Mohammed Aman",
  lastName: "Shaikh",
  displayName: "Aman Shaikh",
  username: "aman",
  gender: "male",
  pronouns: "he/him",
  bio: "Creating with code. Small details matter.",
  flipSentences: [
    "Creating with code. Small details matter.",
    "Full Stack Developer",
    "Backend & DevOps Engineer",
  ],
  address: "Ahmedabad, Gujarat, India",
  phoneNumber: "KzkxIDk1ODI1OTM5MjM=", // E.164 format, base64 encoded (https://t.io.vn/base64-string-converter)
  email: "YW1hbjE1MzYyMTc3QGdtYWlsLmNvbQ==", // base64 encoded
  website: "https://aman-portfolio-ashen-three.vercel.app",
  jobTitle: "Full Stack Developer",
  jobs: [
    {
      title: "Full Stack Developer",
      company: "Torus IT Solution",
      website: "",
    },
  ],
  about: `
- **Full Stack Developer** with ~2 years of hands-on experience building and maintaining production-ready web and backend systems.
- Started as a **Backend Intern** at **Webify.ai**, later promoted to **Junior Backend Developer** based on performance.
- Worked as a **Freelance Backend & DevOps Engineer** (Dec 2025 – Mar 2026), delivering scalable backend solutions and automation workflows.
- Since Mar 2026, working as a **Full Stack Developer** at **Torus IT Solution**, building end-to-end applications across frontend, backend, and cloud infrastructure.
- Experienced in **Python**, **.NET**, **React**, **TypeScript**, **Next.js**, **Django**, **FastAPI**, **Docker**, **Linux**, and cloud-based deployments.
`,
  avatar: "https://avatars.githubusercontent.com/u/171734598?v=4",
  ogImage: "https://avatars.githubusercontent.com/u/171734598?v=4",
  namePronunciationUrl: "/audio/shaikhaman.mp3",
  timeZone: "Asia/Kolkata",
  keywords: [
    "aman shaikh",
    "shaikh aman",
    "shaikh mohammed aman",
    "full stack developer",
    "backend engineer",
    "devops engineer",
    "torus it solution",
    "python",
    ".net",
    "react",
    "typescript",
    "django",
    "drf",
    "docker",
    "indighub",
  ],
  dateCreated: "2023-10-20", // YYYY-MM-DD
} satisfies User
