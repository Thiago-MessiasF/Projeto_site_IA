import React, { useState } from 'react';
import { NeumorphismState } from '../types';
import { generateBoxShadow, generateBackground, getShadowColors } from '../utils/neumorphism';
import { Copy, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface PreviewProps {
  state: NeumorphismState;
}

export const Preview: React.FC<PreviewProps> = ({ state }) => {
  const [copied, setCopied] = useState(false);
  const shadowColors = getShadowColors(state.color, state.intensity);
  
  const boxShadow = generateBoxShadow(
    state.distance,
    state.blur,
    shadowColors.light,
    shadowColors.dark,
    state.shape
  );

  const background = generateBackground(state.color, state.shape);

  const cssCode = `border-radius: ${state.radius}px;
background: ${background};
box-shadow: ${boxShadow};`;

  const handleCopy = () => {
    navigator.clipboard.writeText(cssCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col items-center gap-12 w-full">
      {/* Neumorphic Element Container */}
      <div className="flex items-center justify-center min-h-[400px] w-full">
        <motion.div
          layout
          initial={false}
          animate={{
            width: state.size,
            height: state.size,
            borderRadius: `${state.radius}px`,
            background: background,
            boxShadow: boxShadow,
          }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="relative group"
        >
          {/* Subtle inner glow for depth */}
          <div 
            className="absolute inset-0 pointer-events-none opacity-20"
            style={{ borderRadius: `${state.radius}px` }}
          />
        </motion.div>
      </div>

      {/* Code Display Area */}
      <div className="w-full max-w-md bg-blue-50/50 rounded-2xl p-6 relative group border border-blue-100">
        <div className="flex justify-between items-center mb-4">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-400">CSS Code</span>
          <button
            onClick={handleCopy}
            className="p-2 hover:bg-blue-100 rounded-lg transition-colors text-blue-500 hover:text-blue-800"
            title="Copy to clipboard"
          >
            <AnimatePresence mode="wait">
              {copied ? (
                <motion.div
                  key="check"
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.5, opacity: 0 }}
                >
                  <Check size={18} className="text-blue-600" />
                </motion.div>
              ) : (
                <motion.div
                  key="copy"
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.5, opacity: 0 }}
                >
                  <Copy size={18} />
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        </div>
        
        <pre className="font-mono text-sm text-blue-900/80 leading-relaxed overflow-x-auto whitespace-pre-wrap">
          <code>
            <span className="text-blue-600">border-radius</span>: {state.radius}px;<br />
            <span className="text-blue-600">background</span>: {background};<br />
            <span className="text-blue-600">box-shadow</span>: {boxShadow};
          </code>
        </pre>

        {copied && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-xs font-medium text-blue-600"
          >
            Copied to clipboard!
          </motion.div>
        )}
      </div>
    </div>
  );
};
