import { ArrowRight, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Question, UserAnswers } from '@/types/questionnaire';

interface QuestionPageProps {
  questions: Question[];
  currentQuestion: number;
  userAnswers: UserAnswers;
  onAnswerSelect: (questionId: number, answerIndex: number) => void;
  onNext: () => void;
  onBack: () => void;
}

export const QuestionPage = ({ 
  questions, 
  currentQuestion, 
  userAnswers, 
  onAnswerSelect, 
  onNext, 
  onBack 
}: QuestionPageProps) => {
  const currentQuestionData = questions[currentQuestion];
  const selectedAnswer = userAnswers[currentQuestionData?.id];

  return (
    <div className="min-h-screen bg-black text-white p-4">
      <div className="max-w-2xl mx-auto py-8">
        {/* Progress bar */}
        <div className="mb-8">
          <div className="flex justify-between text-sm text-gray-400 mb-2">
            <span>Question {currentQuestion + 1} of {questions.length}</span>
            <span>{Math.round(((currentQuestion + 1) / questions.length) * 100)}%</span>
          </div>
          <div className="w-full bg-gray-800 rounded-full h-2">
            <div 
              className="bg-[#00dc82] h-2 rounded-full transition-all duration-300"
              style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
            />
          </div>
        </div>

        <Card className="bg-gray-900 border-gray-800 p-8">
          <h2 className="text-2xl font-bold mb-8 text-white">
            {currentQuestionData.question}
          </h2>
          
          <div className="space-y-4 mb-8">
            {currentQuestionData.options.map((option, index) => (
              <label 
                key={index}
                className={`flex items-center p-4 rounded-lg border-2 cursor-pointer transition-all duration-200 hover:bg-gray-800 ${
                  selectedAnswer === index 
                    ? 'border-[#00dc82] bg-[#00dc82]/10' 
                    : 'border-gray-700'
                }`}
              >
                <input
                  type="radio"
                  name={`question-${currentQuestionData.id}`}
                  value={index}
                  checked={selectedAnswer === index}
                  onChange={() => onAnswerSelect(currentQuestionData.id, index)}
                  className="sr-only"
                />
                <div className={`w-4 h-4 rounded-full border-2 mr-4 flex items-center justify-center ${
                  selectedAnswer === index 
                    ? 'border-[#00dc82] bg-[#00dc82]' 
                    : 'border-gray-400'
                }`}>
                  {selectedAnswer === index && (
                    <div className="w-2 h-2 rounded-full bg-white" />
                  )}
                </div>
                <span className="text-white">{option}</span>
              </label>
            ))}
          </div>

          <div className="flex justify-between">
            <Button
              onClick={onBack}
              disabled={currentQuestion === 0}
              variant="outline"
              className={`
      bg-black text-white border border-[#00dc82] 
      hover:bg-[#00dc82] hover:text-white 
      disabled:opacity-50 disabled:cursor-not-allowed
      transition-all duration-200 rounded-lg px-6 py-2
    `}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            
            <Button
              onClick={onNext}
              disabled={selectedAnswer === undefined}
              className="bg-[#00dc82] hover:bg-[#00dc82]/90 text-white disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {currentQuestion === questions.length - 1 ? 'Get Results' : 'Next'}
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};