import { PDFLoader } from '@langchain/community/document_loaders/fs/pdf'
import { OpenAIEmbeddings } from '@langchain/openai'
import { QdrantVectorStore } from '@langchain/qdrant'
import 'dotenv/config'

async function generateVectorEmbeddings(filePath: string) : Promise<void>{
  // Load the PDF content as document
  const loader = new PDFLoader(filePath)
  const documents = await loader.load();

  // Initialize embedding model
  const embeddings = new OpenAIEmbeddings({
    model: 'text-embedding-3-small',
    apiKey: process.env.OPENAI_API_KEY
  })

  // Initialize Vector Store
  const vectorStore = await QdrantVectorStore.fromExistingCollection(
    embeddings,
    {
      url: 'http://localhost:6333/',
      collectionName: 'RAG-pipline'
    }
  )

  await vectorStore.addDocuments(documents)

  console.log(`All the documents are indexed`)
}

generateVectorEmbeddings('dsa.pdf').catch((error: Error)=> {
  console.error('Error generating embeddings: ', error.message)
});