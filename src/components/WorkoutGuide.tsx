import { Dumbbell, ArrowRight } from 'lucide-react';

interface WorkoutGuideProps {
  schedule: Array<{ title: string; description: string }>;
}

export function WorkoutGuide({ schedule }: WorkoutGuideProps) {
  return (
    <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-cyan/20 w-10 h-10 rounded-lg flex items-center justify-center">
          <Dumbbell className="w-5 h-5 text-cyan" />
        </div>
        <h3 className="text-2xl font-bold text-offwhite">Your Workout Schedule</h3>
      </div>

      <div className="space-y-4">
        {schedule.map((item, index) => (
          <div
            key={index}
            className="bg-gradient-to-r from-gray-900/80 to-gray-900/40 border border-gray-700 rounded-lg p-5 hover:border-cyan transition-all"
          >
            <div className="flex items-start gap-4">
              <div className="bg-cyan/20 w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <span className="text-cyan font-bold text-sm">{index + 1}</span>
              </div>
              <div className="flex-1">
                <h4 className="text-lg font-semibold text-offwhite mb-2">{item.title}</h4>
                <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
              </div>
              <ArrowRight className="w-5 h-5 text-gray-600 flex-shrink-0 mt-2" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
