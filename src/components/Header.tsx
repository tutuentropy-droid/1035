import { Moon, Sparkles } from 'lucide-react';

interface HeaderProps {
  personaCount: number;
}

export function Header({ personaCount }: HeaderProps) {
  return (
    <header className="relative z-10 px-8 pt-8 pb-6 animate-fade-in-up" style={{ animationDelay: '0ms' }}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="relative">
            <Moon className="w-8 h-8 text-mystic animate-float" style={{ animationDelay: '0s' }} />
            <Sparkles className="w-4 h-4 text-amber-400 absolute -top-1 -right-1 animate-twinkle" style={{ animationDelay: '1s' }} />
          </div>
          <div>
            <h1 className="font-display text-3xl font-medium text-ghost tracking-wide">
              子人格广场
            </h1>
            <p className="text-sm text-ghost/50 mt-0.5 font-body">
              探索你内心世界的隐秘角落
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-right">
          <div className="flex flex-col">
            <span className="text-3xl font-display text-mystic">{personaCount}</span>
            <span className="text-xs text-ghost/40 uppercase tracking-wider">
              {personaCount === 1 ? '人格' : '人格'}
            </span>
          </div>
          <div className="h-10 w-px bg-gradient-to-b from-transparent via-mystic/30 to-transparent" />
        </div>
      </div>
      <div className="mt-6 h-px bg-gradient-to-r from-transparent via-mystic/20 to-transparent" />
    </header>
  );
}
