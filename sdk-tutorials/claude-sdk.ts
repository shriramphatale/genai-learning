import {Anthropic} from '@anthropic-ai/sdk'

const client = new Anthropic({
  apiKey: process.env["ANTHROPIC_API_KEY"] // This is the default and can be omitted
})

async function init(){
  const response = await client.messages.create({
    max_tokens: 1024,
    messages: [{ role: "user", content: "Hello, Claude" }],
    model: "claude-opus-5-5"
  })

  for(const block of response.content){
    if(block.type === 'text'){
      console.log(block.text)
    }
  }
} 