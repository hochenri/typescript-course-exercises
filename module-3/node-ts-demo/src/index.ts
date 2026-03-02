import fs from "fs";
import path from "path";
import { log } from "./logger";

type AppConfig = {
  version: string;
  debug: boolean;
};

function loadConfig(): AppConfig {
  const filePath = path.join(__dirname, "config.json");

  if (!fs.existsSync(filePath)) {
    throw new Error("Config file not found");
  }

  const raw = fs.readFileSync(filePath, "utf8");
  const parsed = JSON.parse(raw);

  return parsed as AppConfig;
}

const config = loadConfig();
console.log("Config loaded:", config);

log(`Loaded version ${config.version}`);
