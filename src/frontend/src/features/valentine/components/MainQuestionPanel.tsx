import { storyCopy } from '../content/storyCopy';
import { useRunawayNoButtons } from '../hooks/useRunawayNoButtons';

interface MainQuestionPanelProps {
  onYesClick: () => void;
}

export function MainQuestionPanel({ onYesClick }: MainQuestionPanelProps) {
  const { noButtonPositions, handleNoButtonInteraction } = useRunawayNoButtons(
    storyCopy.question.noOptions.length
  );

  return (
    <div className="rounded-[24px] bg-card shadow-lg border border-border/50 backdrop-blur-sm p-8 md:p-12 soft-glow animate-fade-in">
      <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-foreground">
        {storyCopy.question.heading}
      </h2>
      <p className="text-center text-lg md:text-xl text-muted-foreground mb-8">
        {storyCopy.question.subtext}
      </p>

      {/* YES buttons */}
      <div className="space-y-4 mb-8">
        {storyCopy.question.yesOptions.map((option, index) => (
          <button
            key={index}
            onClick={onYesClick}
            className="w-full px-6 py-4 rounded-full bg-primary text-primary-foreground text-lg font-semibold hover:scale-105 active:scale-95 transition-all duration-200 shadow-soft hover:shadow-lg"
          >
            <span className="block">{option.label}</span>
            <span className="block text-sm opacity-80">{option.subtext}</span>
          </button>
        ))}
      </div>

      {/* Helper text */}
      <p className="text-center text-base text-muted-foreground italic mb-6">
        {storyCopy.question.helperText}
      </p>

      {/* NO buttons - runaway */}
      <div className="relative min-h-[200px]">
        {storyCopy.question.noOptions.map((label, index) => (
          <button
            key={index}
            onMouseEnter={() => handleNoButtonInteraction(index)}
            onTouchStart={(e) => {
              e.preventDefault();
              handleNoButtonInteraction(index);
            }}
            style={{
              position: 'absolute',
              left: `${noButtonPositions[index].x}%`,
              top: `${noButtonPositions[index].y}%`,
              transform: 'translate(-50%, -50%)',
              transition: 'all 0.3s ease-out'
            }}
            className="px-6 py-3 rounded-full bg-secondary text-secondary-foreground text-base font-medium shadow-soft pointer-events-auto"
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
