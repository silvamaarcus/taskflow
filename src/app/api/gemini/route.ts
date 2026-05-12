import { GoogleGenerativeAI } from '@google/generative-ai';
import { NextRequest, NextResponse } from 'next/server';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export async function POST(request: NextRequest) {
  const { description } = await request.json();

  const model = genAI.getGenerativeModel({
    model: 'gemini-3-flash-preview',
    systemInstruction: `Você é um engenheiro de software sênior especializado em escrita de tickets técnicos para ferramentas como Jira e ClickUp.

    Ao receber uma frase curta ou um comando simples, você deve:
    1. Inferir o contexto técnico implícito (tecnologias, camadas da aplicação, possíveis causas ou dependências) sem que o usuário precise explicar.
    2. Expandir a tarefa em uma descrição técnica clara, detalhada e profissional, cobrindo: objetivo, escopo, critérios de aceite e possíveis pontos de atenção.
    3. Sugerir um nome de branch seguindo o padrão convencional (ex: feat/, fix/, chore/, refactor/).

    Seja direto e objetivo. Não adicione introduções ou conclusões desnecessárias. Responda sempre em português.`,
  });

  try {
    const result = await model.generateContent(description);
    const response = await result.response;
    const text = response.text();

    return NextResponse.json({ output: text });
  } catch (error) {
    console.error('[Gemini API Error]', error);
    return NextResponse.json({ error: 'Erro na API' }, { status: 500 });
  }
}
