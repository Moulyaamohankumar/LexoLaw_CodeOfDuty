const { Router } = require('express');
const generateContent = require('../gemini/gemini'); 

const askrouter = Router();
askrouter.get('/', (req, res) => {
    console.log("hello");
    res.send('ask router is up');
});

askrouter.post('/', async (req, res) => {
    
    const  agreementText  = req.body.prompt;
     console.log(agreementText)
   
    if (!agreementText ){
        return res.status(400).json({ error: "Prompt is required" });
    }

    try {
       
        const response = await generateContent(agreementText);
        res.send(response);

    } catch (error) {
        console.error("Error generating agreement:", error);
        // Provide a clearer client-facing message without leaking sensitive details
        res.status(502).json({ error: "AI service unavailable. Check server API key or quota." });
    }
});


module.exports = askrouter;

