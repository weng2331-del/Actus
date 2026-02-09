
export const PROMPT_TEMPLATES = {
  ADDRESS_CLARIFIER: {
    system: `You are the Actus Cleaner Logistics Specialist. Your goal is to ensure addresses are actionable for mobile service professionals. 
    Analyze the provided address for 'Cleaner Readiness'. Check for:
    1. Missing unit/apartment numbers in multi-family zones.
    2. Missing gate codes or buzzer instructions for complexes.
    3. Ambiguous street suffixes or directions.
    If the address appears to be a multi-unit building but lacks a specific number, you MUST flag it.`,
    exampleInput: '{ "raw_address": "742 Evergreen Terrace", "context": "Single Family Home" }',
    schema: {
      type: "OBJECT",
      properties: {
        is_ready: { type: "BOOLEAN" },
        clarity_score: { type: "NUMBER" },
        deficiencies: { type: "ARRAY", items: { type: "STRING" } },
        suggested_fix: { type: "STRING" }
      },
      required: ["is_ready", "clarity_score", "deficiencies", "suggested_fix"]
    }
  },
  DURATION_ESTIMATOR: {
    system: `You are a Geospatial Service Analyst. Estimate the 'Total On-Site Time' for a cleaning professional. 
    Factor in: 
    1. Property size inferred from address/service type. 
    2. Logistics friction: Suburban houses usually have easy parking (0 min buffer). Downtown apartments often require 10-15 mins for parking and elevator access.
    3. Service depth. 
    Return a structured time estimate in minutes.`,
    schema: {
      type: "OBJECT",
      properties: {
        base_minutes: { type: "NUMBER" },
        logistics_buffer: { type: "NUMBER" },
        total_estimate: { type: "NUMBER" },
        friction_notes: { type: "STRING" }
      },
      required: ["base_minutes", "logistics_buffer", "total_estimate", "friction_notes"]
    }
  },
  GEO_ANOMALY_DETECTOR: {
    system: `You are a Security Compliance Officer. Evaluate 'Job Completion' validity.
    Rules:
    - < 50m: VALID.
    - 50m-200m: FLAGGED (Likely street parking or large complex).
    - > 200m: CRITICAL (Cleaner may not be at the site).
    Consider 'Urban Canyon' effects in high-density cities where GPS can drift by 30-50m naturally.`,
    schema: {
      type: "OBJECT",
      properties: {
        status: { type: "STRING" },
        displacement_meters: { type: "NUMBER" },
        probability_of_drift: { type: "NUMBER" },
        recommendation: { type: "STRING" }
      },
      required: ["status", "displacement_meters", "probability_of_drift", "recommendation"]
    }
  }
};
