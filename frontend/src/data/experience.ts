export type VenueZone = {
  id: string;
  name: string;
  category: "service" | "work" | "stage" | "food" | "rest";
  color: string;
  position: [number, number, number];
  size: [number, number, number];
  description: string;
  capacity: string;
  hours: string;
};

export const venueZones: VenueZone[] = [
  { id: "registration", name: "Registration Desk", category: "service", color: "#b4dcea", position: [2.6, 0.18, -1.1], size: [1.2, 0.16, 0.55], description: "Быстрая выдача бейджей и проверка заявок у главного входа.", capacity: "4 потока", hours: "09:00-11:00" },
  { id: "stage", name: "Main Stage", category: "stage", color: "#b09fcb", position: [0.2, 0.2, 0], size: [1.9, 0.18, 1.1], description: "Открытие, питчи, финальная защита и объявления.", capacity: "160 мест", hours: "10:30-19:00" },
  { id: "team-a", name: "Team Zone A", category: "work", color: "#67d4ff", position: [-1.75, 0.18, 0.35], size: [1.45, 0.16, 0.9], description: "Рабочая зона команд с быстрым доступом к менторам.", capacity: "12 команд", hours: "11:00-18:00" },
  { id: "team-b", name: "Team Zone B", category: "work", color: "#9cb53e", position: [1.75, 0.18, 0.35], size: [1.45, 0.16, 0.9], description: "Вторая рабочая зона для разработки и тестирования.", capacity: "12 команд", hours: "11:00-18:00" },
  { id: "mentor", name: "Mentor Zone", category: "service", color: "#ff9f43", position: [-0.95, 0.2, -1.0], size: [1.2, 0.16, 0.52], description: "Технические консультации по React, Docker, БД и UX.", capacity: "6 менторов", hours: "12:00-17:00" },
  { id: "food", name: "Food Zone", category: "food", color: "#ffb86b", position: [-3.0, 0.22, -1.3], size: [1.0, 0.18, 0.65], description: "Перекусы и вода рядом с нижней пристройкой.", capacity: "40 человек", hours: "12:30-16:30" },
  { id: "lounge", name: "Lounge Zone", category: "rest", color: "#ff7bd5", position: [0.65, 0.18, 1.15], size: [1.25, 0.16, 0.52], description: "Короткий отдых, созвоны и перезагрузка между этапами.", capacity: "24 места", hours: "10:00-18:30" },
  { id: "help", name: "Help Desk", category: "service", color: "#ffffff", position: [2.05, 0.2, -0.45], size: [0.75, 0.16, 0.42], description: "Помощь с навигацией, Wi-Fi и организационными вопросами.", capacity: "2 оператора", hours: "09:00-19:00" },
  { id: "wc", name: "WC", category: "service", color: "#8ea0ff", position: [-2.7, 0.18, 1.1], size: [0.55, 0.14, 0.38], description: "Служебная зона.", capacity: "2 блока", hours: "весь день" },
  { id: "charging", name: "Charging Area", category: "work", color: "#9cff6b", position: [2.75, 0.18, 0.85], size: [0.85, 0.16, 0.48], description: "Зарядка ноутбуков и телефонов.", capacity: "30 портов", hours: "10:00-18:30" }
];

export type TeamNode = {
  id: string;
  name: string;
  description: string;
  stack: string[];
  needed: string[];
  members: Array<{ name: string; role: string; skills: string[]; university: string }>;
  capacity: number;
  inviteCode: string;
};

export const teams: TeamNode[] = [
  {
    id: "signal",
    name: "Signal Core",
    description: "Делают платформу регистрации и визуализации участников.",
    stack: ["React", "Three.js", "Node.js", "PostgreSQL"],
    needed: ["Backend", "Design"],
    capacity: 5,
    inviteCode: "SIG-2027",
    members: [
      { name: "Alex", role: "Frontend", university: "ITMO", skills: ["React", "Three.js"] },
      { name: "Mira", role: "DevOps", university: "SPbGMTU", skills: ["Docker", "Nginx"] },
      { name: "Dan", role: "AI", university: "HSE", skills: ["Python", "ML"] }
    ]
  },
  {
    id: "pulse",
    name: "Docker Pulse",
    description: "Команда про инфраструктуру, мониторинг и воспроизводимый запуск.",
    stack: ["Docker", "Nginx", "Prisma", "PostgreSQL"],
    needed: ["Frontend", "Design"],
    capacity: 5,
    inviteCode: "DCK-8080",
    members: [
      { name: "Nikita", role: "DevOps", university: "SPbGMTU", skills: ["Linux", "CI"] },
      { name: "Lena", role: "Backend", university: "ITMO", skills: ["Node.js", "SQL"] }
    ]
  },
  {
    id: "neon",
    name: "Neon UX",
    description: "Фокус на интерфейсах, пользовательских сценариях и демо-эффекте.",
    stack: ["Figma", "React", "Framer Motion"],
    needed: ["Backend", "DevOps"],
    capacity: 4,
    inviteCode: "UX-GLASS",
    members: [
      { name: "Sofia", role: "Design", university: "LETI", skills: ["UI", "Motion"] },
      { name: "Kirill", role: "Frontend", university: "ITMO", skills: ["React", "CSS"] }
    ]
  }
];

export const soloParticipants = [
  { name: "Timur", university: "SPbU", role: "Backend", skills: ["Node.js", "Prisma"], level: "Middle", bio: "Любит чистые API и быстрые демо." },
  { name: "Amina", university: "ITMO", role: "Design", skills: ["Figma", "UX"], level: "Junior+", bio: "Ищет команду с сильной идеей." },
  { name: "Roman", university: "HSE", role: "AI", skills: ["Python", "Data"], level: "Middle", bio: "Поможет с аналитикой и умными фичами." }
];
