import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const steps = [
  {
    number: '1',
    title: 'Browse creators & coins',
    description: 'Explore a curated marketplace of content creators and their unique coins. Discover rising stars and established influencers.',
  },
  {
    number: '2',
    title: 'Invest in content you believe in',
    description: 'Buy creator coins with confidence. Support the creators you trust and believe will grow their influence.',
  },
  {
    number: '3',
    title: 'Watch your portfolio grow',
    description: 'Track your investments in real-time. As creators gain popularity, your portfolio value increases.',
  },
];

const StepCard = ({ step, index }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className="relative"
    >
      <div className="flex flex-col items-center text-center space-y-4">
        {/* Step Number Circle */}
        <motion.div
          initial={{ scale: 0 }}
          animate={isInView ? { scale: 1 } : { scale: 0 }}
          transition={{ duration: 0.5, delay: index * 0.2 + 0.2 }}
          className="w-16 h-16 rounded-full bg-primary flex items-center justify-center text-2xl font-bold"
        >
          {step.number}
        </motion.div>

        {/* Content */}
        <div className="space-y-2">
          <h3 className="text-2xl font-semibold">{step.title}</h3>
          <p className="text-gray-400 max-w-sm mx-auto leading-relaxed">
            {step.description}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

const HowItWorks = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="py-20 px-6 bg-dark-light">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">How it works</h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Three simple steps to start investing in the future of content creation
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-12 md:gap-8">
          {steps.map((step, index) => (
            <StepCard key={step.number} step={step} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;

