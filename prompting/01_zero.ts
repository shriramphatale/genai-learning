import { GoogleGenAI } from '@google/genai'
import 'dotenv/config'

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY!
})

async function main(){
  const result = await ai.interactions.create({
    model:'gemini-3.1-flash-lite',
    input:'What is 2+2'
  })

  console.log('Ans from Gemini Api: ', result.output_text)
} 

main()