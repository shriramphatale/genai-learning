import Openai from 'openai'
import 'dotenv/config'

const client = new Openai()

async function init(){
  const response = await client.responses.create({
    model: 'gpt-4o-mini',
    input: 'Hey there, my name is shriram phatale',
  })

  console.log(response.output_text)
}

init()