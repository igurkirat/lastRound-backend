export function scoreConfidence(audio) {
    let score = 10;
  
    if (audio.wpm < 90) score -= 2;
    if (audio.avgPauseMs > 600) score -= 2;
    if (audio.fillerCount > 8) score -= 2;
    if (audio.pitchVariance === "low") score -= 1;
  
    return Math.max(score, 1);
  }
  