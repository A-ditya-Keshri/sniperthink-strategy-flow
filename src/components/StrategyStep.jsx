import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import useScrollProgress from '../hooks/useScrollProgress';

// Animation variants for each step type
const animationVariants = {
    slideUp: {
        hidden: { opacity: 0, y: 80, scale: 0.95 },
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
        },
    },
    rotateIn: {
        hidden: { opacity: 0, rotateY: -30, x: -60 },
        visible: {
            opacity: 1,
            rotateY: 0,
            x: 0,
            transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
        },
    },
    scaleBounce: {
        hidden: { opacity: 0, scale: 0.6 },
        visible: {
            opacity: 1,
            scale: 1,
            transition: {
                duration: 0.6,
                ease: [0.34, 1.56, 0.64, 1], // spring-like bounce
            },
        },
    },
    parallaxShift: {
        hidden: { opacity: 0, x: 80, y: 40 },
        visible: {
            opacity: 1,
            x: 0,
            y: 0,
            transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
        },
    },
};

function StrategyStep({ step, index, onInterestClick }) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: false, margin: '-100px' });
    const { progress } = useScrollProgress(ref);
    const [isExpanded, setIsExpanded] = useState(false);
    const [isHovered, setIsHovered] = useState(false);

    const variant = animationVariants[step.animation] || animationVariants.slideUp;
    const isEven = index % 2 === 0;

    return (
        <motion.div
            ref={ref}
            className={`strategy-step ${isEven ? 'step-left' : 'step-right'}`}
            variants={variant}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            style={{ perspective: 1000 }}
        >
            {/* Scroll-progress-linked background glow */}
            <div
                className="step-glow"
                style={{
                    opacity: Math.min(progress * 2, 0.6),
                    background: `radial-gradient(circle at center, ${step.accentColor}22, transparent 70%)`,
                    transform: `scale(${0.8 + progress * 0.4})`,
                }}
            />

            <div
                className={`step-card ${isExpanded ? 'expanded' : ''} ${isHovered ? 'hovered' : ''}`}
                style={{
                    '--accent': step.accentColor,
                    '--gradient-from': step.gradientFrom,
                    '--gradient-to': step.gradientTo,
                }}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                onClick={() => setIsExpanded(!isExpanded)}
            >
                {/* Step number badge */}
                <div className="step-number">
                    <span>{String(step.id).padStart(2, '0')}</span>
                </div>

                {/* Icon with scroll-linked rotation */}
                <motion.div
                    className="step-icon"
                    style={{
                        transform: `rotate(${progress * 360}deg)`,
                    }}
                >
                    <span role="img" aria-label={step.title}>
                        {step.icon}
                    </span>
                </motion.div>

                <div className="step-content">
                    <h3 className="step-title">{step.title}</h3>
                    <p className="step-subtitle">{step.subtitle}</p>
                    <p className="step-description">{step.description}</p>

                    {/* Expandable details — click interaction */}
                    <motion.div
                        className="step-details"
                        initial={false}
                        animate={{
                            height: isExpanded ? 'auto' : 0,
                            opacity: isExpanded ? 1 : 0,
                        }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <ul className="details-list">
                            {step.details.map((detail, i) => (
                                <motion.li
                                    key={i}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={isExpanded ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                                    transition={{ delay: i * 0.1, duration: 0.3 }}
                                >
                                    <span className="detail-check">✓</span>
                                    {detail}
                                </motion.li>
                            ))}
                        </ul>
                    </motion.div>

                    <div className="step-actions">
                        <button
                            className="expand-btn"
                            onClick={(e) => {
                                e.stopPropagation();
                                setIsExpanded(!isExpanded);
                            }}
                        >
                            {isExpanded ? 'Show Less' : 'Learn More'}
                            <svg
                                className={`expand-icon ${isExpanded ? 'rotated' : ''}`}
                                width="16"
                                height="16"
                                viewBox="0 0 16 16"
                                fill="none"
                            >
                                <path
                                    d="M4 6L8 10L12 6"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        </button>
                        <button
                            className="interest-btn"
                            onClick={(e) => {
                                e.stopPropagation();
                                onInterestClick(step.title);
                            }}
                        >
                            I'm Interested
                        </button>
                    </div>
                </div>

                {/* Scroll-progress bar at the bottom of the card */}
                <div className="step-progress-bar">
                    <div
                        className="step-progress-fill"
                        style={{
                            width: `${Math.min(progress * 150, 100)}%`,
                            backgroundColor: step.accentColor,
                        }}
                    />
                </div>
            </div>
        </motion.div>
    );
}

export default StrategyStep;
