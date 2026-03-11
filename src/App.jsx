import { useState, useRef, useEffect } from 'react';
import HeroSection from './components/HeroSection';
import StrategyStep from './components/StrategyStep';
import ProgressIndicator from './components/ProgressIndicator';
import InterestForm from './components/InterestForm';
import Footer from './components/Footer';
import strategySteps from './data/strategySteps';
import './App.css';

function App() {
  const [activeStep, setActiveStep] = useState(0);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedStep, setSelectedStep] = useState('');
  const stepRefs = useRef([]);

  // Track which step is currently in the center of the viewport
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = stepRefs.current.indexOf(entry.target);
            if (index !== -1) {
              setActiveStep(index);
            }
          }
        });
      },
      {
        threshold: 0.4,
        rootMargin: '-10% 0px -10% 0px',
      }
    );

    stepRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  const handleInterestClick = (stepTitle) => {
    setSelectedStep(stepTitle);
    setIsFormOpen(true);
  };

  return (
    <div className="app">
      <HeroSection />

      <section id="strategy-flow" className="strategy-section">
        <div className="strategy-header">
          <h2 className="section-title">
            The <span className="gradient-text">Strategy</span> Flow
          </h2>
          <p className="section-subtitle">
            Four precision-engineered steps that take your business from scattered
            systems to streamlined growth. Click any step to explore.
          </p>
        </div>

        <div className="strategy-container">
          <ProgressIndicator steps={strategySteps} activeStepIndex={activeStep} />

          <div className="steps-wrapper">
            {strategySteps.map((step, index) => (
              <div
                key={step.id}
                ref={(el) => (stepRefs.current[index] = el)}
              >
                <StrategyStep
                  step={step}
                  index={index}
                  onInterestClick={handleInterestClick}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Floating CTA */}
        <div className="floating-cta">
          <button
            className="cta-button-global"
            onClick={() => {
              setSelectedStep('');
              setIsFormOpen(true);
            }}
          >
            <span>I'm Interested</span>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M4 10H16M16 10L11 5M16 10L11 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </section>

      <InterestForm
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        preselectedStep={selectedStep}
      />

      <Footer />
    </div>
  );
}

export default App;
