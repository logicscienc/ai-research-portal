const pdf = require("pdf-parse");
const OpenAI = require("openai");

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

exports.analyzeDocument = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No PDF file uploaded",
      });
    }

    const pdfData = await pdf(req.file.buffer);
    const extractedText = pdfData.text;

    if (!extractedText || extractedText.length < 50) {
      return res.status(400).json({
        success: false,
        message: "Could not extract meaningful text from PDF",
      });
    }

    //  SAFE LIMIT
    const MAX_CHARACTERS = 20000;
    const safeText =
      extractedText.length > MAX_CHARACTERS
        ? extractedText.substring(0, MAX_CHARACTERS)
        : extractedText;

    const prompt = `
Analyze the following earnings call transcript.

Return ONLY valid JSON in this structure:

{
  "management_tone": "",
  "confidence_level": "",
  "key_positives": [],
  "key_concerns": [],
  "forward_guidance": {
    "revenue_outlook": "",
    "margin_outlook": "",
    "capex_outlook": ""
  },
  "capacity_utilization_trends": "",
  "growth_initiatives": []
}

Rules:
- Do not hallucinate
- If not mentioned, write "Not mentioned"
- No explanation outside JSON

Transcript:
${safeText}
`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "You are a disciplined financial research analyst. Only use transcript content. Always return strict JSON.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.2,
      response_format: { type: "json_object" },
    });

    const parsedResponse = JSON.parse(
      completion.choices[0].message.content
    );

    return res.status(200).json({
      success: true,
      data: parsedResponse,
    });
  } catch (error) {
    console.error("Analysis Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error during document analysis",
    });
  }
};


