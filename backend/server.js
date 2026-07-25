require("dotenv").config();

const express = require("express");
const cors = require("cors");
const Groq = require("groq-sdk");

const app = express();

app.use(cors());
app.use(express.json());

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY
});

app.post("/review", async (req, res) => {

    try {

        const { language, code } = req.body;

      const prompt = `
You are an expert software engineer and code reviewer.

Review the following ${language} code.

Return your response in proper Markdown using these sections:

# Code Summary
Provide a short summary of what the code does.

# Errors/Bugs
List every bug with bullet points.

# Best Practices
Mention coding standards and improvements.

# Optimization Suggestions
Suggest performance and readability improvements.

# Time Complexity
Mention the time complexity if applicable.

# Space Complexity
Mention the space complexity if applicable.

# Security Issues
Mention any security or input validation concerns.

# Improved Code
Provide a corrected and optimized version inside a markdown code block.

Code:

${code}
`;

        const response = await groq.chat.completions.create({

            model: "llama-3.3-70b-versatile",

            messages: [
                {
                    role: "user",
                    content: prompt
                }
            ]

        });

        res.json({

            success: true,

            review: response.choices[0].message.content

        });

    } catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: "Something went wrong."

        });

    }

});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {

    console.log(`Server running on port ${PORT}`);

});