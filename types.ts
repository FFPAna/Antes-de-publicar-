
export interface Post {
  id: number;
  text: string;
}

export interface Answers {
  author: boolean | null;
  source: boolean | null;
  date: boolean | null;
  emotion: boolean | null;
}

export interface Question {
  id: string;
  key: keyof Answers;
  text: string;
}

export enum RecommendationType {
  ShareCarefully = 'Partilhar com cuidado',
  DoNotShare = 'Não partilhar',
  SeemsReliable = 'Parece fiável mas verifica mais',
}

export interface Recommendation {
    type: RecommendationType;
    explanation: string;
}
