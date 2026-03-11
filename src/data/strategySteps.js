// Strategy steps data source — all rendering is driven from this array.
// To add/remove steps, just edit this file. No JSX changes needed.

const strategySteps = [
    {
        id: 1,
        slug: 'analyse',
        title: 'Analyse',
        subtitle: 'Discover Where You Stand',
        description:
            'Connect your tools and uncover insights. From KPIs to lead flows, SniperThink shows you where you are — and where you\'re stuck. Get real-time visibility across every metric that matters.',
        details: [
            'Unified dashboard for all your data sources',
            'Real-time KPI tracking across platforms',
            'Identify bottlenecks and growth blockers',
            'Custom metric configuration for your business',
        ],
        icon: '🔍',
        accentColor: '#00c8ff',
        gradientFrom: '#0a2a4a',
        gradientTo: '#003d66',
        animation: 'slideUp',
    },
    {
        id: 2,
        slug: 'automate',
        title: 'Automate',
        subtitle: 'Let the System Work for You',
        description:
            'Automate alerts, reports, responses, and lead qualification without sacrificing control. SniperThink handles the repetitive work so your team focuses on strategy.',
        details: [
            'Smart alert system for anomalies',
            'Auto-generated reports with AI insights',
            'Automated lead qualification & scoring',
            'Custom workflow triggers and actions',
        ],
        icon: '⚡',
        accentColor: '#7c3aed',
        gradientFrom: '#1a0a3e',
        gradientTo: '#2d1a6e',
        animation: 'rotateIn',
    },
    {
        id: 3,
        slug: 'accelerate',
        title: 'Accelerate',
        subtitle: 'Move Faster with Precision',
        description:
            'Act faster, scale smoother. With smart signals and agent-driven outreach, your team focuses only where it counts. Predictive intelligence gives you the edge before competitors see the trend.',
        details: [
            'Predictive growth signals & forecasting',
            'AI-powered lead prioritisation',
            'Precision outreach at the right moment',
            'Competitive intelligence automation',
        ],
        icon: '🚀',
        accentColor: '#f59e0b',
        gradientFrom: '#3d2a00',
        gradientTo: '#5c4000',
        animation: 'scaleBounce',
    },
    {
        id: 4,
        slug: 'scale',
        title: 'Scale',
        subtitle: 'Grow Without the Chaos',
        description:
            'Transform how teams operate, qualify, and scale. SniperThink becomes your growth command centre — bringing clarity to every business decision before it\'s too late.',
        details: [
            'Enterprise-ready infrastructure',
            'Multi-team collaboration & role management',
            'Scalable data pipelines & integrations',
            'Continuous optimisation with AI feedback loops',
        ],
        icon: '📈',
        accentColor: '#10b981',
        gradientFrom: '#0a2e1f',
        gradientTo: '#0d4a30',
        animation: 'parallaxShift',
    },
];

export default strategySteps;
