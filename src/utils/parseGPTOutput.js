// src/utils/parseGPTOutput.js

/**
 * Extracts and parses the JSON block from GPT output.
 * GPT sometimes returns a mix of text + JSON, so this
 * function isolates the JSON part and safely parses it.
 */

export function parseGPTOutput(rawResponse) {
    if (!rawResponse || typeof rawResponse !== "string") return null;

    try {
        // Look for JSON-like structure in the GPT response
        const jsonMatch = rawResponse.match(/\{[\s\S]*\}/);
        const jsonString = jsonMatch ? jsonMatch[0] : null;

        if (!jsonString) {
            console.warn("No JSON detected in GPT output");
            return null;
        }

        // Try parsing JSON
        const parsed = JSON.parse(jsonString);

        // Validate required fields
        if (!parsed.career_paths || !parsed.bottom_line) {
            console.warn("Unexpected JSON structure:", parsed);
            return null;
        }

        return parsed;
    } catch (error) {
        console.error("Error parsing GPT output:", error);
        return null;
    }
}
