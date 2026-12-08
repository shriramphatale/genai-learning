import { OpenAIEmbeddings } from '@langchain/openai'
import { QdrantVectorStore } from '@langchain/qdrant'
import { OpenAI } from 'openai'
import 'dotenv/config'

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
})

async function query(userQuery: string){
  // Convert user Query to vector embeddings
  // Initialize embedding model
  const embeddings = new OpenAIEmbeddings({
    model: 'text-embedding-3-small',
    apiKey: process.env.OPENAI_API_KEY
  });

  // Initialize Vector Store
  const vectorStore = await QdrantVectorStore.fromExistingCollection(
    embeddings,
    {
      url: 'http://localhost:6333/',
      collectionName: 'RAG-pipline'
    }
  );

  // Get similar vectors and chunks
  const vectorRetriver =  vectorStore.asRetriever({k: 5});
  const results = await vectorRetriver.invoke(userQuery);

  const SYSTEM_PROMPT = `
    You are an expert in answering user query based on the provided context about document.
    Do not answer anything beyond what is not provided.
    Always also answer the user in short and tell on which page number that content is available and also name of the book

    User Documents: 
    ${results.map(e => JSON.stringify({bookName: e.metadata.source, pageContent: e.pageContent, pageNumber: e.metadata.loc.pageNumber})).join('\n\n')}
  `;

  const llmResponse = await client.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [
      { role: 'system', content: SYSTEM_PROMPT },
      { role: 'user', content: userQuery}
    ]
  });

  console.log(llmResponse.choices[0]?.message.content);
}

query('what is binary search tree?')