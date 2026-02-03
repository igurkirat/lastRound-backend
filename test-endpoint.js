// Quick test script for the /api/interview/answer endpoint
// Run: node test-endpoint.js (make sure server is running first)

const testPayload = {
  userId: "test-user-123",
  topicId: "algorithms",
  domain: "Software Engineering",
  role: "Backend Engineer",
  question: "How would you design a distributed cache system?",
  expectedSignals: [
    "Understanding of caching strategies",
    "Knowledge of consistency models",
    "Trade-off analysis"
  ],
  answerText: "I would use a distributed hash table approach with consistent hashing. Each node would be responsible for a range of keys. For consistency, I'd implement a write-through cache with eventual consistency for reads.",
  difficulty: "medium",
  audioMetrics: {
    wpm: 120,
    avgPauseMs: 300,
    fillerCount: 3,
    pitchVariance: "medium"
  }
};

async function testEndpoint() {
  try {
    const response = await fetch("http://localhost:5000/api/interview/answer", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(testPayload)
    });

    const data = await response.json();
    
    console.log("Status:", response.status);
    console.log("Response:", JSON.stringify(data, null, 2));
    
    if (response.ok) {
      console.log("\n✅ Endpoint test PASSED");
      console.log("\nKey fields in response:");
      console.log("- contentScore:", data.contentScore);
      console.log("- confidenceScore:", data.confidenceScore);
      console.log("- overallScore:", data.overallScore);
      console.log("- skillUpdate:", data.skillUpdate ? "✅ Present" : "❌ Missing");
    } else {
      console.log("\n❌ Endpoint test FAILED");
    }
  } catch (error) {
    console.error("Error:", error.message);
    console.log("\n⚠️  Make sure the server is running: npm start");
  }
}

testEndpoint();

