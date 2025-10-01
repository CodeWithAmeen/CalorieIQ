import { Lightbulb, CheckCircle } from 'lucide-react';

interface HealthTipsProps {
  tips: string[];
}

export function HealthTips({ tips }: HealthTipsProps) {
  return (
    <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="bg-yellow-400/20 w-10 h-10 rounded-lg flex items-center justify-center">
          <Lightbulb className="w-5 h-5 text-yellow-400" />
        </div>
        <h3 className="text-2xl font-bold text-offwhite">Personalized Health Tips</h3>
      </div>

      <div className="space-y-3">
        {tips.map((tip, index) => (
          <div key={index} className="flex items-start gap-3 p-3 bg-gray-900/50 rounded-lg hover:bg-gray-900 transition-colors">
            <CheckCircle className="w-5 h-5 text-cyan flex-shrink-0 mt-0.5" />
            <p className="text-gray-300 text-sm leading-relaxed">{tip}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
