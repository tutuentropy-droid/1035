import { availableTags } from '@/types/persona';
import { cn } from '@/lib/utils';

interface TagSelectorProps {
  selectedTags: string[];
  onToggle: (tag: string) => void;
}

export function TagSelector({ selectedTags, onToggle }: TagSelectorProps) {
  return (
    <div className="space-y-3">
      <label className="block text-sm font-medium text-ghost/70 tracking-wide">
        性格标签
        <span className="text-ghost/40 ml-2 text-xs">（可多选）</span>
      </label>
      <div className="flex flex-wrap gap-2">
        {availableTags.map((tag) => {
          const isSelected = selectedTags.includes(tag);
          return (
            <button
              key={tag}
              type="button"
              onClick={() => onToggle(tag)}
              className={cn(
                'px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-300',
                'border backdrop-blur-sm',
                'hover:scale-105 active:scale-95',
                isSelected
                  ? 'bg-mystic/20 border-mystic/50 text-mystic shadow-[0_0_10px_rgba(124,58,237,0.2)]'
                  : 'bg-abyss/50 border-ghost/10 text-ghost/60 hover:border-ghost/30 hover:text-ghost/80'
              )}
            >
              {tag}
            </button>
          );
        })}
      </div>
    </div>
  );
}
