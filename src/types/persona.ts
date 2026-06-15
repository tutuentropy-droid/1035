export interface Persona {
  id: string;
  name: string;
  tags: string[];
  belief: string;
  color: PersonaColor;
  createdAt: number;
}

export type PersonaColor = 'purple' | 'blue' | 'red' | 'green' | 'amber';

export interface PersonaFormData {
  name: string;
  tags: string[];
  belief: string;
}

export const availableTags = [
  '内向', '外向', '敏感', '坚韧', '乐观', '悲观',
  '理性', '感性', '控制', '顺从', '完美主义', '拖延',
  '热情', '冷漠', '好奇', '恐惧', '贪婪', '慷慨',
  '自律', '冲动', '理想主义', '现实主义', '挑剔', '包容',
];

export const colorClasses: Record<PersonaColor, { bg: string; border: string; glow: string; text: string; dot: string }> = {
  purple: {
    bg: 'bg-purple-500/10',
    border: 'border-purple-500/30',
    glow: 'hover:shadow-[0_0_30px_rgba(168,85,247,0.3)]',
    text: 'text-purple-400',
    dot: 'bg-purple-500',
  },
  blue: {
    bg: 'bg-cyan-500/10',
    border: 'border-cyan-500/30',
    glow: 'hover:shadow-[0_0_30px_rgba(6,182,212,0.3)]',
    text: 'text-cyan-400',
    dot: 'bg-cyan-500',
  },
  red: {
    bg: 'bg-red-500/10',
    border: 'border-red-500/30',
    glow: 'hover:shadow-[0_0_30px_rgba(220,38,38,0.3)]',
    text: 'text-red-400',
    dot: 'bg-red-500',
  },
  green: {
    bg: 'bg-emerald-500/10',
    border: 'border-emerald-500/30',
    glow: 'hover:shadow-[0_0_30px_rgba(16,185,129,0.3)]',
    text: 'text-emerald-400',
    dot: 'bg-emerald-500',
  },
  amber: {
    bg: 'bg-amber-500/10',
    border: 'border-amber-500/30',
    glow: 'hover:shadow-[0_0_30px_rgba(245,158,11,0.3)]',
    text: 'text-amber-400',
    dot: 'bg-amber-500',
  },
};
