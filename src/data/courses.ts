import { Course } from '../types';

export const courses: Course[] = [
  {
    id: '1',
    name: 'Informática Básica',
    slug: 'informatica-basica',
    type: 'presencial',
    duration: '3 a 4 meses',
    description: 'Curso voltado para iniciantes que desejam aprender o essencial para usar o computador com segurança e produtividade. Ideal para quem está começando no mundo digital ou precisa se atualizar com as tecnologias básicas do dia a dia.',
    shortDescription: 'Aprenda o essencial para usar computador com segurança e produtividade',
    content: [
      'Fundamentos do Windows',
      'Word Básico',
      'Digitação',
      'Internet e navegação segura',
      'Noções de organização de arquivos',
      'E-mail e comunicação digital',
      'Segurança básica na internet'
    ],
    benefits: [
      'Certificado reconhecido',
      'Aulas práticas',
      'Material didático incluso',
      'Suporte durante o curso',
      'Turmas reduzidas',
      'Horários flexíveis'
    ],
    price: 350.00,
    workload: '40 horas',
    isFeatured: true
  },
  {
    id: '2',
    name: 'Informática Avançada',
    slug: 'informatica-avancada',
    type: 'presencial',
    duration: '4 a 6 meses',
    description: 'Formação completa para uso profissional do computador. Aprenda as ferramentas mais utilizadas no mercado de trabalho e destaque-se profissionalmente com conhecimentos avançados em pacote Office.',
    shortDescription: 'Formação completa para uso profissional do computador',
    content: [
      'Word Avançado',
      'Excel Básico ao Avançado',
      'PROCV e funções avançadas',
      'Tabelas Dinâmicas',
      'SOMASES e funções condicionais',
      'PowerPoint profissional',
      'Ferramentas de produtividade',
      'Práticas profissionais',
      'Google Workspace'
    ],
    benefits: [
      'Certificado reconhecido',
      'Projetos práticos reais',
      'Material didático completo',
      'Acompanhamento individualizado',
      'Preparação para o mercado',
      'Turmas reduzidas'
    ],
    price: 650.00,
    workload: '80 horas',
    isFeatured: true
  },
  {
    id: '3',
    name: 'Gestão Empresarial',
    slug: 'gestao-empresarial',
    type: 'presencial',
    duration: '4 meses',
    description: 'Curso voltado para quem quer entrar no mercado administrativo ou já atua na área e deseja se aprofundar. Aprenda as principais rotinas administrativas e ferramentas essenciais para gestão de empresas.',
    shortDescription: 'Entre no mercado administrativo com conhecimentos sólidos',
    content: [
      'Rotinas administrativas',
      'Excel aplicado à gestão',
      'Atendimento ao cliente',
      'Introdução à logística',
      'Comunicação empresarial',
      'Gestão de processos',
      'Controles financeiros',
      'Documentação empresarial'
    ],
    benefits: [
      'Certificado reconhecido',
      'Casos práticos do mercado',
      'Material didático completo',
      'Networking profissional',
      'Orientação de carreira',
      'Aulas dinâmicas'
    ],
    price: 580.00,
    workload: '60 horas',
    isFeatured: true
  },
  {
    id: '4',
    name: 'Marketing Digital',
    slug: 'marketing-digital',
    type: 'ead',
    duration: '3 meses',
    description: 'Aprenda as estratégias e ferramentas do marketing digital para promover negócios na internet. Curso completo com foco em redes sociais, anúncios pagos e criação de conteúdo.',
    shortDescription: 'Domine as estratégias do marketing digital',
    content: [
      'Fundamentos do Marketing Digital',
      'Redes Sociais',
      'Google Ads',
      'Facebook e Instagram Ads',
      'SEO Básico',
      'Criação de Conteúdo',
      'Métricas e Análises'
    ],
    benefits: [
      'Estude no seu ritmo',
      'Certificado digital',
      'Materiais atualizados',
      'Suporte online',
      'Projetos práticos'
    ],
    price: 420.00,
    workload: '50 horas',
    isFeatured: false
  },
  {
    id: '5',
    name: 'Design Gráfico',
    slug: 'design-grafico',
    type: 'ead',
    duration: '4 meses',
    description: 'Desenvolva habilidades em design gráfico utilizando as principais ferramentas do mercado. Aprenda a criar materiais visuais profissionais para diversos tipos de projetos.',
    shortDescription: 'Crie designs profissionais com as melhores ferramentas',
    content: [
      'Fundamentos do Design',
      'Teoria das Cores',
      'Tipografia',
      'Adobe Photoshop',
      'Adobe Illustrator',
      'Canva Profissional',
      'Identidade Visual'
    ],
    benefits: [
      'Certificado reconhecido',
      'Portfolio ao final',
      'Aulas em vídeo',
      'Materiais para download',
      'Comunidade de alunos'
    ],
    price: 480.00,
    workload: '60 horas',
    isFeatured: false
  },
  {
    id: '6',
    name: 'Programação Web',
    slug: 'programacao-web',
    type: 'ead',
    duration: '6 meses',
    description: 'Inicie sua carreira como desenvolvedor web. Aprenda as tecnologias mais demandadas do mercado e desenvolva sites e aplicações web profissionais.',
    shortDescription: 'Torne-se um desenvolvedor web profissional',
    content: [
      'HTML5 e CSS3',
      'JavaScript',
      'React Básico',
      'Git e GitHub',
      'APIs e Integrações',
      'Projetos práticos'
    ],
    benefits: [
      'Certificado digital',
      'Projetos reais',
      'Mentoria online',
      'Material vitalício',
      'Comunidade exclusiva'
    ],
    price: 680.00,
    workload: '100 horas',
    isFeatured: false
  },
  {
    id: '7',
    name: 'Auxiliar Administrativo',
    slug: 'auxiliar-administrativo',
    type: 'ead',
    duration: '2 meses',
    description: 'Prepare-se para atuar como auxiliar administrativo em empresas de diversos segmentos. Aprenda as principais rotinas e ferramentas do setor administrativo.',
    shortDescription: 'Qualifique-se para o mercado administrativo',
    content: [
      'Rotinas de escritório',
      'Documentação',
      'Atendimento telefônico',
      'Organização de arquivos',
      'Excel básico',
      'Comunicação empresarial'
    ],
    benefits: [
      'Curso rápido',
      'Certificado reconhecido',
      'Conteúdo prático',
      'Estude onde quiser'
    ],
    price: 320.00,
    workload: '30 horas',
    isFeatured: false
  },
  {
    id: '8',
    name: 'Recursos Humanos',
    slug: 'recursos-humanos',
    type: 'ead',
    duration: '5 meses',
    description: 'Aprenda os fundamentos da gestão de pessoas e qualifique-se para atuar na área de Recursos Humanos. Conheça processos de recrutamento, seleção e desenvolvimento de pessoas.',
    shortDescription: 'Atue na gestão e desenvolvimento de pessoas',
    content: [
      'Fundamentos de RH',
      'Recrutamento e Seleção',
      'Departamento Pessoal',
      'Gestão de Desempenho',
      'Treinamento e Desenvolvimento',
      'Legislação Trabalhista'
    ],
    benefits: [
      'Certificado reconhecido',
      'Casos práticos',
      'Material completo',
      'Acesso vitalício',
      'Suporte especializado'
    ],
    price: 550.00,
    workload: '70 horas',
    isFeatured: false
  }
];

export const testimonials = [
  {
    id: '1',
    studentName: 'Maria Silva',
    courseTaken: 'Informática Avançada',
    testimonial: 'Excelente curso! Aprendi Excel do zero e hoje uso no meu trabalho todos os dias. Os professores são muito atenciosos e as aulas são super práticas.',
    rating: 5
  },
  {
    id: '2',
    studentName: 'João Santos',
    courseTaken: 'Gestão Empresarial',
    testimonial: 'O curso me ajudou a conseguir uma promoção na empresa. O conteúdo é muito completo e aplicável no dia a dia.',
    rating: 5
  },
  {
    id: '3',
    studentName: 'Ana Paula',
    courseTaken: 'Marketing Digital',
    testimonial: 'Consegui começar a trabalhar como freelancer depois de concluir o curso. Super recomendo!',
    rating: 5
  }
];
