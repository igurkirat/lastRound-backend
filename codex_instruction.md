# Codex Instructions – LastRound Backend

## What this project is
This is a domain-agnostic AI evaluation engine.
It is NOT a hardcoded interview-prep app.
Interviews are only one use case of the evaluation engine.

## Architecture rules (DO NOT BREAK)
- Routes → Controllers → Services → Domain
- Controllers are thin (no business logic)
- Services contain all logic
- No hardcoded domains, topics, or roles in logic
- Topics, rubrics, and questions are data-driven or AI-generated

## Current state
DONE:
- Backend skeleton
- AI-based question generation
- Answer evaluation pipeline
- Content scoring via LLM
- Confidence scoring via audio metrics
- Skill-level output (fuzzy bands)

NOT DONE:
- Interview session management
- Multi-question sequencing
- Persistence (DB or in-memory)
- Audio metrics extraction
- Frontend

## How to extend this project
- Add new capabilities via services
- Do NOT mix question generation with evaluation
- Do NOT introduce static interview logic
- Always keep domain-agnostic behavior

## Preferred coding style
- Explicit over clever
- Small functions
- Clear naming
- Defensive error handling
