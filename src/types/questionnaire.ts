export interface Question {
  id: number;
  question: string;
  options: string[];
}

export interface UserAnswers {
  [key: number]: number;
}

export interface Recommendation {
  name: string;
  icon: string;
  description: string;
  detailedDescription: string;
  idealUseCase: string;
  additionalInsights: string;
  pros: string[];
  cons: string[];
  isPrimary: boolean;
}