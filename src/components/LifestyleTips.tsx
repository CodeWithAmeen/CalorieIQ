import { Heart, Star } from 'lucide-react';

interface LifestyleTipsProps {
  tips: string[];
}

export function LifestyleTips({ tips }: LifestyleTipsProps) {
  return (
    <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-pink-400/20 w-10 h-10 rounded-lg flex items-center justify-center">
          <Heart className="w-5 h-5 text-pink-400" />
        </div>
        <h3 className="text-2xl font-bold text-offwhite">Lifestyle & Diet Tips</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {tips.map((tip, index) => (
          <div
            key={index}
            className="flex items-start gap-3 p-4 bg-gray-900/50 rounded-lg hover:bg-gray-900 transition-colors border border-gray-800 hover:border-gray-700"
          >
            <Star className="w-4 h-4 text-cyan flex-shrink-0 mt-0.5" />
            <p className="text-gray-300 text-sm leading-relaxed">{tip}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
