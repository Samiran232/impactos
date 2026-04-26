import React from 'react';
import clsx from 'clsx';

interface AnimatedBadgeProps {
  color: 'red' | 'yellow' | 'blue' | 'cyan' | 'green';
  text: string;
  animate?: boolean;
}

export default function AnimatedBadge({ color, text, animate = true }: AnimatedBadgeProps) {
  const colorMap = {
    red: "bg-red-500/20 text-red-400 border-red-500/50",
    yellow: "bg-yellow-500/20 text-yellow-400 border-yellow-500/50",
    blue: "bg-blue-500/20 text-blue-400 border-blue-500/50",
    cyan: "bg-cyan-500/20 text-cyan-400 border-cyan-500/50",
    green: "bg-green-500/20 text-green-400 border-green-500/50",
  };

  const dotMap = {
    red: "bg-red-400",
    yellow: "bg-yellow-400",
    blue: "bg-blue-400",
    cyan: "bg-cyan-400",
    green: "bg-green-400",
  };

  return (
    <div className={clsx(
      "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border",
      colorMap[color]
    )}>
      {animate && (
        <span className="flex w-2 h-2 mr-2 relative">
          <span className={clsx("animate-ping absolute inline-flex h-full w-full rounded-full opacity-75", dotMap[color])}></span>
          <span className={clsx("relative inline-flex rounded-full h-2 w-2", dotMap[color])}></span>
        </span>
      )}
      {!animate && (
        <span className={clsx("inline-flex rounded-full h-2 w-2 mr-2", dotMap[color])}></span>
      )}
      {text}
    </div>
  );
}
