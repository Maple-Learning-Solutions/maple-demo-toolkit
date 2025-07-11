import { useState } from 'react';
import { ArrowRight, ArrowLeft, Target, BookOpen, Lightbulb, RefreshCw, Users, Clock, CheckCircle } from 'lucide-react';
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
    const answers = Object.values(userAnswers);
    const recs: Recommendation[] = [];

    // Logic for Rise 360 - good for entry-level, simple content, urgent timeline
    if (answers[0] === 0 && answers[1] === 0 && answers[2] === 0) {
      recs.push({
        name: "Rise 360",
        icon: "🚀",
        description: "Fast development, responsive design, and scalable e-learning solution",
        pros: [
          "Fast development time",
          "Responsive design for all devices",
          "Scalable across organization",
          "Cloud-based collaboration"
        ],
        cons: [
          "Limited interactivity options",
          "Less customization flexibility"
        ],
        isPrimary: true
      });
    }

    // Logic for Articulate Storyline - high interactivity, complex content
    if (answers[3] >= 2 || answers[1] >= 2) {
      recs.push({
        name: "Articulate Storyline",
        icon: "🎯",
        description: "Highly customizable authoring tool with advanced interactions and simulations",
        pros: [
          "Highly customizable interface",
          "Advanced branching scenarios",
          "Rich simulations and assessments",
          "Professional-grade output"
        ],
        cons: [
          "Steep learning curve",
          "Time-intensive development",
          "Higher cost investment"
        ],
        isPrimary: recs.length === 0
      });
    }

    // Logic for In-Person Workshop - managers/leaders, high interactivity
    if (answers[0] === 2 || answers[3] >= 2) {
      recs.push({
        name: "In-Person Workshop",
        icon: "👥",
        description: "Face-to-face training with high engagement and hands-on practice",
        pros: [
          "High engagement and interaction",
          "Hands-on practice opportunities",
          "Building relationships and networking",
          "Immediate feedback and support"
        ],
        cons: [
          "Higher cost per participant",
          "Complex logistics coordination",
          "Limited scalability"
        ],
        isPrimary: recs.length === 0
      });
    }

    // Logic for Virtual Instructor-Led Training - mixed audience, medium scale
    if (answers[0] === 3 || answers[4] >= 1) {
      recs.push({
        name: "Virtual Instructor-Led Training",
        icon: "💻",
        description: "Real-time online training with instructor guidance and collaboration",
        pros: [
          "Real-time interaction with instructor",
          "Collaborative learning environment",
          "No travel costs required",
          "Flexible scheduling options"
        ],
        cons: [
          "Scheduling coordination challenges",
          "Requires technical skills",
          "Technology dependence"
        ],
        isPrimary: recs.length === 0
      });
    }

    // Logic for Instructional Video - simple content, low interactivity
    if (answers[1] === 0 && answers[3] === 0) {
      recs.push({
        name: "Instructional Video",
        icon: "🎬",
        description: "Engaging video content perfect for demonstrations and visual learning",
        pros: [
          "Highly engaging visual format",
          "Reusable across multiple sessions",
          "Perfect for demonstrations",
          "Easy to distribute and access"
        ],
        cons: [
          "Low interaction capability",
          "Expensive to revise or update"
        ],
        isPrimary: recs.length === 0
      });
    }

    // Default recommendation if no specific matches
    if (recs.length === 0) {
      recs.push({
        name: "Rise 360",
        icon: "🚀",
        description: "Fast development, responsive design, and scalable e-learning solution",
        pros: [
          "Fast development time",
          "Responsive design for all devices",
          "Scalable across organization",
          "Cloud-based collaboration"
        ],
        cons: [
          "Limited interactivity options",
          "Less customization flexibility"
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
      <div className="min-h-screen bg-black text-white">
        {/* Navbar */}
        <nav className="flex justify-between items-center p-4 border-b border-gray-800">
          <div className="flex items-center">
            <div className="text-xl font-bold text-[#00dc82]">L&D Solution Finder</div>
          </div>
          <Button 
            variant="outline" 
            className="border-[#00dc82] text-white hover:bg-[#00dc82]/10"
          >
            Back to Website
          </Button>
        </nav>

        {/* Main Content */}
        <div className="flex items-center justify-center p-4 min-h-[calc(100vh-80px)]">
          <div className="max-w-4xl mx-auto text-center space-y-12">
            <div className="space-y-6">
              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                Welcome to the L&D Solution Finder
              </h1>
              <p className="text-xl text-gray-300 leading-relaxed max-w-3xl mx-auto">
                Answer a few quick questions about your learning needs, and we'll recommend the best solution for your organization.
              </p>
            </div>

            {/* Step-wise Visual List */}
            <div className="grid md:grid-cols-3 gap-8 my-12">
              <div className="flex flex-col items-center space-y-4">
                <div className="w-16 h-16 bg-[#00dc82] rounded-full flex items-center justify-center">
                  <Users className="w-8 h-8 text-black" />
                </div>
                <div className="text-center">
                  <h3 className="text-lg font-semibold mb-2">Tell us about your learners and content</h3>
                  <p className="text-gray-400 text-sm">Share details about your audience and the complexity of your training material</p>
                </div>
              </div>

              <div className="flex flex-col items-center space-y-4">
                <div className="w-16 h-16 bg-[#00dc82] rounded-full flex items-center justify-center">
                  <Clock className="w-8 h-8 text-black" />
                </div>
                <div className="text-center">
                  <h3 className="text-lg font-semibold mb-2">Specify your timeline and requirements</h3>
                  <p className="text-gray-400 text-sm">Let us know your delivery timeline and interactivity preferences</p>
                </div>
              </div>

              <div className="flex flex-col items-center space-y-4">
                <div className="w-16 h-16 bg-[#00dc82] rounded-full flex items-center justify-center">
                  <CheckCircle className="w-8 h-8 text-black" />
                </div>
                <div className="text-center">
                  <h3 className="text-lg font-semibold mb-2">Get personalized learning solution recommendations</h3>
                  <p className="text-gray-400 text-sm">Receive tailored suggestions based on your specific needs and requirements</p>
                </div>
              </div>
            </div>
            
            <Button 
              onClick={handleStart}
              className="bg-[#00dc82] hover:bg-[#00dc82]/90 text-white px-8 py-4 text-lg rounded-lg font-medium inline-flex items-center gap-2 transition-all duration-200 hover:scale-105"
            >
              Get Started <ArrowRight className="w-5 h-5" />
            </Button>
          </div>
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
