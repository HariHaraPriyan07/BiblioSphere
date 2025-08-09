import { motion } from 'framer-motion';

const LoadingSpinner = () => {
  return (
    <div className="flex items-center justify-center py-16">
      <motion.div
        className="relative w-16 h-16"
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
      >
        <div className="w-16 h-16 border-4 border-gray-800 rounded-full"></div>
        <div className="absolute top-0 left-0 w-16 h-16 border-4 border-transparent border-t-purple-500 rounded-full shadow-glow"></div>
        <div className="absolute top-0 left-0 w-16 h-16 border-4 border-transparent border-r-pink-500 rounded-full"></div>
      </motion.div>
    </div>
  );
};

export default LoadingSpinner;