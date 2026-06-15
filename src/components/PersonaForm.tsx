import { useState } from 'react';
import { Plus, Sparkles } from 'lucide-react';
import type { PersonaFormData } from '@/types/persona';
import { TagSelector } from './TagSelector';
import { cn } from '@/lib/utils';

interface PersonaFormProps {
  onSubmit: (data: PersonaFormData) => void;
}

export function PersonaForm({ onSubmit }: PersonaFormProps) {
  const [name, setName] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [belief, setBelief] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<{ name?: string; belief?: string }>({});

  const handleTagToggle = (tag: string) => {
    setTags(prev =>
      prev.includes(tag)
        ? prev.filter(t => t !== tag)
        : [...prev, tag]
    );
  };

  const validate = (): boolean => {
    const newErrors: { name?: string; belief?: string } = {};
    
    if (!name.trim()) {
      newErrors.name = '请给这个人格一个名字';
    } else if (name.trim().length > 20) {
      newErrors.name = '名字不能超过20个字符';
    }
    
    if (!belief.trim()) {
      newErrors.belief = '请描述Ta的极端信念';
    } else if (belief.trim().length > 200) {
      newErrors.belief = '信念描述不能超过200个字符';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validate()) return;
    
    setIsSubmitting(true);
    
    await new Promise(resolve => setTimeout(resolve, 300));
    
    onSubmit({
      name: name.trim(),
      tags,
      belief: belief.trim(),
    });
    
    setName('');
    setTags([]);
    setBelief('');
    setErrors({});
    setIsSubmitting(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 animate-fade-in-up" style={{ animationDelay: '100ms' }}>
      <div className="flex items-center gap-2 mb-4">
        <Sparkles className="w-4 h-4 text-mystic animate-pulse" />
        <h2 className="font-display text-lg text-ghost/90">召唤新人格</h2>
      </div>

      <div className="space-y-2">
        <label htmlFor="name" className="block text-sm font-medium text-ghost/70 tracking-wide">
          人格名称 <span className="text-blood">*</span>
        </label>
        <input
          id="name"
          type="text"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (errors.name) setErrors(prev => ({ ...prev, name: undefined }));
          }}
          placeholder="例如：完美主义者"
          className={cn(
            'w-full px-4 py-3 rounded-lg bg-abyss/50',
            'border border-ghost/10 text-ghost placeholder-ghost/30',
            'focus:outline-none focus:border-mystic/50 input-glow',
            'transition-all duration-300',
            errors.name && 'border-blood/50 focus:border-blood/50'
          )}
          maxLength={20}
        />
        {errors.name && (
          <p className="text-xs text-blood/80 mt-1">{errors.name}</p>
        )}
        <p className="text-xs text-ghost/30 text-right">{name.length}/20</p>
      </div>

      <TagSelector selectedTags={tags} onToggle={handleTagToggle} />

      <div className="space-y-2">
        <label htmlFor="belief" className="block text-sm font-medium text-ghost/70 tracking-wide">
          极端信念 <span className="text-blood">*</span>
        </label>
        <textarea
          id="belief"
          value={belief}
          onChange={(e) => {
            setBelief(e.target.value);
            if (errors.belief) setErrors(prev => ({ ...prev, belief: undefined }));
          }}
          placeholder="描述Ta最极端、最核心的信念..."
          rows={4}
          className={cn(
            'w-full px-4 py-3 rounded-lg bg-abyss/50 resize-none',
            'border border-ghost/10 text-ghost placeholder-ghost/30',
            'focus:outline-none focus:border-mystic/50 input-glow',
            'transition-all duration-300',
            errors.belief && 'border-blood/50 focus:border-blood/50'
          )}
          maxLength={200}
        />
        {errors.belief && (
          <p className="text-xs text-blood/80 mt-1">{errors.belief}</p>
        )}
        <p className="text-xs text-ghost/30 text-right">{belief.length}/200</p>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className={cn(
          'w-full py-3.5 px-6 rounded-lg',
          'bg-mystic/10 border border-mystic/30 text-mystic',
          'hover:bg-mystic/20 hover:border-mystic/50 hover:shadow-[0_0_25px_rgba(124,58,237,0.3)]',
          'active:scale-[0.97]',
          'disabled:opacity-50 disabled:cursor-not-allowed',
          'transition-all duration-300 ease-out',
          'flex items-center justify-center gap-2',
          'font-medium tracking-wide'
        )}
      >
        <Plus className={cn('w-5 h-5 transition-transform duration-300', isSubmitting && 'rotate-90')} />
        <span>{isSubmitting ? '召唤中...' : '赋予存在'}</span>
      </button>

      <p className="text-xs text-ghost/30 text-center italic">
        "每一个被命名的，都将获得形态"
      </p>
    </form>
  );
}
