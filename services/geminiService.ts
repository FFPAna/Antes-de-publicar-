
import { GoogleGenAI, Type } from "@google/genai";
import { Post, Answers, RecommendationType } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

export const generateRecommendationExplanation = async (
    post: Post,
    answers: Answers,
    recommendationType: RecommendationType
): Promise<string> => {
    
    const answerToString = (value: boolean | null) => (value === null ? 'Não respondido' : value ? 'Sim' : 'Não');

    const prompt = `
        És um especialista em literacia mediática e verificação de factos, a escrever em português europeu. 
        Um utilizador está a avaliar a seguinte publicação: "${post.text}".

        A avaliação do utilizador foi:
        - Autor identificável e credível: ${answerToString(answers.author)}
        - Fonte clara e fiável: ${answerToString(answers.source)}
        - Data recente e relevante: ${answerToString(answers.date)}
        - Provoca uma reação emocional forte: ${answerToString(answers.emotion)}

        A recomendação final dada ao utilizador é: "${recommendationType}".

        A tua tarefa é escrever uma explicação concisa, em exatamente duas frases, para esta recomendação, adaptada às respostas do utilizador. O tom deve ser útil, educativo e incentivar o pensamento crítico.

        Devolve a resposta como um objeto JSON com uma única chave "explanation" contendo a string da explicação.
    `;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        explanation: { type: Type.STRING },
                    },
                    required: ["explanation"],
                },
            },
        });
        
        const jsonText = response.text.trim();
        const result = JSON.parse(jsonText);
        
        return result.explanation || "Não foi possível gerar uma explicação. Por favor, analise as suas respostas com cuidado.";

    } catch (error) {
        console.error("Error calling Gemini API:", error);
        return "Ocorreu um erro ao gerar a recomendação. Tente novamente.";
    }
};
