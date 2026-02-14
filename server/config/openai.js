const OpenAI = require("openai");

if(!process.env.OPENAI_API_KEY)
{
    throw new Error("OPENAI_API_KEY ia missing in .env file");
}

const openai = new OpenAI({
    apikey: process.env.OPENAI_API_KEY,
});

module.exports = openai;