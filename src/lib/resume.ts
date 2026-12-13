import fs from "node:fs";
import path from "node:path";

const RESUME_FILENAME = "Anuj_Mandlik_Resume.pdf";
const RESUME_PUBLIC_PATH = `/resume/${RESUME_FILENAME}`;

export function getResumeAvailability(): {
  available: boolean;
  href: string | null;
  downloadName: string;
  expectedLocation: string;
} {
  const diskPath = path.join(process.cwd(), "public", "resume", RESUME_FILENAME);
  const available = fs.existsSync(diskPath);

  return {
    available,
    href: available ? RESUME_PUBLIC_PATH : null,
    downloadName: RESUME_FILENAME,
    expectedLocation: `public/resume/${RESUME_FILENAME}`,
  };
}
