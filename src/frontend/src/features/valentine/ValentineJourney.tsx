import { useState } from 'react';
import { FloatingHeartsBackground } from './components/FloatingHeartsBackground';
import { StorySectionCard } from './components/StorySectionCard';
import { PrimaryActionButton } from './components/PrimaryActionButton';
import { MainQuestionPanel } from './components/MainQuestionPanel';
import { YesCelebrationView } from './components/YesCelebrationView';
import { FinalClosingView } from './components/FinalClosingView';
import { SectionTransition } from './components/SectionTransition';
import { storyCopy } from './content/storyCopy';
import { ShootingStarsAccent } from './components/ShootingStarsAccent';
import { useAudioToggle } from './hooks/useAudioToggle';
import { Music, Volume, VolumeX } from 'lucide-react';

type Section = 'intro' | 'friendship' | 'distance' | 'buildup' | 'warning' | 'question' | 'celebration' | 'closing';

export function ValentineJourney() {
  const [currentSection, setCurrentSection] = useState<Section>('intro');
  const [heartsIntensity, setHeartsIntensity] = useState<'normal' | 'intense'>('normal');
  const { isPlaying, toggle } = useAudioToggle();

  const handleYesClick = () => {
    setCurrentSection('celebration');
    setHeartsIntensity('intense');
  };

  const handleContinueToCelebration = () => {
    setCurrentSection('celebration');
  };

  const handleContinueToClosing = () => {
    setCurrentSection('closing');
    setHeartsIntensity('normal');
  };

  const handleRestart = () => {
    setCurrentSection('intro');
    setHeartsIntensity('normal');
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <FloatingHeartsBackground intensity={heartsIntensity} />
      <ShootingStarsAccent />
      
      {/* Audio toggle button */}
      <button
        onClick={toggle}
        className="fixed top-4 right-4 z-50 p-3 rounded-full bg-card/80 backdrop-blur-sm border border-border/50 shadow-soft hover:scale-110 transition-transform duration-200"
        aria-label={isPlaying ? 'Pause music' : 'Play music'}
      >
        {isPlaying ? (
          <Volume className="w-5 h-5 text-primary" />
        ) : (
          <VolumeX className="w-5 h-5 text-muted-foreground" />
        )}
      </button>

      <div className="relative z-10 container max-w-3xl mx-auto px-4 py-12 md:py-20">
        {currentSection === 'intro' && (
          <SectionTransition>
            <StorySectionCard>
              <h1 className="text-4xl md:text-5xl font-bold text-center mb-6 text-foreground">
                {storyCopy.intro.heading}
              </h1>
              <div className="space-y-4 text-center text-lg md:text-xl text-foreground/80 leading-relaxed">
                {storyCopy.intro.lines.map((line, i) => (
                  <p key={i}>{line}</p>
                ))}
              </div>
              <p className="text-center text-base md:text-lg text-muted-foreground italic mt-6">
                {storyCopy.intro.microText}
              </p>
              <div className="mt-8 flex justify-center">
                <PrimaryActionButton onClick={() => setCurrentSection('friendship')}>
                  {storyCopy.intro.button}
                </PrimaryActionButton>
              </div>
            </StorySectionCard>
          </SectionTransition>
        )}

        {currentSection === 'friendship' && (
          <SectionTransition>
            <StorySectionCard>
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-6 text-foreground">
                {storyCopy.friendship.heading}
              </h2>
              <div className="space-y-4 text-center text-lg md:text-xl text-foreground/80 leading-relaxed">
                {storyCopy.friendship.lines.map((line, i) => (
                  <p key={i}>{line}</p>
                ))}
              </div>
              <p className="text-center text-base md:text-lg text-muted-foreground italic mt-6">
                {storyCopy.friendship.microText}
              </p>
              <div className="mt-8 flex justify-center">
                <PrimaryActionButton onClick={() => setCurrentSection('distance')}>
                  {storyCopy.friendship.button}
                </PrimaryActionButton>
              </div>
            </StorySectionCard>
          </SectionTransition>
        )}

        {currentSection === 'distance' && (
          <SectionTransition>
            <StorySectionCard>
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-6 text-foreground">
                {storyCopy.distance.heading}
              </h2>
              <div className="space-y-4 text-center text-lg md:text-xl text-foreground/80 leading-relaxed">
                {storyCopy.distance.lines.map((line, i) => (
                  <p key={i}>{line}</p>
                ))}
              </div>
              <p className="text-center text-base md:text-lg text-muted-foreground italic mt-6">
                {storyCopy.distance.microText}
              </p>
              <div className="mt-8 flex justify-center">
                <PrimaryActionButton onClick={() => setCurrentSection('buildup')}>
                  {storyCopy.distance.button}
                </PrimaryActionButton>
              </div>
            </StorySectionCard>
          </SectionTransition>
        )}

        {currentSection === 'buildup' && (
          <SectionTransition>
            <StorySectionCard>
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-6 text-foreground">
                {storyCopy.buildup.heading}
              </h2>
              <div className="space-y-4 text-center text-lg md:text-xl text-foreground/80 leading-relaxed">
                {storyCopy.buildup.lines.map((line, i) => (
                  <p key={i}>{line}</p>
                ))}
              </div>
              <p className="text-center text-base md:text-lg text-muted-foreground italic mt-6">
                {storyCopy.buildup.microText}
              </p>
              <div className="mt-8 flex justify-center">
                <PrimaryActionButton onClick={() => setCurrentSection('warning')}>
                  {storyCopy.buildup.button}
                </PrimaryActionButton>
              </div>
            </StorySectionCard>
          </SectionTransition>
        )}

        {currentSection === 'warning' && (
          <SectionTransition>
            <StorySectionCard>
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-6 text-foreground">
                {storyCopy.warning.heading}
              </h2>
              <div className="space-y-4 text-center text-lg md:text-xl text-foreground/80 leading-relaxed">
                {storyCopy.warning.lines.map((line, i) => (
                  <p key={i}>{line}</p>
                ))}
              </div>
              <p className="text-center text-base md:text-lg text-muted-foreground italic mt-6">
                {storyCopy.warning.microText}
              </p>
              <div className="mt-8 flex justify-center">
                <PrimaryActionButton onClick={() => setCurrentSection('question')}>
                  {storyCopy.warning.button}
                </PrimaryActionButton>
              </div>
            </StorySectionCard>
          </SectionTransition>
        )}

        {currentSection === 'question' && (
          <SectionTransition>
            <MainQuestionPanel onYesClick={handleYesClick} />
          </SectionTransition>
        )}

        {currentSection === 'celebration' && (
          <SectionTransition>
            <YesCelebrationView onContinue={handleContinueToClosing} />
          </SectionTransition>
        )}

        {currentSection === 'closing' && (
          <SectionTransition>
            <FinalClosingView onRestart={handleRestart} />
          </SectionTransition>
        )}
      </div>

      {/* Footer */}
      <footer className="relative z-10 py-8 text-center text-sm text-muted-foreground">
        <p>
          © {new Date().getFullYear()} · Built with 💗 using{' '}
          <a
            href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}
