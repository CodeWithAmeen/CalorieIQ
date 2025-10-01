import { Clock, Utensils } from 'lucide-react';

interface NutrientTimingProps {
  guide: Array<{ title: string; time: string; description: string }>;
}

export function NutrientTiming({ guide }: NutrientTimingProps) {
  return (
    <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-purple-400/20 w-10 h-10 rounded-lg flex items-center justify-center">
          <Clock className="w-5 h-5 text-purple-400" />
        </div>
        <h3 className="text-2xl font-bold text-offwhite">Nutrient Timing Guide</h3>
      </div>

      <div className="space-y-4">
        {guide.map((item, index) => (
          <div
            key={index}
            className="relative pl-8 pb-8 border-l-2 border-gray-700 last:pb-0 last:border-l-0"
          >
            <div className="absolute -left-2 top-0 w-4 h-4 rounded-full bg-cyan border-4 border-charcoal"></div>
            <div className="bg-gray-900/50 rounded-lg p-4 hover:bg-gray-900 transition-colors">
              <div className="flex items-center gap-3 mb-2">
                <Utensils className="w-4 h-4 text-cyan" />
                <span className="text-cyan font-semibold text-sm">{item.time}</span>
              </div>
              <h4 className="text-lg font-semibold text-offwhite mb-2">{item.title}</h4>
              <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
