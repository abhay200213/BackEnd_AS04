import fs from "fs";
import path from "path";

const logsDir = path.join(process.cwd(), "src", "logs");

if (!fs.existsSync(logsDir)) {
  fs.mkdirSync(logsDir, { recursive: true });
}

export const accessLogPath = path.join(logsDir, "access.log");
export const errorLogPath = path.join(logsDir, "error.log");

export const accessLogStream = fs.createWriteStream(accessLogPath, {
  flags: "a",
});

export const writeErrorLog = (message: string): void => {
  fs.appendFileSync(errorLogPath, `${message}\n`);
};