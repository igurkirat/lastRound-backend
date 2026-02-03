# Example API Requests

## End-to-End Interview Flow

### 1. Get a Question

```bash
POST http://localhost:5000/api/interview/question
Content-Type: application/json

{
  "domain": "Software Engineering",
  "role": "Backend Engineer",
  "topic": {
    "id": "algorithms",
    "label": "Algorithms",
    "depth": 2
  },
  "difficulty": "medium",
  "previousQuestions": []
}
```

**Response:**
```json
{
  "question": "How would you design a distributed cache system?",
  "expectedSignals": [
    "Understanding of caching strategies",
    "Knowledge of consistency models",
    "Trade-off analysis"
  ],
  "difficultyJustification": "...",
  "source": "ai"
}
```

### 2. Submit an Answer

```bash
POST http://localhost:5000/api/interview/answer
Content-Type: application/json

{
  "userId": "user123",
  "topicId": "algorithms",
  "domain": "Software Engineering",
  "role": "Backend Engineer",
  "question": "How would you design a distributed cache system?",
  "expectedSignals": [
    "Understanding of caching strategies",
    "Knowledge of consistency models",
    "Trade-off analysis"
  ],
  "answerText": "I would use a distributed hash table approach with consistent hashing. Each node would be responsible for a range of keys. For consistency, I'd implement a write-through cache with eventual consistency for reads. I'd also consider cache eviction policies like LRU and handle node failures with replication.",
  "difficulty": "medium",
  "audioMetrics": {
    "wpm": 120,
    "avgPauseMs": 300,
    "fillerCount": 3,
    "pitchVariance": "medium"
  }
}
```

**Response:**
```json
{
  "contentScore": 8,
  "confidenceScore": 9,
  "overallScore": 8,
  "strengths": [
    "Mentioned consistent hashing",
    "Discussed trade-offs between consistency models",
    "Addressed failure scenarios"
  ],
  "gaps": [
    "Could elaborate on specific cache eviction strategies",
    "Missing discussion of cache invalidation patterns"
  ],
  "reasoning": "Strong technical answer demonstrating solid understanding...",
  "confidence": {
    "level": "high",
    "observations": [
      "Steady speaking pace",
      "Minimal filler words"
    ],
    "tips": [
      "Continue maintaining clear articulation",
      "Consider pausing slightly before complex concepts"
    ]
  },
  "skillUpdate": {
    "topicId": "algorithms",
    "previousScore": 0,
    "newScore": 8,
    "attempts": 1,
    "improvement": 8
  }
}
```

### 3. Submit Answer (Minimal - without userId/topicId)

```bash
POST http://localhost:5000/api/interview/answer
Content-Type: application/json

{
  "domain": "Software Engineering",
  "role": "Backend Engineer",
  "question": "Explain the difference between REST and GraphQL.",
  "answerText": "REST uses multiple endpoints and HTTP methods, while GraphQL uses a single endpoint with queries. REST can lead to over-fetching, while GraphQL allows clients to request exactly what they need.",
  "audioMetrics": {
    "wpm": 110,
    "avgPauseMs": 400,
    "fillerCount": 5,
    "pitchVariance": "low"
  }
}
```

**Note:** If `audioMetrics` is not provided, default values will be used.

