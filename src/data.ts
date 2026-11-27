export const profile = {
  name: 'Daniel Coelho Lichotti',
  shortName: 'Daniel Lichotti',
  location: 'Itaperuna / RJ',
  email: 'danielclichotti@gmail.com',
  github: 'https://github.com/daniellichotti',
  // TODO: confirme a URL do seu LinkedIn
  linkedin: 'https://www.linkedin.com/in/daniellichotti',
  // Coloque seu currículo em public/cv.pdf
  cv: '/cv.pdf',
}

export const roles = [
  'Desenvolvedor Full Stack',
  'Engenheiro da Computação',
  'Entusiasta de Infraestrutura',
  'Instrutor Técnico',
  'Maker & Piloto FPV',
  'Estudante de Engenharia de IA',
]

export const stats = [
  { value: '3', label: 'formações de nível superior' },
  { value: '5', label: 'camadas da stack dominadas' },
  { value: '2', label: 'idiomas — PT & EN' },
]

export const pillars = [
  {
    icon: '◎',
    title: 'Resolver problemas reais',
    text: 'Tecnologia é meio, não fim. Começo pelo problema e só depois escolho a ferramenta.',
  },
  {
    icon: '▤',
    title: 'Simples e bem documentado',
    text: 'Soluções que outra pessoa consegue entender, manter e evoluir — inclusive eu daqui a seis meses.',
  },
  {
    icon: '⚒',
    title: 'Aprender fazendo',
    text: 'Homelab, protótipos e projetos práticos: é colocando a mão na massa que o conhecimento fixa.',
  },
  {
    icon: '?',
    title: 'Entender o porquê',
    text: 'Não basta saber o "como". Gosto de entender o que acontece por baixo do capô.',
  },
]

export type StackLayer = {
  id: string
  title: string
  subtitle: string
  color: string
  items: string[]
}

export const stack: StackLayer[] = [
  {
    id: 'front',
    title: 'Front-end',
    subtitle: 'Interfaces rápidas e acessíveis',
    color: '#5eead4',
    items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3'],
  },
  {
    id: 'back',
    title: 'Back-end & APIs',
    subtitle: 'Regras de negócio e integrações',
    color: '#60a5fa',
    items: ['Node.js', 'Python', 'Flask', 'REST APIs', 'Shell Script'],
  },
  {
    id: 'data',
    title: 'Dados & BaaS',
    subtitle: 'Modelagem e persistência',
    color: '#818cf8',
    items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Supabase'],
  },
  {
    id: 'infra',
    title: 'Infra & Self-Hosting',
    subtitle: 'Do container ao servidor',
    color: '#c084fc',
    items: ['Docker', 'Docker Compose', 'Nginx', 'Linux (Arch/Debian/Ubuntu)', 'Proxmox', 'Redes', 'NAS & Backups'],
  },
  {
    id: 'hw',
    title: 'Hardware & Embarcados',
    subtitle: 'Onde o software encontra o mundo físico',
    color: '#f472b6',
    items: ['Raspberry Pi', 'Banana Pi', 'Eletroeletrônica', 'Sistemas Embarcados', 'RF', 'Drones FPV', 'Impressão 3D', 'Corte a Laser'],
  },
]

export type Project = {
  tag: string
  title: string
  problem: string
  stack: string[]
  challenges: string
  code?: string
  demo?: string
  accent: string
}

// TODO: substitua pelos seus projetos reais e links de repositório/demo
export const projects: Project[] = [
  {
    tag: 'Full Stack',
    title: 'Aplicação Web Completa',
    problem:
      'Plataforma com autenticação, painel administrativo e API própria, publicada em produção com deploy real.',
    stack: ['Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Docker'],
    challenges: 'Autenticação segura, modelagem relacional e pipeline de deploy em container.',
    code: profile.github,
    accent: '#5eead4',
  },
  {
    tag: 'Infra / Homelab',
    title: 'Homelab Self-Hosted',
    problem:
      'Servidor caseiro para hospedar serviços próprios com isolamento, backups automatizados e alta disponibilidade.',
    stack: ['Proxmox', 'Docker Compose', 'Nginx', 'Debian', 'NAS'],
    challenges: 'Segmentação de rede, reverse proxy com SSL e rotina de backup 3-2-1.',
    code: profile.github,
    accent: '#c084fc',
  },
  {
    tag: 'Hardware + Software',
    title: 'Telemetria com SBC',
    problem:
      'Coleta e visualização de dados de sensores em tempo real usando Raspberry Pi / Banana Pi.',
    stack: ['Raspberry Pi', 'Python', 'Shell Script', 'MQTT', 'Flask'],
    challenges: 'Leitura de sensores via GPIO, robustez a quedas de energia e dashboard leve.',
    code: profile.github,
    accent: '#f472b6',
  },
  {
    tag: 'Educação / Open Source',
    title: 'Material Didático',
    problem:
      'Guias e exercícios criados para as turmas do curso Técnico em Desenvolvimento de Sistemas.',
    stack: ['JavaScript', 'Python', 'Git', 'Markdown'],
    challenges: 'Transformar conceitos complexos em trilhas práticas e progressivas.',
    code: profile.github,
    accent: '#60a5fa',
  },
]

export type TimelineItem = {
  kind: 'work' | 'edu'
  period: string
  title: string
  place: string
  text: string
  current?: boolean
}

export const timeline: TimelineItem[] = [
  {
    kind: 'edu',
    period: 'Em andamento',
    title: 'Engenharia de Inteligência Artificial',
    place: 'Formação continuada',
    text: 'Aprofundamento em machine learning, LLMs e aplicação de IA em sistemas reais.',
    current: true,
  },
  {
    kind: 'work',
    period: 'Atual',
    title: 'Instrutor Técnico — Desenvolvimento de Sistemas',
    place: 'Firjan SENAI',
    text: 'Ensino de lógica de programação, desenvolvimento web e banco de dados no curso Técnico em Desenvolvimento de Sistemas, com mentoria de projetos práticos.',
    current: true,
  },
  {
    kind: 'work',
    period: 'Atual',
    title: 'Instrutor de FabLab',
    place: 'Fabricação digital',
    text: 'Aulas sobre impressão 3D, corte a laser e demais equipamentos de fabricação digital — do modelo no computador à peça na mão.',
    current: true,
  },
  {
    kind: 'edu',
    period: 'Pós-graduação',
    title: 'Engenharia de Redes',
    place: 'Instituto Infnet',
    text: 'Arquitetura de redes, protocolos, segurança e infraestrutura.',
  },
  {
    kind: 'edu',
    period: 'Pós-graduação',
    title: 'Full Stack Developer',
    place: 'Rocketseat',
    text: 'Desenvolvimento web moderno de ponta a ponta com React, Node.js e TypeScript.',
  },
  {
    kind: 'edu',
    period: '2023',
    title: 'Bacharelado em Engenharia da Computação',
    place: 'Inatel',
    text: 'Base sólida em hardware, software, eletrônica, telecomunicações e redes.',
  },
]

export const maker = [
  {
    title: 'Drones FPV',
    text: 'Monto, configuro e piloto drones FPV — firmware, telemetria, ajuste de PID e muita solda.',
    icon: 'drone',
  },
  {
    title: 'Eletrônica & RF',
    text: 'Eletroeletrônica, radiocomunicação e antenas. Entender o sinal é entender o sistema.',
    icon: 'radio',
  },
  {
    title: 'Fabricação Digital',
    text: 'Impressão 3D e corte a laser para prototipar peças, cases e suportes dos meus projetos.',
    icon: 'cube',
  },
] as const
