import { Question } from '@/types/questionnaire';

export const questions: Question[] = [
  {
    id: 1,
    question: "Who are your learners?",
    options: [
      "Entry-level employees",
      "Experienced professionals", 
      "Managers/Leaders",
      "Mixed audience"
    ]
  },
  {
    id: 2,
    question: "How complex is the subject matter?",
    options: [
      "Simple",
      "Moderate",
      "Complex",
      "Technical"
    ]
  },
  {
    id: 3,
    question: "What is your timeline for delivery?",
    options: [
      "Urgent",
      "Short",
      "Medium",
      "Long"
    ]
  },
  {
    id: 4,
    question: "What level of interactivity do you need?",
    options: [
      "Low",
      "Medium",
      "High",
      "Immersive"
    ]
  },
  {
    id: 5,
    question: "What is the scale of your training need?",
    options: [
      "Small",
      "Medium",
      "Large",
      "Enterprise-wide"
    ]
  }
];