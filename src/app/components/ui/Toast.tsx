'use client';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';

type ToastProps = {
  message: string;
  type?: 'success' | 'error';
  duration?: number;
};

export const Toast = ({ message, type = 'success', duration = 3000 }: ToastProps) => {
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    setMounted(true);
    const timer = setTimeout(() => setVisible(false), duration);
    return () => clearTimeout(timer);
  }, [duration]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.25 }}
          className={`fixed top-4 left-4 right-4 mx-auto z-[9999] w-fit max-w-[90%] 
            px-6 py-3 rounded-md text-white shadow-lg text-center
            ${type === 'success' ? 'bg-green-500' : 'bg-red-500'}
          `}
        >
          {message}
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};
