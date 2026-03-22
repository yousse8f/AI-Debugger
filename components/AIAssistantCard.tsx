import { useState } from 'react';
import { Lightbulb, Loader2, RefreshCw } from 'lucide-react';

interface AIAssistantCardProps {
  remainingCalories: number;
  onGetSuggestion: () => Promise<void>;
  suggestion: string;
  isLoading: boolean;
}

export default function AIAssistantCard({ 
  remainingCalories, 
  onGetSuggestion, 
  suggestion, 
  isLoading 
}: AIAssistantCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  if (remainingCalories <= 0) {
    return (
      <div className="card bg-gradient-to-br from-green-50 to-green-100 border-green-200">
        <div className="flex items-center space-x-3 p-4">
          <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
            <Lightbulb className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-green-800">Goal Achieved! 🎉</h3>
            <p className="text-green-700 text-sm">
              You've reached your daily calorie target. Great job today!
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="card bg-gradient-to-br from-blue-50 to-indigo-100 border-blue-200">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
            <Lightbulb className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-blue-800">AI Nutrition Assistant</h3>
            <p className="text-blue-700 text-sm">
              {Math.round(remainingCalories)} calories remaining
            </p>
          </div>
        </div>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-blue-600 hover:text-blue-800 p-2"
        >
          {isExpanded ? '−' : '+'}
        </button>
      </div>

      {isExpanded && (
        <div className="space-y-4">
          <button
            onClick={onGetSuggestion}
            disabled={isLoading}
            className="w-full bg-blue-500 hover:bg-blue-600 disabled:bg-blue-300 text-white font-medium py-3 px-4 rounded-lg transition-colors flex items-center justify-center"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Getting Suggestion...
              </>
            ) : (
              <>
                <RefreshCw className="w-4 h-4 mr-2" />
                Get Meal Suggestion
              </>
            )}
          </button>

          {suggestion && (
            <div className="bg-white p-4 rounded-lg border border-blue-200">
              <div className="flex items-start space-x-2">
                <Lightbulb className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                <p className="text-blue-800 text-sm leading-relaxed">
                  {suggestion}
                </p>
              </div>
            </div>
          )}

          <div className="text-xs text-blue-600 text-center">
            💡 Powered by AI nutrition analysis
          </div>
        </div>
      )}
    </div>
  );
}
