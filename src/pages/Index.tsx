
import { useState } from 'react';
import { ArrowRight, ArrowLeft, Target, BookOpen, Lightbulb, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

interface Question {
  id: number;
  question: string;
  options: string[];
}

interface UserAnswers {
  [key: number]: number;
}

interface Recommendation {
  name: string;
  icon: string;
  description: string;
  pros: string[];
  cons: string[];
  isPrimary: boolean;
}

const questions: Question[] = [
  {
    id: 1,
    question: "What is your primary learning goal?",
    options: [
      "To quickly gain a specific skill",
      "To solve a task instantly", 
      "To understand a full concept deeply",
      "To reinforce existing knowledge",
      "I'm not sure yet"
    ]
  },
  {
    id: 2,
    question: "What's your preferred learning style?",
    options: [
      "Visual (diagrams, charts, videos)",
      "Reading/Writing (text, notes, articles)",
      "Hands-on practice and experimentation",
      "Audio (podcasts, discussions)",
      "Mixed approach"
    ]
  },
  {
    id: 3,
    question: "How urgent is your learning need?",
    options: [
      "Immediate - I need it right now",
      "Within a few days",
      "Within a few weeks",
      "Long-term learning goal",
      "No specific timeline"
    ]
  },
  {
    id: 4,
    question: "How much time can you dedicate to learning?",
    options: [
      "5-10 minutes at a time",
      "30 minutes to 1 hour",
      "2-3 hours per session",
      "Full day workshops",
      "It varies depending on the topic"
    ]
  },
  {
    id: 5,
    question: "How do you prefer to receive learning content?",
    options: [
      "Mobile-friendly, bite-sized chunks",
      "Structured online courses",
      "In-person training sessions",
      "Quick reference materials",
      "Interactive workshops"
    ]
  }
];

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
      generateRecommendations();
      setCurrentScreen('results');
    }
  };

  const handleBack = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
    }
  };

  const generateRecommendations = () => {
    // Simple recommendation logic based on answers
    const answers = Object.values(userAnswers);
    const recs: Recommendation[] = [];

    // Logic for microlearning
    if (answers.includes(0) || answers.includes(4)) {
      recs.push({
        name: "Microlearning",
        icon: "🧠",
        description: "Short, focused learning sessions that fit into your busy schedule",
        pros: [
          "Quick and efficient learning",
          "Easy to fit into busy schedules",
          "High retention rates",
          "Mobile-friendly format"
        ],
        cons: [
          "May lack depth for complex topics",
          "Requires self-discipline"
        ],
        isPrimary: true
      });
    }

    // Logic for job aids
    if (answers.includes(1) || answers.includes(3)) {
      recs.push({
        name: "Job Aid",
        icon: "📄",
        description: "Quick reference materials for immediate task completion",
        pros: [
          "Instant access to information",
          "Perfect for task-specific help",
          "No lengthy training required",
          "Cost-effective solution"
        ],
        cons: [
          "Limited to specific tasks",
          "Doesn't build deep understanding"
        ],
        isPrimary: recs.length === 0
      });
    }

    // Default recommendation if none match
    if (recs.length === 0) {
      recs.push({
        name: "Blended Learning",
        icon: "🎯",
        description: "A combination of different learning methods tailored to your needs",
        pros: [
          "Flexible and adaptable",
          "Covers multiple learning styles",
          "Comprehensive approach",
          "Scalable solution"
        ],
        cons: [
          "May require more time investment",
          "Can be complex to implement"
        ],
        isPrimary: true
      });
    }

    setRecommendations(recs);
  };

  const handleStartOver = () => {
    setCurrentScreen('landing');
    setCurrentQuestion(0);
    setUserAnswers({});
    setRecommendations([]);
  };

  const currentQuestionData = questions[currentQuestion];
  const selectedAnswer = userAnswers[currentQuestionData?.id];

  if (currentScreen === 'landing') {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center p-4">
        <div className="max-w-2xl mx-auto text-center space-y-8">
          <div className="space-y-4">
            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              Find the Right Learning Solution for Your Needs
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Answer 5 quick questions to discover your ideal learning solution – crafted by Maple Learnings.
            </p>
          </div>
          
          <Button 
            onClick={handleStart}
            className="bg-[#00dc82] hover:bg-[#00dc82]/90 text-white px-8 py-4 text-lg rounded-lg font-medium inline-flex items-center gap-2 transition-all duration-200 hover:scale-105"
          >
            Start Now <ArrowRight className="w-5 h-5" />
          </Button>
        </div>
      </div>
    );
  }

  if (currentScreen === 'questions') {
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
                    onChange={() => handleAnswerSelect(currentQuestionData.id, index)}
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
                onClick={handleBack}
                disabled={currentQuestion === 0}
                variant="outline"
                className="border-[#00dc82] text-white hover:bg-[#00dc82]/10 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              
              <Button
                onClick={handleNext}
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
  }

  if (currentScreen === 'results') {
    return (
      <div className="min-h-screen bg-black text-white p-4">
        <div className="max-w-4xl mx-auto py-8">
          <div className="text-center mb-12">
            <Target className="w-16 h-16 text-[#00dc82] mx-auto mb-4" />
            <h1 className="text-4xl font-bold mb-4">Your Recommended Solutions</h1>
            <p className="text-gray-300 text-lg">Based on your responses, here are the best learning solutions for you:</p>
          </div>

          <div className="grid gap-8 mb-8">
            {recommendations.map((rec, index) => (
              <Card key={index} className={`p-8 ${rec.isPrimary ? 'border-[#00dc82] bg-[#00dc82]/5' : 'border-gray-700 bg-gray-900'}`}>
                <div className="flex items-start gap-4 mb-6">
                  <span className="text-4xl">{rec.icon}</span>
                  <div>
                    <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                      {rec.name}
                      {rec.isPrimary && (
                        <span className="bg-[#00dc82] text-black px-2 py-1 rounded text-sm font-medium">
                          Recommended
                        </span>
                      )}
                    </h3>
                    <p className="text-gray-300 text-lg mt-2">{rec.description}</p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-[#00dc82] mb-3 flex items-center gap-2">
                      <span className="w-2 h-2 bg-[#00dc82] rounded-full" />
                      Pros
                    </h4>
                    <ul className="space-y-2">
                      {rec.pros.map((pro, i) => (
                        <li key={i} className="text-gray-300 flex items-start gap-2">
                          <span className="w-1.5 h-1.5 bg-[#00dc82] rounded-full mt-2 flex-shrink-0" />
                          {pro}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-red-400 mb-3 flex items-center gap-2">
                      <span className="w-2 h-2 bg-red-400 rounded-full" />
                      Considerations
                    </h4>
                    <ul className="space-y-2">
                      {rec.cons.map((con, i) => (
                        <li key={i} className="text-gray-300 flex items-start gap-2">
                          <span className="w-1.5 h-1.5 bg-red-400 rounded-full mt-2 flex-shrink-0" />
                          {con}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="text-center space-y-6">
            <Card className="bg-gray-900 border-gray-700 p-6 inline-block">
              <p className="text-gray-300 mb-4">
                💬 Need more guidance? Contact Maple Learnings for personalized consultation.
              </p>
              <Button className="bg-[#00dc82] hover:bg-[#00dc82]/90 text-white">
                Contact Us
              </Button>
            </Card>

            <div>
              <Button
                onClick={handleStartOver}
                variant="outline"
                className="bg-gray-800 hover:bg-gray-700 text-white border-gray-600"
              >
                <RefreshCw className="w-4 h-4 mr-2" />
                Start Over
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
};

export default Index;
