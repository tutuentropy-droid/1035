import type { Persona } from '@/types/persona';
import { PersonaCard } from './PersonaCard';
import { Ghost } from 'lucide-react';

interface PersonaGridProps {
  personas: Persona[];
  newestId: string | null;
  onDelete: (id: string) => void;
  onAnimationEnd: () => void;
}

export function PersonaGrid({ personas, newestId, onDelete, onAnimationEnd }: PersonaGridProps) {
  if (personas.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full py-20 animate-fade-in-up">
        <div className="relative mb-6">
          <Ghost className="w-16 h-16 text-ghost/20" />
          <div className="absolute inset-0 bg-mystic/20 rounded-full blur-xl" />
        </div>
        <p className="text-ghost/40 text-lg font-display">
          你的内心广场空无一人
        </p>
        <p className="text-ghost/30 text-sm mt-2">
          在左侧召唤你的第一个子人格吧
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 p-1">
      {personas.map((persona, index) => (
        <PersonaCard
          key={persona.id}
          persona={persona}
          index={index}
          isNewest={newestId === persona.id}
          onDelete={onDelete}
          onAnimationEnd={onAnimationEnd}
        />
      ))}
    </div>
  );
}
