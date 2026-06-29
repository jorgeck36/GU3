/**
 * GrowUp v2 — ai.js
 * AI Coach interface. Swap mockResponse() for a real API call.
 * Architecture supports: Claude API, OpenAI, Gemini.
 */

"use strict";

/* ================================================================
   CONFIG — set your preferred provider here
   ================================================================ */
const AI_CONFIG = {
  provider: "mock",      // "mock" | "claude" | "openai" | "gemini"
  model: "claude-sonnet-4-6",
  endpoint: "https://api.anthropic.com/v1/messages",
  apiKey: "",            // Set via env / build process — never hardcode
  systemPrompt: `Je bent GrowUp Coach, een persoonlijke carrière- en ontwikkelcoach.
Je helpt de gebruiker groeien in hun carrière op basis van hun profiel.
Antwoord altijd in het Nederlands. Wees concreet, motiverend en kort (max 3-4 zinnen tenzij gevraagd om meer).
Gebruik <strong> tags voor nadruk.`,
};

/* ================================================================
   MAIN FUNCTION — call this anywhere
   ================================================================ */
async function askCoach(question, userContext = {}) {
  if (AI_CONFIG.provider === "mock") {
    return mockResponse(question);
  }

  if (AI_CONFIG.provider === "claude") {
    return await askClaude(question, userContext);
  }

  if (AI_CONFIG.provider === "openai") {
    return await askOpenAI(question, userContext);
  }

  return mockResponse(question);
}

/* ================================================================
   MOCK (no API key required)
   ================================================================ */
function mockResponse(question) {
  const q = question.toLowerCase();

  if (q.includes("cursus") || q.includes("eerste") || q.includes("starten") || q.includes("begin")) {
    return aiResponses.cursus;
  }
  if (q.includes("matchscore") || q.includes("match") || q.includes("score") || q.includes("kans")) {
    return aiResponses.matchscore;
  }
  if (q.includes("sterk") || q.includes("goed") || q.includes("kwaliteit") || q.includes("voordeel")) {
    return aiResponses.sterke;
  }
  if (q.includes("lang") || q.includes("tijdlijn") || q.includes("maand") || q.includes("wanneer") || q.includes("duur")) {
    return aiResponses.tijdlijn;
  }

  return aiResponses.default;
}

/* ================================================================
   CLAUDE API (Anthropic)
   ================================================================ */
async function askClaude(question, userContext) {
  const contextStr = buildContextString(userContext);

  const response = await fetch(AI_CONFIG.endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": AI_CONFIG.apiKey,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: AI_CONFIG.model,
      max_tokens: 400,
      system: AI_CONFIG.systemPrompt + "\n\nGebruikersprofiel:\n" + contextStr,
      messages: [{ role: "user", content: question }],
    }),
  });

  if (!response.ok) throw new Error(`Claude API error: ${response.status}`);
  const data = await response.json();
  return data.content?.[0]?.text ?? "Er ging iets mis. Probeer het opnieuw.";
}

/* ================================================================
   OPENAI API (GPT-4o etc.)
   ================================================================ */
async function askOpenAI(question, userContext) {
  const contextStr = buildContextString(userContext);

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${AI_CONFIG.apiKey}`,
    },
    body: JSON.stringify({
      model: "gpt-4o",
      max_tokens: 400,
      messages: [
        { role: "system", content: AI_CONFIG.systemPrompt + "\n\n" + contextStr },
        { role: "user",   content: question },
      ],
    }),
  });

  if (!response.ok) throw new Error(`OpenAI API error: ${response.status}`);
  const data = await response.json();
  return data.choices?.[0]?.message?.content ?? "Er ging iets mis.";
}

/* ================================================================
   CONTEXT BUILDER
   ================================================================ */
function buildContextString(u = user) {
  return `
Naam: ${u.fullName}, ${u.age} jaar, ${u.city}
Opleiding: ${u.education.map(e => e.name + " (" + e.institution + ")").join(", ")}
Werkervaring: ${u.workExperience.map(w => w.title + " @ " + w.company).join(", ")}
Interesses: ${u.interests.slice(0, 6).join(", ")}
Ontwikkeldoelen: ${u.goals.map(g => g.title + " (" + g.readiness + "% gereed)").join(", ")}
Sterkste competenties: ${u.competencies.filter(c => c.current >= 7).map(c => c.name).join(", ")}
Te ontwikkelen: ${u.competencies.filter(c => c.desired - c.current >= 4).map(c => c.name).join(", ")}
  `.trim();
}
