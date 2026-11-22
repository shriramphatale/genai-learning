import {GoogleGenAI} from '@google/genai'
import 'dotenv/config'

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
})

async function init() {
  const response = await ai.models.generateContent({
    model: 'gemini-3.1-flash-lite',
    contents: 'Hey there, my name is shriram'
  })

  console.log(response.text)
}

init()