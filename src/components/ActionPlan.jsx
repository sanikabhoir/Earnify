import React, { useState } from 'react';
import { CheckCircle, Circle, Lightbulb, ListChecks, Rocket, Sparkles, BadgeCheck } from 'lucide-react';

const ActionPlan = ({ actionPlan, checklist, tips }) => {
  const [completedSteps, setCompletedSteps] = useState([]);
  const [completedChecklist, setCompletedChecklist] = useState([]);

  const toggleStep = (index) => {
    setCompletedSteps(prev =>
      prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]
    );
  };

  const toggleChecklist = (index) => {
    setCompletedChecklist(prev =>
      prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]
    );
  };

  const checklistProgress = (completedChecklist.length / checklist.length) * 100;

  return (
    <div className="space-y-8">
      {/* Start Today Checklist */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-lg font-bold text-white flex items-center gap-3">
            <div className="w-10 h-10 bg-amber-500/20 rounded-xl flex items-center justify-center">
              <Rocket className="w-5 h-5 text-amber-400" />
            </div>
            Start Today Checklist
          </h4>
          <span className="text-sm font-semibold text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full">
            {completedChecklist.length}/{checklist.length}
          </span>
        </div>

        {/* Progress Bar */}
        <div className="mb-4">
          <div className="w-full h-2 bg-zinc-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-amber-500 to-orange-500 rounded-full transition-all duration-500"
              style={{ width: `${checklistProgress}%` }}
            />
          </div>
        </div>

        {/* Checklist Items */}
        <div className="space-y-2">
          {checklist.map((item, index) => {
            const isCompleted = completedChecklist.includes(index);
            return (
              <button
                key={index}
                onClick={() => toggleChecklist(index)}
                className={`w-full flex items-start gap-3 p-4 rounded-xl transition-all text-left ${
                  isCompleted
                    ? 'bg-amber-500/10 border border-amber-500/30'
                    : 'bg-zinc-800/50 border border-zinc-700 hover:border-amber-500/30'
                }`}
              >
                <div className="flex-shrink-0 mt-0.5">
                  {isCompleted ? (
                    <div className="w-5 h-5 bg-amber-500 rounded-full flex items-center justify-center">
                      <CheckCircle className="w-4 h-4 text-zinc-900" />
                    </div>
                  ) : (
                    <Circle className="w-5 h-5 text-zinc-500" />
                  )}
                </div>
                <span className={`text-sm ${isCompleted ? 'text-amber-300 line-through' : 'text-zinc-300'}`}>
                  {item}
                </span>
              </button>
            );
          })}
        </div>

        {/* Completion Message */}
        {checklistProgress === 100 && (
          <div className="mt-4 p-4 bg-amber-500/10 rounded-xl border border-amber-500/30 text-center">
            <BadgeCheck className="w-8 h-8 mx-auto text-amber-400 mb-2" />
            <p className="text-amber-300 font-semibold">You&apos;re ready to start earning!</p>
          </div>
        )}
      </div>

      <div className="border-t border-zinc-800" />

      {/* Step-by-Step Action Plan */}
      <div>
        <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-3">
          <div className="w-10 h-10 bg-cyan-500/20 rounded-xl flex items-center justify-center">
            <ListChecks className="w-5 h-5 text-cyan-400" />
          </div>
          Step-by-Step Action Plan
        </h4>
        <div className="space-y-2">
          {actionPlan.map((step, index) => {
            const isCompleted = completedSteps.includes(index);
            return (
              <button
                key={index}
                onClick={() => toggleStep(index)}
                className={`w-full flex items-start gap-4 p-4 rounded-xl transition-all text-left ${
                  isCompleted
                    ? 'bg-cyan-500/10 border border-cyan-500/30'
                    : 'bg-zinc-800/50 border border-zinc-700 hover:border-cyan-500/30'
                }`}
              >
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 font-bold text-sm ${
                  isCompleted
                    ? 'bg-cyan-500/20 text-cyan-400'
                    : 'bg-zinc-700 text-zinc-400'
                }`}>
                  {isCompleted ? '✓' : index + 1}
                </div>
                <p className={`text-sm ${isCompleted ? 'text-cyan-300' : 'text-zinc-300'}`}>
                  {step}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      <div className="border-t border-zinc-800" />

      {/* Pro Tips */}
      <div>
        <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-3">
          <div className="w-10 h-10 bg-amber-500/20 rounded-xl flex items-center justify-center">
            <Lightbulb className="w-5 h-5 text-amber-400" />
          </div>
          Pro Tips
        </h4>
        <div className="space-y-2">
          {tips.map((tip, index) => (
            <div
              key={index}
              className="flex items-start gap-3 p-4 bg-zinc-800/50 rounded-xl border border-zinc-700"
            >
              <Sparkles className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-zinc-300">{tip}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ActionPlan;
