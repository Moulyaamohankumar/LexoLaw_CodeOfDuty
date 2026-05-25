// const { GoogleGenerativeAI } = require("@google/generative-ai");
// require("dotenv").config();

// const genAI = new GoogleGenerativeAI(process.env.API_KEY);
// const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

// async function generateResponse(prompt) {
//   try {
//     const result = await model.generateContent(prompt);
//     const response = await result.response;
//     console.log(response.text())
//     return response.text(); // Return the generated text
//   } catch (error) {
//     console.error("Error generating response:", error);
//     return "Sorry, an error occurred while processing your request.";
//   }
// }

// module.exports = generateResponse;

const { GoogleGenerativeAI } = require("@google/generative-ai");
const { config } = require("dotenv");
require("dotenv").config({path:'./src/Config/.env'}); 


const genAI = new GoogleGenerativeAI(process.env.API_KEY);
// Use a lighter/faster Gemini model to reduce latency
const model = genAI.getGenerativeModel({ model: "models/gemini-2.5-flash-lite" });

const generateContent = async (prompt) => {
	try {
		const start = Date.now();
		// Request shorter, faster responses: lower temperature and limit tokens
		// The SDK accepts either a simple string or an options object; try the options form for controls.
		const result = await model.generateContent({
			prompt,
			temperature: 0.2,
			maxOutputTokens: 256,
		});

		const elapsed = Date.now() - start;
		console.log(`AI generation took ${elapsed}ms`);

		return result.response.text();
	} catch (err) {
		// Fallback: try plain string call if options form isn't supported
		try {
			const start = Date.now();
			const result = await model.generateContent(prompt);
			const elapsed = Date.now() - start;
			console.log(`AI generation (fallback) took ${elapsed}ms`);
			return result.response.text();
		} catch (error) {
			console.error("generateContent failed:", error);
			throw error;
		}
	}
};



module.exports=generateContent