import React from 'react';
import { motion } from 'framer-motion';

export default function ChatbotToggle({ showChatbot, setShowChatbot }) {
  const toggleChatbot = () => {
    setShowChatbot(!showChatbot);
  };

  const openChatbot = () => {
    if (!showChatbot) {
      setShowChatbot(true);
    }
  };

  const closeChatbot = () => {
    if (showChatbot) {
      setShowChatbot(false);
    }
  };

  // Animation variants
  const iconVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1 },
  };

  return (
    <motion.button
      onClick={showChatbot ? closeChatbot : openChatbot}
      className="fixed bottom-6 right-6 bg-blue-600 hover:bg-blue-700 text-white rounded-full p-4 shadow-lg z-50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
      aria-label={showChatbot ? "Close chatbot" : "Open chatbot"}
      initial={false}
      animate={{
        scale: [1, 1.1, 1],
        transition: { duration: 0.3 }
      }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
    >
      <motion.div
        key={showChatbot ? "close" : "open"}
        initial="hidden"
        animate="visible"
        exit="hidden"
        variants={iconVariants}
        transition={{ duration: 0.2 }}
        className="h-6 w-6"
      >
        {/* Add your icon or content here */}
        {showChatbot ? (
          <span>&#x2715;</span> // Close icon (e.g., "X")
        ) : (
          <span>&#x1F5E3;</span> // Open icon (e.g., speech bubble)
        )}
      </motion.div>
    </motion.button>
  );
}