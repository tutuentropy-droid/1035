import { useEffect } from 'react';
import { Background } from '@/components/Background';
import { Header } from '@/components/Header';
import { PersonaForm } from '@/components/PersonaForm';
import { PersonaGrid } from '@/components/PersonaGrid';
import { usePersonaStore } from '@/store/usePersonaStore';
import type { PersonaFormData } from '@/types/persona';

export default function Home() {
  const { personas, newestId, addPersona, deletePersona, loadPersonasFromStorage, clearNewestId } = usePersonaStore();

  useEffect(() => {
    loadPersonasFromStorage();
  }, [loadPersonasFromStorage]);

  const handleSubmit = (data: PersonaFormData) => {
    addPersona(data);
  };

  const handleDelete = (id: string) => {
    deletePersona(id);
  };

  const handleAnimationEnd = () => {
    clearNewestId();
  };

  return (
    <div className="relative min-h-screen noise-bg">
      <Background />

      <div className="relative z-10">
        <Header personaCount={personas.length} />

        <div className="flex flex-col lg:flex-row gap-8 px-8 pb-8">
          <aside className="w-full lg:w-[380px] xl:w-[420px] flex-shrink-0">
            <div className="lg:sticky lg:top-8">
              <div className="glass-card rounded-2xl p-6 animate-fade-in-up" style={{ animationDelay: '50ms' }}>
                <PersonaForm onSubmit={handleSubmit} />
              </div>

              <div className="mt-6 p-5 rounded-xl border border-ghost/5 bg-abyss/30 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
                <p className="text-xs text-ghost/40 leading-relaxed italic">
                  "我们的内心从来都不是单一的。每一个子人格都是我们灵魂的碎片，
                  在不同的时刻苏醒，替我们活出不敢面对的那部分自己。
                  接纳它们，就是接纳完整的自己。"
                </p>
                <p className="text-xs text-ghost/30 mt-3 text-right">
                  —— 致每一个在深夜与自己对话的人
                </p>
              </div>
            </div>
          </aside>

          <main className="flex-1 min-w-0 animate-fade-in-up" style={{ animationDelay: '150ms' }}>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display text-xl text-ghost/80">
                人格广场
              </h2>
              <div className="text-xs text-ghost/40">
                悬停卡片查看更多 · 点击删除按钮两次移除
              </div>
            </div>

            <div className="scrollbar-hide max-h-[calc(100vh-200px)] overflow-y-auto pr-2">
              <PersonaGrid
                personas={personas}
                newestId={newestId}
                onDelete={handleDelete}
                onAnimationEnd={handleAnimationEnd}
              />
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
