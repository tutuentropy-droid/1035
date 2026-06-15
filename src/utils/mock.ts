import type { Persona } from '@/types/persona';

export const initialPersonas: Persona[] = [
  {
    id: '1',
    name: '完美主义者',
    tags: ['挑剔', '自律', '苛刻'],
    belief: '任何瑕疵都是不可接受的，只有完美才配存在。99分和0分没有区别。',
    color: 'purple',
    createdAt: Date.now() - 86400000,
  },
  {
    id: '2',
    name: '逃避者',
    tags: ['拖延', '敏感', '理想化'],
    belief: '面对就会受伤，躲起来才是安全的。明天永远比今天更适合开始。',
    color: 'blue',
    createdAt: Date.now() - 43200000,
  },
  {
    id: '3',
    name: '战士',
    tags: ['好斗', '坚韧', '控制'],
    belief: '世界是弱肉强食的战场，软弱是原罪。必须赢，哪怕付出一切代价。',
    color: 'red',
    createdAt: Date.now() - 21600000,
  },
];
