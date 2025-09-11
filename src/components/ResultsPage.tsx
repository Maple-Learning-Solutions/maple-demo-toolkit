import { RefreshCw, Info, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Recommendation } from '@/types/questionnaire';

interface ResultsPageProps {
  recommendations: Recommendation[];
  onStartOver: () => void;
}

export const ResultsPage = ({ recommendations, onStartOver }: ResultsPageProps) => {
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
                <Dialog>
                  <DialogTrigger asChild>
                    <Button
                      variant="outline"
                      className="bg-gray-800 text-[#00dc82] border-[#00dc82] hover:bg-[#00dc82] hover:text-black transition-all duration-200"
                    >
                      <Info className="w-4 h-4 mr-2" />
                      Free Demo
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="bg-gray-900 border-gray-700 text-white max-w-6xl max-h-[90vh] p-0">
                    <DialogHeader className="p-6 pb-0">
                      <DialogTitle className="flex items-center gap-3 text-2xl">
                        <span className="text-3xl">{rec.icon}</span>
                        {rec.name} - Sample Work
                      </DialogTitle>
                    </DialogHeader>
                    <div className="p-6 pt-4">
                      <div className="w-full h-[70vh] rounded-lg overflow-hidden border border-gray-700">
                        <iframe
                          src={(() => {
                            const demoLinks: Record<string, string> = {
                              "Rise 360": "https://mapledemo.s3.eu-north-1.amazonaws.com/Understanding+Corruption/story.html",
                              "Articulate Storyline": "https://mapledemo.s3.eu-north-1.amazonaws.com/Anti-Money+Laundering/story.html",
                              "In-Person Workshop": "https://mapledemo.s3.eu-north-1.amazonaws.com/Preventing+Suicide+Through+Effective+Postvention/story.html",
                              "Virtual Instructor-Led Training": "https://mapledemo.s3.eu-north-1.amazonaws.com/11.+TicTacToe/story.html",
                              "Instructional Video": "https://mapledemo.s3.eu-north-1.amazonaws.com/Solution+Innovation+Program/story.html",
                              "Rise 360 (Flashcards)": "https://mapledemo.s3.eu-north-1.amazonaws.com/Memory+Flash+Card/story.html"
                            };
                            return demoLinks[rec.name] || "";
                          })()}
                          className="w-full h-full"
                          frameBorder="0"
                          title={`${rec.name} Interactive Demo`}
                          allow="fullscreen"
                        />
                      </div>
                      <p className="text-gray-400 text-sm mt-4 text-center">
                        Preview of sample work for {rec.name}. This document is view-only.
                      </p>
                    </div>
                  </DialogContent>
                </Dialog>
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
    </div>
  );
};