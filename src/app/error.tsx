'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, RotateCcw } from 'lucide-react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-space-950 px-4">
      <div className="gradient-mesh" aria-hidden="true" />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 text-center max-w-md"
      >
        <div className="w-20 h-20 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center mx-auto mb-8">
          <AlertTriangle className="w-10 h-10 text-red-400" />
        </div>
        <h1 className="font-syne text-3xl font-extrabold text-white mb-4">
          Something Went Wrong
        </h1>
        <p className="text-gray-400 mb-8">
          An unexpected error occurred. Don&apos;t worry — our engineers have been
          notified and are working on a fix.
        </p>
        <button
          onClick={reset}
          className="btn-primary"
        >
          <RotateCcw className="w-4 h-4 mr-2" />
          Try Again
        </button>
      </motion.div>
    </div>
  );
}
