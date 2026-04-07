import React from 'react';
import { NeumorphismState, ShapeType } from '../types';
import { Slider } from './ui/Slider';
import { motion } from 'motion/react';

interface ConfigPanelProps {
  state: NeumorphismState;
  onChange: (newState: Partial<NeumorphismState>) => void;
}

export const ConfigPanel: React.FC<ConfigPanelProps> = ({ state, onChange }) => {
  const shapes: { id: ShapeType; label: string }[] = [
    { id: 'flat', label: 'Flat' },
    { id: 'concave', label: 'Concave' },
    { id: 'convex', label: 'Convex' },
    { id: 'pressed', label: 'Pressed' },
  ];

  return (
    <div className="flex flex-col gap-10">
      {/* Color Picker Section */}
      <div className="flex flex-col gap-4">
        <label className="text-sm font-bold text-blue-600 uppercase tracking-widest">Base Color</label>
        <div className="flex items-center gap-4">
          <div className="relative w-16 h-16 rounded-2xl overflow-hidden shadow-inner border-4 border-white/50">
            <input
              type="color"
              value={state.color}
              onChange={(e) => onChange({ color: e.target.value })}
              className="absolute inset-0 w-[200%] h-[200%] -translate-x-1/4 -translate-y-1/4 cursor-pointer"
            />
          </div>
          <input
            type="text"
            value={state.color.toUpperCase()}
            onChange={(e) => onChange({ color: e.target.value })}
            className="bg-blue-100/50 border-none rounded-xl px-4 py-3 font-mono text-blue-700 focus:ring-2 focus:ring-blue-300 outline-none w-32"
          />
        </div>
      </div>

      {/* Sliders Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Slider
          label="Size"
          value={state.size}
          min={10}
          max={500}
          onChange={(val) => onChange({ size: val })}
        />
        <Slider
          label="Radius"
          value={state.radius}
          min={0}
          max={250}
          onChange={(val) => onChange({ radius: val })}
        />
        <Slider
          label="Distance"
          value={state.distance}
          min={1}
          max={50}
          onChange={(val) => onChange({ distance: val })}
        />
        <Slider
          label="Intensity"
          value={state.intensity}
          min={0.01}
          max={0.6}
          step={0.01}
          onChange={(val) => onChange({ intensity: val })}
        />
        <Slider
          label="Blur"
          value={state.blur}
          min={0}
          max={100}
          onChange={(val) => onChange({ blur: val })}
        />
      </div>

      {/* Shape Selector Section */}
      <div className="flex flex-col gap-4">
        <label className="text-sm font-bold text-blue-600 uppercase tracking-widest">Shape</label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {shapes.map((shape) => (
            <button
              key={shape.id}
              onClick={() => onChange({ shape: shape.id })}
              className={`
                relative py-4 px-2 rounded-2xl text-sm font-bold transition-all duration-300
                ${state.shape === shape.id 
                  ? 'bg-blue-600 text-white shadow-lg scale-105' 
                  : 'bg-blue-100/50 text-blue-500 hover:bg-blue-200/50'}
              `}
            >
              {shape.label}
              {state.shape === shape.id && (
                <motion.div
                  layoutId="activeShape"
                  className="absolute inset-0 border-2 border-blue-600 rounded-2xl"
                  initial={false}
                  transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                />
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
