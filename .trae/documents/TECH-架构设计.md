## 1. 架构设计

```mermaid
graph TD
    A["前端层 (React 18"]
    B["状态管理 (Zustand)"]
    C["UI组件层 (Tailwind CSS)"]
    D["数据持久化 (localStorage)"]
    E["动画层 (CSS Transitions)"]
    F["类型系统 (TypeScript)"]
    
    A --> B
    A --> C
    A --> E
    B --> D
    A --> F
```

## 2. 技术描述
- **前端框架**: React 18 + TypeScript
- **构建工具**: Vite 5
- **状态管理**: Zustand
- **样式方案**: Tailwind CSS 3
- **图标库**: Lucide React
- **数据存储**: localStorage 本地存储
- **字体**: Google Fonts (Playfair Display + Inter)

## 3. 项目结构

```
src/
├── components/
│   ├── PersonaForm.tsx      # 左侧添加人格表单
│   ├── PersonaCard.tsx      # 单个卡片
│   ├── PersonaGrid.tsx        # 卡片网格
│   └── Header.tsx           # 顶部标题区
│   └── TagSelector.tsx     # 标签选择器
├── store/
│   └── usePersonaStore.ts    # Zustand 状态管理
├── types/
│   └── persona.ts          # TypeScript 类型定义
├── utils/
│   └── storage.ts          # 本地存储工具
│   └── mock.ts           # 初始模拟数据
├── App.tsx                 # 主应用组件
├── main.tsx               # 入口文件
└── index.css              # 全局样式和 Tailwind 配置
```

## 4. 路由定义

| 路由 | 用途 |
|-------|------|
| / | 主页面 - 子人格广场 |

## 5. 数据模型

### 5.1 数据模型定义

```mermaid
erDiagram
    PERSONA {
        string id "唯一标识"
        string name "人格名称"
        string[] tags "性格标签数组"
        string belief "极端信念"
        string color "卡片主题色"
        number createdAt "创建时间戳"
    }
```

### 5.2 TypeScript 类型定义

```typescript
// types/persona.ts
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
```

### 5.3 初始模拟数据

```typescript
// utils/mock.ts
export const initialPersonas: Persona[] = [
  {
    id: '1',
    name: '完美主义者',
    tags: ['挑剔', '自律', '苛刻'],
    belief: '任何瑕疵都是不可接受的，只有完美才配存在',
    color: 'purple',
    createdAt: Date.now() - 86400000,
  },
  {
    id: '2',
    name: '逃避者',
    tags: ['拖延', '敏感', '理想化'],
    belief: '面对就会受伤，躲起来才是安全的',
    color: 'blue',
    createdAt: Date.now() - 43200000,
  },
  {
    id: '3',
    name: '战士',
    tags: ['好斗', '坚韧', '控制'],
    belief: '世界是弱肉强食的战场，软弱是原罪',
    color: 'red',
    createdAt: Date.now() - 21600000,
  },
];
```

### 5.4 可用性格标签预设

```typescript
// utils/mock.ts
export const availableTags = [
  '内向', '外向', '敏感', '坚韧', '乐观', '悲观',
  '理性', '感性', '控制', '顺从', '完美主义', '拖延',
  '热情', '冷漠', '好奇', '恐惧', '贪婪', '慷慨',
  '自律', '冲动', '理想主义', '现实主义', '挑剔', '包容',
];
```

## 6. 状态管理设计

```typescript
// store/usePersonaStore.ts
import { create } from 'zustand';
import { Persona, PersonaFormData, PersonaColor } from '@/types/persona';

interface PersonaState {
  personas: Persona[];
  addPersona: (data: PersonaFormData) => void;
  deletePersona: (id: string) => void;
  loadPersonas: () => void;
}

const colors: PersonaColor[] = ['purple', 'blue', 'red', 'green', 'amber'];

const getRandomColor = (): PersonaColor => {
  return colors[Math.floor(Math.random() * colors.length)];
};
```

## 7. 组件职责划分

| 组件 | 职责 | 关键属性 |
|------|------|----------|
| App.tsx | 整体布局、左右分栏、动画容器 | - |
| Header.tsx | 顶部标题、统计信息、装饰元素 | personaCount: number |
| PersonaForm.tsx | 左侧表单、输入验证、提交处理 | onSubmit: (data) => void |
| TagSelector.tsx | 性格标签多选组件 | selectedTags, onToggle, availableTags |
| PersonaGrid.tsx | 卡片网格布局、响应式排列 | personas: Persona[] |
| PersonaCard.tsx | 单个卡片展示、悬停动效、删除操作 | persona, onDelete |

## 8. 样式系统设计

### 8.1 Tailwind 主题扩展

```javascript
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        'void': '#0a0a0f',
        'abyss': '#1a1a2e',
        'midnight': '#16213e',
        'mystic': '#7c3aed',
        'ghost': '#e2e8f0',
        'neon': '#06b6d4',
        'blood': '#dc2626',
      },
      fontFamily: {
        'display': ['"Playfair Display', 'serif'],
        'body': ['Inter', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'twinkle': 'twinkle 4s ease-in-out infinite',
        'fade-in-up': 'fadeInUp 0.6s ease-out forwards',
        'scale-in': 'scaleIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(124, 58, 237, 0.3)' },
          '100%': { boxShadow: '0 0 20px rgba(124, 58, 237, 0.6)' },
        },
        twinkle: {
          '0%, 100%': { opacity: '0.3' },
          '50%': { opacity: '1' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.8)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
    },
  },
};
```

### 8.2 卡片主题色映射

```typescript
// utils/colors.ts
export const colorClasses: Record<PersonaColor, { bg: string; border: string; glow: string; text: string } = {
  purple: {
    bg: 'bg-purple-500/10',
    border: 'border-purple-500/30',
    glow: 'hover:shadow-[0_0_30px_rgba(168,85,247,0.3)]',
    text: 'text-purple-400',
  },
  blue: {
    bg: 'bg-cyan-500/10',
    border: 'border-cyan-500/30',
    glow: 'hover:shadow-[0_0_30px_rgba(6,182,212,0.3)]',
    text: 'text-cyan-400',
  },
  red: {
    bg: 'bg-red-500/10',
    border: 'border-red-500/30',
    glow: 'hover:shadow-[0_0_30px_rgba(220,38,38,0.3)]',
    text: 'text-red-400',
  },
  green: {
    bg: 'bg-emerald-500/10',
    border: 'border-emerald-500/30',
    glow: 'hover:shadow-[0_0_30px_rgba(16,185,129,0.3)]',
    text: 'text-emerald-400',
  },
  amber: {
    bg: 'bg-amber-500/10',
    border: 'border-amber-500/30',
    glow: 'hover:shadow-[0_0_30px_rgba(245,158,11,0.3)]',
    text: 'text-amber-400',
  },
};
```
