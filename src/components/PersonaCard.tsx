import { useState } from 'react';
import { X, Quote } from 'lucide-react';
import type { Persona } from '@/types/persona';
import { colorClasses } from '@/types/persona';
import { cn } from '@/lib/utils';

interface PersonaCardProps {
  persona: Persona;
  index: number;
  isNewest: boolean;
  onDelete: (id: string) => void;
  onAnimationEnd: () => void;
}

export function PersonaCard({ persona, index, isNewest, onDelete, onAnimationEnd }: PersonaCardProps) {
  const [isDeleting, setIsDeleting] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const colors = colorClasses[persona.color];

  const handleDelete = () => {
    setIsDeleting(true);
    setTimeout(() => {
      onDelete(persona.id);
    }, 300);
  };

  const handleDeleteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (showConfirm) {
      handleDelete();
    } else {
      setShowConfirm(true);
      setTimeout(() => {
        setShowConfirm(false);
      }, 2000);
    }
  };

  return (
    <div
      className={cn(
        'relative group rounded-xl p-5',
        'glass-card',
        colors.bg,
        colors.border,
        'border',
        'transition-all duration-500 ease-out',
        'hover:-translate-y-1 hover:scale-[1.02]',
        colors.glow,
        'cursor-pointer',
        'overflow-hidden',
        isNewest ? 'animate-scale-in' : 'animate-fade-in-up',
        isDeleting && 'opacity-0 scale-75',
        'min-h-[200px]',
        'flex flex-col'
      )}
      style={{
        animationDelay: isNewest ? '0ms' : `${(index + 2) * 80}ms`,
        opacity: isNewest || index < 0 ? undefined : 0,
      }}
      onAnimationEnd={() => {
        if (isNewest) {
          onAnimationEnd();
        }
      }}
    >
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(circle at 50% 0%, ${getGradientColor(persona.color)} 0%, transparent 60%)`,
        }}
      />

      <button
        onClick={handleDeleteClick}
        className={cn(
          'absolute top-3 right-3 z-20',
          'w-8 h-8 rounded-full',
          'flex items-center justify-center',
          'transition-all duration-300',
          showConfirm
            ? 'bg-blood/80 text-white'
            : 'bg-ghost/5 text-ghost/30 hover:bg-ghost/10 hover:text-ghost/60',
          'opacity-0 group-hover:opacity-100'
        )}
      >
        <X className="w-4 h-4" />
        {showConfirm && (
          <span className="absolute -left-16 text-xs text-blood whitespace-nowrap animate-pulse">
            再次确认删除
          </span>
        )}
      </button>

      <div className="relative z-10 flex items-start gap-3 mb-4">
        <div className={cn('w-3 h-3 rounded-full mt-1.5 flex-shrink-0', colors.dot, 'animate-pulse')} />
        <div>
          <h3 className={cn('font-display text-xl font-medium', colors.text)}>
            {persona.name}
          </h3>
          <p className="text-xs text-ghost/40 mt-0.5">
            {new Date(persona.createdAt).toLocaleDateString('zh-CN', {
              month: 'short',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
            })}
          </p>
        </div>
      </div>

      {persona.tags.length > 0 && (
        <div className="relative z-10 flex flex-wrap gap-1.5 mb-4">
          {persona.tags.map((tag) => (
            <span
              key={tag}
              className={cn(
                'px-2 py-0.5 rounded-full text-xs',
                'bg-ghost/5 border border-ghost/10 text-ghost/60',
                'transition-all duration-300',
                'group-hover:bg-ghost/10'
              )}
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      <div className="relative z-10 mt-auto">
        <Quote className={cn('w-4 h-4 mb-2 opacity-40', colors.text)} />
        <p className="text-sm text-ghost/75 leading-relaxed text-balance italic">
          "{persona.belief}"
        </p>
      </div>

      <div
        className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-current to-transparent opacity-0 group-hover:opacity-30 transition-opacity duration-500"
        style={{ color: getTextColor(persona.color) }}
      />
    </div>
  );
}

function getGradientColor(color: Persona['color']): string {
  const map = {
    purple: 'rgba(168, 85, 247, 0.15)',
    blue: 'rgba(6, 182, 212, 0.15)',
    red: 'rgba(220, 38, 38, 0.15)',
    green: 'rgba(16, 185, 129, 0.15)',
    amber: 'rgba(245, 158, 11, 0.15)',
  };
  return map[color];
}

function getTextColor(color: Persona['color']): string {
  const map = {
    purple: 'rgba(168, 85, 247, 1)',
    blue: 'rgba(6, 182, 212, 1)',
    red: 'rgba(220, 38, 38, 1)',
    green: 'rgba(16, 185, 129, 1)',
    amber: 'rgba(245, 158, 11, 1)',
  };
  return map[color];
}
