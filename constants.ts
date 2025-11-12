
import { Post, Question } from './types';

export const POSTS: Post[] = [
  {
    id: 1,
    text: "URGENTE: Cientistas descobrem que comer casca de banana três vezes ao dia cura a miopia em apenas uma semana! As grandes farmacêuticas não querem que saibas disto. Partilha rápido!",
  },
  {
    id: 2,
    text: "Análise política: Um estudo recente da Universidade de Estudos Sociais mostra que 78% dos cidadãos apoiam a nova proposta de lei para o transporte público. O relatório completo está disponível no site da universidade.",
  },
  {
    id: 3,
    text: "Vejam o que esta empresa fez a este pobre animal! É um ultraje! Eles não têm coração! Assinem a petição para os fechar de vez, não podemos deixar isto acontecer!",
  },
  {
    id: 4,
    text: "Atenção a todos os pais: foi avistada uma carrinha branca suspeita perto das escolas da zona norte. A polícia já foi alertada. Mantenham os vossos filhos em segurança.",
  },
];

export const QUESTIONS: Question[] = [
  {
    id: 'q1',
    key: 'author',
    text: 'O autor da publicação é claramente identificável e parece credível?',
  },
  {
    id: 'q2',
    key: 'source',
    text: 'A informação tem uma fonte original (um estudo, um artigo, um site oficial) que é mencionada e parece fiável?',
  },
  {
    id: 'q3',
    key: 'date',
    text: 'A publicação tem uma data? A informação parece ser recente e relevante para o dia de hoje?',
  },
  {
    id: 'q4',
    key: 'emotion',
    text: 'A publicação provoca em ti uma reação emocional forte (raiva, medo, euforia)?',
  },
];
