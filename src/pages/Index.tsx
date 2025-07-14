import { useState } from 'react';
import { LandingPage } from '@/components/LandingPage';
import { QuestionPage } from '@/components/QuestionPage';
import { ResultsPage } from '@/components/ResultsPage';
import { questions } from '@/data/questions';
import { generateRecommendations } from '@/utils/recommendationEngine';
import { UserAnswers, Recommendation } from '@/types/questionnaire';

const Index = () => {
  const [currentScreen, setCurrentScreen] = useState<'landing' | 'questions' | 'results'>('landing');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [userAnswers, setUserAnswers] = useState<UserAnswers>({});
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);

  const handleStart = () => {
    setCurrentScreen('questions');
    setCurrentQuestion(0);
    setUserAnswers({});
  };

  const handleAnswerSelect = (questionId: number, answerIndex: number) => {
    setUserAnswers(prev => ({
      ...prev,
      [questionId]: answerIndex
    }));
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      const recs = generateRecommendations(userAnswers);
      setRecommendations(recs);
      setCurrentScreen('results');
    }
  };

  const handleBack = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
    }
  };

  const handleStartOver = () => {
    setCurrentScreen('landing');
    setCurrentQuestion(0);
    setUserAnswers({});
    setRecommendations([]);
  };

  if (currentScreen === 'landing') {
    return <LandingPage onStart={handleStart} />;
  }

  if (currentScreen === 'questions') {
    return (
      <QuestionPage
        questions={questions}
        currentQuestion={currentQuestion}
        userAnswers={userAnswers}
        onAnswerSelect={handleAnswerSelect}
        onNext={handleNext}
        onBack={handleBack}
      />
    );
  }

  if (currentScreen === 'results') {
    return (
      <ResultsPage
        recommendations={recommendations}
        onStartOver={handleStartOver}
      />
    );
  }

  return null;
};

export default Index;