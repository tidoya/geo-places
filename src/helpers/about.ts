export type Contact = {
  label: string;
  value: string;
  href?: string;
};

export type Skill = {
  name: string;
  level: string;
};

export type SkillGroup = {
  title: string;
  skills: Skill[];
};

export type AboutProfile = {
  name: string;
  role: string;
  description: string;
  contacts: Contact[];
  skillGroups: SkillGroup[];
};

export const aboutProfile: AboutProfile = {
  name: 'tidoya',
  role: 'Frontend-developer & решатель задач',
  description:
    'Строю многостраничные приложения на Vue 3 и TypeScript. Люблю продуманную структуру кода, чистый UI и детерминированные данные. Сейчас развиваю live-операционную систему доставки: фронт на моках с архитектурой, готовой к бэкенду на Go.',
  contacts: [
    { label: 'Email', value: 'tidoya@example.com', href: 'mailto:tidoya@example.com' },
    { label: 'GitHub', value: 'github.com/tidoya', href: 'https://github.com/tidoya' },
  ],
  skillGroups: [
    {
      title: 'Фронтенд',
      skills: [
        { name: 'Vue 3', level: 'Продвинутый' },
        { name: 'TypeScript', level: 'Продвинутый' },
        { name: 'Vite', level: 'Хороший' },
        { name: 'Pinia', level: 'Хороший' },
        { name: 'TanStack Query', level: 'Хороший' },
        { name: 'MapLibre GL', level: 'Средний' },
      ],
    },
    {
      title: 'Бэкенд',
      skills: [
        { name: 'Go', level: 'В процессе' },
        { name: 'REST API', level: 'Средний' },
        { name: 'PostgreSQL', level: 'Хороший' },
      ],
    },
    {
      title: 'Инструменты',
      skills: [
        { name: 'Git', level: 'Продвинутый' },
        { name: 'Docker', level: 'Средний' },
        { name: 'Prettier', level: 'Хороший' },
      ],
    },
  ],
};
