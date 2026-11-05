import {GoogleGenAI} from '@google/genai'
import 'dotenv/config'

const ai = new GoogleGenAI({apiKey: process.env.GEMINI_API_KEY!})

const response = await ai.interactions.create({
  model:'gemini-3.5-flash',
  input:'Hello, how are you'
})

console.log(response.output_text)