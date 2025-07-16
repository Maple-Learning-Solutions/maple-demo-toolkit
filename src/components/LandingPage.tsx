import { ArrowRight, Users, Clock, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface LandingPageProps {
  onStart: () => void;
}

export const LandingPage = ({ onStart }: LandingPageProps) => {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navbar */}
      <nav className="flex justify-between items-center p-4 border-b border-gray-800">
        <div className="flex items-center">
         <img src="/Logo_Maple.png" alt="Maple Logo" className="h-10 w-auto" />
        </div>
        <Button 
  variant="outline"
  asChild
  className="bg-black text-white border border-[#00dc82] hover:bg-[#00dc82] hover:text-white transition-all duration-200 rounded-lg px-6 py-2"
>
  <a href="https://www.maplelearningsolutions.com/" target="_blank" rel="noopener noreferrer">
    Back to Home
  </a>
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
            onClick={onStart}
            className="bg-[#00dc82] hover:bg-[#00dc82]/90 text-white px-8 py-4 text-lg rounded-lg font-medium inline-flex items-center gap-2 transition-all duration-200 hover:scale-105"
          >
            Get Started <ArrowRight className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </div>
  );
};