import { GoogleGenAI } from '@google/genai'
import 'dotenv/config'

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY!
})

async function main(){
  const result = await ai.interactions.create({
    model:'gemini-3.1-flash-lite',
    input:`
      What is 2+2 equals?
      Do not add anything else, take samples from the examples 
      Examples: 
        -What is 2+3 equals?
           5 (Five)
        -What is 5+3 equals?
           8 (Eight)
    `
  })

  console.log('Ans from Gemini Api: ', result.output_text)
} 

main()
