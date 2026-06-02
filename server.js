import OpenAI from "openai";
const client = new OpenAI();
client.apiKey = '';


import express from 'express';
import connection from './db.js';


const app = express();
const PORT = process.env.PORT || 3000;
const COLLECTION = 'respostas';


function chatGptResponse(question, answer) {
    return client.responses.create({
        model: "gpt-5",
        input: `${question}: ${answer} | A partir dessa pergunta e resposta, crie um json com 4 métricas. Cada metrica deve ter uma nota de 0 a 10. Use como base, este padrão para gerar o resultado do JSON: 
        {
    "sentimento_geral": {
      "classificacao": "",
      "score": 
    },
    "qualidade_servico": {
      "classificacao": "",
      "score": 
    },
    "estabilidade_conexao": {
      "classificacao": "",
      "score": 
    },
    "infraestrutura_rede": {
      "classificacao": "",
      "score": 
    },
    "media_geral": {
      "classificacao": "",
      "score": 
    }
  }`
    });
}

app.get('/respostas', async (req, res) => {

  const db = await connection.getDb();
  const docs = await db.collection(COLLECTION).find({}).toArray();

  // await Promise.all(docs.map(async (doc) => {
  //   doc.metricas = await chatGptResponse(doc.question, doc.answer);
  //   let responseChatgpt = JSON.parse(doc.metricas.output_text);

  //   await db.collection(COLLECTION).updateOne({ _id: doc._id }, { $set: { metricas: responseChatgpt } }); 
    

  // }));
  res.json({ total: docs.length, dados: docs });
});

app.get('/media-geral', async (req, res) => {

  const db = await connection.getDb();
  const docs = await db.collection(COLLECTION).find({}).toArray();

  res.json(docs);
});








app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});

