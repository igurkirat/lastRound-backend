import dotenv from "dotenv";

dotenv.config();

function getEnv(key, required = true) {
  const value = process.env[key];
  if (!value && required) {
    throw new Error(`Missing required env variable: ${key}`);
  }
  return value;
}

export const env = {
  PORT: getEnv("PORT", false) || 5000,
  NODE_ENV: getEnv("NODE_ENV", false) || "development",
  OPENAI_API_KEY: getEnv("OPENAI_API_KEY")
};
