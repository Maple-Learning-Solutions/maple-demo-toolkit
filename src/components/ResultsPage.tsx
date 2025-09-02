import { RefreshCw, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Recommendation } from '@/types/questionnaire';
import { useState } from 'react';

interface ResultsPageProps {
  recommendations: Recommendation[];
  onStartOver: () => void;
}

export const ResultsPage = ({ recommendations, onStartOver }: ResultsPageProps) => {
  const [activeDemo, setActiveDemo] = useState<string | null>(null);

  const demoLinks = {
    "Rise 360": "https://mapledemo.s3.eu-north-1.amazonaws.com/Understanding+Corruption/story.html",
    "In-Person Workshop": "https://mapledemo.s3.eu-north-1.amazonaws.com/Anti-Money+Laundering/story.html", 
    "Virtual Instructor-Led Training": "https://mapledemo.s3.eu-north-1.amazonaws.com/Solution+Innovation+Program/story.html",
    "Instructional Video": "https://mapledemo.s3.eu-north-1.amazonaws.com/Lending+Overview/story.html"
  };

  const closeOverlay = () => setActiveDemo(null);

  return (
    <div className="min-h-screen bg-black text-white p-4">
      <div className="max-w-4xl mx-auto py-8">
        <div className="text-center mb-12">
         <img 
    src="/Logo_Maple.png"
    alt="Logo" 
    className="w-fill h-20 mx-auto mb-4" 
  />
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

              <div className="mt-6 pt-6 border-t border-gray-700">
                <div className="space-y-3">
                  <p className="text-gray-300 text-sm font-medium mb-4">Interactive Training Demos:</p>
                  <div className="grid grid-cols-2 gap-3">
                    {Object.entries(demoLinks).map(([title, link]) => (
                      <Button
                        key={title}
                        variant="outline"
                        size="sm"
                        onClick={() => setActiveDemo(title)}
                        className="bg-gray-800 text-[#00dc82] border-[#00dc82] hover:bg-[#00dc82] hover:text-black transition-all duration-200 text-xs"
                      >
                        {title}
                      </Button>
                    ))}
                  </div>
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
            <Button
  asChild
  className="bg-[#00dc82] hover:bg-[#00dc82]/90 text-white"
>
  <a href="https://www.maplelearningsolutions.com/contact" target="_blank" rel="noopener noreferrer">
    Contact Us
  </a>
</Button>

          </Card>

          <div>
            <Button
              onClick={onStartOver}
              variant="outline"
              className="bg-gray-800 hover:bg-gray-700 text-white border-gray-600"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Start Over
            </Button>
          </div>
        </div>
      </div>

      {/* Full-screen overlay */}
      {activeDemo && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
          <div className="relative w-full max-w-7xl h-full max-h-[95vh] bg-gray-900 rounded-lg overflow-hidden">
            {/* Close button */}
            <Button
              onClick={closeOverlay}
              variant="ghost"
              size="icon"
              className="absolute top-4 right-4 z-10 bg-gray-800/80 hover:bg-gray-700 text-white"
            >
              <X className="w-5 h-5" />
            </Button>
            
            {/* Header */}
            <div className="bg-gray-800 p-4 border-b border-gray-700">
              <h3 className="text-xl font-semibold text-white">{activeDemo} - Live Demo</h3>
            </div>
            
            {/* Iframe container */}
            <div className="w-full h-[calc(100%-64px)]">
              <iframe
                src={demoLinks[activeDemo as keyof typeof demoLinks]}
                className="w-full h-full border-0"
                title={`${activeDemo} Interactive Demo`}
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};