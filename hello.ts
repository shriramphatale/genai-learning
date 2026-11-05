import {OpenAI} from 'openai'
import 'dotenv/config'

const client = new OpenAI({
  apiKey:process.env.OPENAI_API_KEY
})

client.chat.completions.create({
  model:'gpt-4o',
  messages: [{role: 'user', content: 'Hello how are you'}], 
})
.then((res) => {
  console.log(res.choices[0]?.message.content)
})