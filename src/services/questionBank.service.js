import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load question seeds from JSON files
function loadQuestionSeeds() {
  const seedsDir = path.join(__dirname, "../../data/questionSeeds");
  const questionBank = {};

  try {
    const files = fs.readdirSync(seedsDir);
    
    for (const file of files) {
      if (file.endsWith(".json")) {
        const filePath = path.join(seedsDir, file);
        const seeds = JSON.parse(fs.readFileSync(filePath, "utf-8"));
        
        // Index questions by topicId and difficulty
        for (const seed of seeds) {
          if (!questionBank[seed.topicId]) {
            questionBank[seed.topicId] = {};
          }
          if (!questionBank[seed.topicId][seed.difficulty]) {
            questionBank[seed.topicId][seed.difficulty] = [];
          }
          questionBank[seed.topicId][seed.difficulty].push(seed.question);
        }
      }
    }
  } catch (error) {
    console.error("Error loading question seeds:", error);
  }

  return questionBank;
}

const questionBank = loadQuestionSeeds();

export function getCuratedQuestion(topicId, difficulty) {
  return questionBank?.[topicId]?.[difficulty]?.[0] || null;
}
  