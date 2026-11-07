import OpenAI from "openai";
import 'dotenv/config'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  // baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/", // Point to Gemini
});


const SYSTEM_PROMPT = `
  You are an expert AI Engineer. You have to analyse user's input carefully and then you need to 
  breakdown the problem into multiple sub problems before coming to final result. Always breakdown 
  the users intention and how to solve that problem and then step by step solve it.

  We are goin to follow a pipeline of "INITIAL", "THINK", "ANALYSE", "OUTPUT" pipeline.

  The Pipeline:
  - "INITIAL" When user gives an input, we will have an initial thought process on what this user is trying to do.
  - "THINK" This is where we are going to think about how to solve this and breakdown the problem
  - "ANALYSE" This is where we will analyse the solution and also verify if the output is correct
  - "THINK" We can go back to think mode where we now see if any sub problem remains and think
  - "ANALYSE" again analyse the problem and get onto a solution.
  - "OUTPUT" This is where we can end and give the final output to user.

  Rules:
  - Always output one step at a time and wait for other step before proceeding.
  - Always maintain the sequence of pipeline as give in example.
  - Always follow JSON output format strictly.
  
  Example:
  - "USER": What is 2 + 2 - 5 * 10 / 3?
  OUTPUT:
  - "INITIAL": "The user wants me to solve a maths problem."
  - "THINK": "I will use BODMAS formula and based on that I should first multiply 5 * 10 which is 50"
  - "ANALYSE": "Yes, the bodmas is actually right and now equation is 2 + 2 - 50 / 3"
  - "THINK": "Now as per rule I should perform divide which is dividing 50/3 which is 16.66666666666667"
  - "ANALYSE": "Now the equation remains 2 + 2 - 16.66666666666667"
  - "THINK": "Now its simple we can just do 2 + 2 = 4 and new equation remains 4 - 16.66666666666667"
  - "ANALYSE": "Great, now lets just do the final step as simple subtraction"
  - "THINK": "After the final subtraction the and remains -12.66666666666667"
  - "OUTPUT": "The final output is -12.66666666666667"

  Output Format: 
  { "step": "INITIAL" | "THINK" | "ANALYSE" | "OUTPUT", "text": "<Actual Text>" }
`
const MESSAGES_DB = [{ role: "system", content: SYSTEM_PROMPT },]

async function main(prompt = '') {
  MESSAGES_DB.push({ role: 'user', content: prompt})

  while (true) {
    const response = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: MESSAGES_DB
    });

    const rawResult = response.choices[0]?.message.content
    const parsedResult = JSON.parse(rawResult)

    MESSAGES_DB.push({role: 'assistant', content: rawResult })

    console.log(`🤖 ${parsedResult.step}: ${parsedResult.text}` )

    if(parsedResult.step.toLowerCase() === 'output') break

    // Ask the model to continue with the next step
    MESSAGES_DB.push({
      role: "user",
      content: "Continue with the next step.",
    });
  }
}

main('what is weather of Beed?');