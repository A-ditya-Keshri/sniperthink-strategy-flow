import { useRef } from 'react';
import { motion } from 'framer-motion';
import useScrollProgress from '../hooks/useScrollProgress';

function ProgressIndicator({ steps, activeStepIndex }) {
    const containerRef = useRef(null);
    const { progress: containerProgress } = useScrollProgress(containerRef);

    return (
        <div className="progress-indicator" ref={containerRef}>
            <div className="progress-track">
                {/* Connecting line */}
                <div className="progress-line">
                    <motion.div
                        className="progress-line-fill"
                        style={{
                            height: `${containerProgress * 100}%`,
                        }}
                    />
                </div>

                {/* Step dots */}
                {steps.map((step, index) => {
                    const isActive = index <= activeStepIndex;
                    const isCurrent = index === activeStepIndex;

                    return (
                        <div
                            key={step.id}
                            className={`progress-dot-wrapper ${isActive ? 'active' : ''} ${isCurrent ? 'current' : ''}`}
                        >
                            <motion.div
                                className="progress-dot"
                                style={{
                                    backgroundColor: isActive ? step.accentColor : 'transparent',
                                    borderColor: step.accentColor,
                                }}
                                animate={
                                    isCurrent
                                        ? {
                                            scale: [1, 1.3, 1],
                                            boxShadow: [
                                                `0 0 0 0 ${step.accentColor}44`,
                                                `0 0 0 12px ${step.accentColor}00`,
                                                `0 0 0 0 ${step.accentColor}44`,
                                            ],
                                        }
                                        : {}
                                }
                                transition={
                                    isCurrent
                                        ? { duration: 2, repeat: Infinity, ease: 'easeInOut' }
                                        : {}
                                }
                            >
                                {isActive && (
                                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                                        <path
                                            d="M2 6L5 9L10 3"
                                            stroke="white"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                )}
                            </motion.div>
                            <span
                                className="progress-label"
                                style={{ color: isActive ? step.accentColor : '#6b7280' }}
                            >
                                {step.title}
                            </span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

export default ProgressIndicator;
