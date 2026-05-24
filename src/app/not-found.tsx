import Link from 'next/link';
import { Orbit, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-space-950 px-4">
      <div className="gradient-mesh" aria-hidden="true" />
      <div className="relative z-10 text-center max-w-md">
        <div className="relative mb-8">
          <div className="w-24 h-24 rounded-full bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mx-auto animate-spin-slow">
            <Orbit className="w-12 h-12 text-indigo-400" />
          </div>
        </div>
        <h1 className="font-syne text-6xl font-extrabold gradient-text mb-4">
          404
        </h1>
        <h2 className="font-syne text-2xl font-bold text-white mb-4">
          Lost in Space
        </h2>
        <p className="text-gray-400 mb-8">
          The page you&apos;re looking for has drifted into the void.
          Let&apos;s navigate you back to safety.
        </p>
        <Link
          href="/"
          className="btn-primary inline-flex"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Link>
      </div>
    </div>
  );
}
