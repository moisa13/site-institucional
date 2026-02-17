import type {
  NavLink,
  Service,
  PortfolioCase,
  Stat,
  ContactInfo,
  SocialLink,
  ServiceDetail,
  FAQ,
  TeamMember,
  Value,
} from "@/types";

export const SITE_NAME = "Matech Solutions";
export const SITE_URL = "https://exemplo.com.br";
export const SITE_DESCRIPTION =
  "Do planejamento à execução, conectamos você ao sucesso. Desenvolvimento web, mobile e consultoria.";
export const SITE_SLOGAN =
  "Do planejamento à execução, conectamos você ao sucesso.";

export const CONTACT: ContactInfo = {
  email: "contato@exemplo.com",
  phone: "(85) 99999-9999",
  whatsapp: "5585999999999",
  address: "Sua Cidade",
  city: "Sua Cidade",
  state: "UF",
};

export const WHATSAPP_URL = `https://wa.me/${CONTACT.whatsapp}`;

export const SOCIAL_LINKS: SocialLink[] = [
  {
    platform: "Instagram",
    url: "https://instagram.com/exemplo",
    icon: "instagram",
  },
];

export const NAV_LINKS: NavLink[] = [
  { label: "Serviços", href: "/servicos" },
  { label: "Portfólio", href: "/portfolio" },
  { label: "Sobre", href: "/sobre" },
];

export const SERVICES: Service[] = [
  {
    icon: "Monitor",
    title: "Desenvolvimento Web",
    description:
      "Sites institucionais, e-commerces, plataformas SaaS e sistemas web sob medida com as tecnologias mais modernas do mercado.",
    href: "/servicos",
  },
  {
    icon: "Smartphone",
    title: "Desenvolvimento Mobile",
    description:
      "Apps nativos e híbridos para iOS e Android. Experiências fluidas e intuitivas que seus usuários vão adorar usar.",
    href: "/servicos",
  },
  {
    icon: "Users",
    title: "Consultoria em TI",
    description:
      "Diagnóstico, arquitetura de software, modernização de legados e otimização de processos para levar sua operação ao próximo nível.",
    href: "/servicos",
  },
  {
    icon: "UserPlus",
    title: "Outsourcing de Devs",
    description:
      "Profissionais dedicados ou parciais para reforçar sua equipe. Desenvolvedores qualificados integrados ao seu fluxo de trabalho.",
    href: "/servicos",
  },
  {
    icon: "Palette",
    title: "UI/UX Design",
    description:
      "Interfaces intuitivas baseadas em pesquisa com usuários. Design systems, protótipos interativos e testes de usabilidade.",
    href: "/servicos",
  },
  {
    icon: "Cloud",
    title: "DevOps & Cloud",
    description:
      "Infraestrutura escalável, pipelines CI/CD, containerização e monitoramento para garantir disponibilidade e performance.",
    href: "/servicos",
  },
];

export const PORTFOLIO_CASES: PortfolioCase[] = [
  {
    title: "Projeto Exemplo",
    description:
      "Plataforma completa para gestao de processos internos, com controle de demandas, atendimentos e relatorios de produtividade.",
    tags: ["SaaS", "Gestao", "Next.js"],
    result: "",
    gradient: "from-blue-brand to-[#00B4D8]",
    icon: "Building2",
    image: "",
    url: "https://exemplo.com.br",
  },
];

export const STATS: Stat[] = [
  { value: 50, suffix: "+", label: "Projetos Entregues" },
  { value: 30, suffix: "+", label: "Clientes Atendidos" },
  { value: 10, suffix: "+", label: "Anos de Experiência" },
];


export const HERO_CONTENT = {
  badge: "Desenvolvimento sob medida",
  title: "Transformamos ideias em ",
  titleHighlight: "soluções digitais",
  titleEnd: " de alto impacto",
  subtitle:
    "Do planejamento à execução, conectamos você ao sucesso. Desenvolvemos aplicações web, mobile e oferecemos consultoria para impulsionar o seu negócio.",
  ctaPrimary: "Solicitar Orçamento",
  ctaSecondary: "Ver Projetos",
};

export const CTA_CONTENT = {
  title: "Pronto para transformar sua ",
  titleHighlight: "ideia em realidade",
  titleEnd: "?",
  description:
    "Conte-nos sobre seu projeto. Nossa equipe está pronta para entender suas necessidades e apresentar a melhor solução.",
  ctaPrimary: "Solicitar Orçamento",
  ctaWhatsapp: "Chamar no WhatsApp",
};

export const FOOTER_NAV: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Serviços", href: "/servicos" },
  { label: "Portfólio", href: "/portfolio" },
  { label: "Sobre", href: "/sobre" },
  { label: "Contato", href: "/contato" },
];

export const FOOTER_SERVICES: NavLink[] = [
  { label: "Desenvolvimento Web", href: "/servicos" },
  { label: "Desenvolvimento Mobile", href: "/servicos" },
  { label: "Consultoria em TI", href: "/servicos" },
  { label: "Outsourcing de Devs", href: "/servicos" },
  { label: "UI/UX Design", href: "/servicos" },
  { label: "DevOps & Cloud", href: "/servicos" },
];

export const SERVICES_DETAIL: ServiceDetail[] = [
  {
    icon: "Monitor",
    title: "Desenvolvimento Web",
    shortDescription:
      "Sites institucionais, e-commerces, plataformas SaaS e sistemas web sob medida.",
    longDescription:
      "Criamos aplicações web robustas e escaláveis, desde sites institucionais até plataformas SaaS complexas. Utilizamos as tecnologias mais modernas do mercado para garantir performance, segurança e uma experiência de usuário excepcional.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "Tailwind CSS",
      "Vercel",
      "AWS",
    ],
    process: [
      {
        step: 1,
        title: "Discovery",
        description:
          "Entendemos seu negócio, objetivos e necessidades para definir o escopo ideal do projeto.",
      },
      {
        step: 2,
        title: "Design & Prototipação",
        description:
          "Criamos wireframes e protótipos interativos para validar a experiência do usuário antes do desenvolvimento.",
      },
      {
        step: 3,
        title: "Desenvolvimento",
        description:
          "Implementamos o projeto com sprints semanais, entregas incrementais e feedback contínuo.",
      },
      {
        step: 4,
        title: "Lançamento & Suporte",
        description:
          "Deploy em produção com monitoramento, otimização de performance e suporte pós-lançamento.",
      },
    ],
  },
  {
    icon: "Smartphone",
    title: "Desenvolvimento Mobile",
    shortDescription:
      "Apps nativos e híbridos para iOS e Android com experiências fluidas e intuitivas.",
    longDescription:
      "Desenvolvemos aplicativos mobile que encantam usuários e geram resultados. Seja nativo ou híbrido, cada app é projetado para oferecer performance e usabilidade excepcionais em qualquer dispositivo.",
    technologies: [
      "React Native",
      "Flutter",
      "Swift",
      "Kotlin",
      "Firebase",
      "Expo",
      "App Store",
      "Google Play",
    ],
    process: [
      {
        step: 1,
        title: "Estratégia",
        description:
          "Definimos a melhor abordagem (nativo vs híbrido) considerando seus objetivos e orçamento.",
      },
      {
        step: 2,
        title: "UX/UI Design",
        description:
          "Design de interfaces intuitivas seguindo as guidelines de cada plataforma (iOS e Android).",
      },
      {
        step: 3,
        title: "Desenvolvimento Ágil",
        description:
          "Desenvolvimento iterativo com builds de teste frequentes e validação contínua.",
      },
      {
        step: 4,
        title: "Publicação & Evolução",
        description:
          "Publicação nas lojas, monitoramento de métricas e atualizações contínuas.",
      },
    ],
  },
  {
    icon: "Users",
    title: "Consultoria em TI",
    shortDescription:
      "Diagnóstico, arquitetura e modernização para otimizar sua operação de tecnologia.",
    longDescription:
      "Oferecemos consultoria especializada em arquitetura de software, modernização de sistemas legados e otimização de processos de desenvolvimento. Analisamos sua operação e traçamos estratégias para levar sua tecnologia ao próximo nível.",
    technologies: [
      "Arquitetura de Software",
      "Microsserviços",
      "Cloud",
      "CI/CD",
      "Docker",
      "Kubernetes",
      "Scrum/Kanban",
      "Code Review",
    ],
    process: [
      {
        step: 1,
        title: "Diagnóstico",
        description:
          "Analisamos sua infraestrutura, processos e equipe para identificar oportunidades de melhoria.",
      },
      {
        step: 2,
        title: "Planejamento",
        description:
          "Elaboramos um roadmap com prioridades, estimativas e marcos bem definidos.",
      },
      {
        step: 3,
        title: "Execução",
        description:
          "Implementamos as mudanças com acompanhamento próximo e transferência de conhecimento.",
      },
      {
        step: 4,
        title: "Acompanhamento",
        description:
          "Monitoramos resultados e ajustamos a estratégia conforme necessário.",
      },
    ],
  },
  {
    icon: "UserPlus",
    title: "Outsourcing de Devs",
    shortDescription:
      "Profissionais dedicados ou parciais para reforçar sua equipe de desenvolvimento.",
    longDescription:
      "Alocamos desenvolvedores qualificados para integrar sua equipe de forma dedicada ou parcial. O profissional trabalha sob sua gestão, seguindo seus processos e ferramentas, com toda a parte administrativa gerenciada por nós.",
    technologies: [
      "React",
      "Node.js",
      "React Native",
      "TypeScript",
      "Python",
      "Java",
      "AWS",
      "DevOps",
    ],
    process: [
      {
        step: 1,
        title: "Briefing",
        description:
          "Entendemos o perfil técnico, soft skills e dinâmica da equipe para encontrar o match ideal.",
      },
      {
        step: 2,
        title: "Seleção",
        description:
          "Apresentamos candidatos pré-avaliados tecnicamente e alinhados com a cultura do seu time.",
      },
      {
        step: 3,
        title: "Integração",
        description:
          "Onboarding assistido para garantir que o profissional se adapte rapidamente ao seu fluxo.",
      },
      {
        step: 4,
        title: "Gestão Contínua",
        description:
          "Acompanhamento de performance, feedbacks periódicos e substituição garantida se necessário.",
      },
    ],
  },
  {
    icon: "Palette",
    title: "UI/UX Design",
    shortDescription:
      "Interfaces intuitivas baseadas em pesquisa com usuários e testes de usabilidade.",
    longDescription:
      "Criamos experiências digitais centradas no usuário. Da pesquisa inicial ao design system completo, cada decisão é fundamentada em dados e validada com testes reais para garantir interfaces que convertem e encantam.",
    technologies: [
      "Figma",
      "Adobe XD",
      "Design Systems",
      "Protótipos Interativos",
      "Pesquisa UX",
      "Testes de Usabilidade",
      "Acessibilidade",
      "Motion Design",
    ],
    process: [
      {
        step: 1,
        title: "Pesquisa",
        description:
          "Entrevistas com usuários, análise de concorrentes e definição de personas para guiar as decisões de design.",
      },
      {
        step: 2,
        title: "Wireframes",
        description:
          "Estruturação de fluxos e layouts com foco em usabilidade e arquitetura de informação.",
      },
      {
        step: 3,
        title: "Design Visual",
        description:
          "Criação de interfaces de alta fidelidade com design system consistente e identidade visual aplicada.",
      },
      {
        step: 4,
        title: "Testes e Iteração",
        description:
          "Validação com usuários reais, coleta de métricas e refinamento contínuo do design.",
      },
    ],
  },
  {
    icon: "Cloud",
    title: "DevOps & Cloud",
    shortDescription:
      "Infraestrutura escalável, CI/CD e monitoramento para máxima disponibilidade.",
    longDescription:
      "Projetamos e implementamos infraestruturas cloud escaláveis, pipelines de CI/CD automatizados e sistemas de monitoramento robustos. Garantimos que sua aplicação tenha alta disponibilidade, performance e segurança em produção.",
    technologies: [
      "AWS",
      "GCP",
      "Azure",
      "Docker",
      "Kubernetes",
      "Terraform",
      "GitHub Actions",
      "Datadog",
    ],
    process: [
      {
        step: 1,
        title: "Auditoria",
        description:
          "Avaliação da infraestrutura atual, identificação de gargalos e oportunidades de otimização.",
      },
      {
        step: 2,
        title: "Arquitetura Cloud",
        description:
          "Desenho da arquitetura ideal considerando escalabilidade, custo e requisitos de compliance.",
      },
      {
        step: 3,
        title: "Implementação",
        description:
          "Migração e configuração com Infrastructure as Code, pipelines automatizados e deploys zero-downtime.",
      },
      {
        step: 4,
        title: "Monitoramento",
        description:
          "Dashboards, alertas e observabilidade completa para garantir saúde e performance contínuas.",
      },
    ],
  },
];

export const FAQS: FAQ[] = [
  {
    question: "Qual o prazo médio de um projeto?",
    answer:
      "O prazo varia conforme a complexidade. Um site institucional leva de 2 a 4 semanas. Plataformas web e apps mobile de 2 a 4 meses. Projetos maiores como SaaS podem levar de 4 a 8 meses. Trabalhamos com sprints semanais e entregas incrementais.",
  },
  {
    question: "Quanto custa desenvolver um site ou aplicativo?",
    answer:
      "Cada projeto é único e o investimento depende do escopo, complexidade e prazo. Entre em contato para uma conversa inicial gratuita onde entenderemos suas necessidades e apresentaremos uma proposta detalhada.",
  },
  {
    question: "Vocês oferecem suporte após a entrega?",
    answer:
      "Sim! Oferecemos pacotes de suporte e manutenção contínua. Além disso, todos os projetos incluem um período de garantia após a entrega para correção de eventuais problemas.",
  },
  {
    question: "Trabalham com clientes de outras cidades?",
    answer:
      "Com certeza! Atendemos clientes de todo o Brasil. Nossa equipe trabalha de forma remota com ferramentas modernas de comunicação e gestão de projetos.",
  },
  {
    question: "Qual a diferença entre app nativo e híbrido?",
    answer:
      "Apps nativos são desenvolvidos especificamente para iOS (Swift) ou Android (Kotlin), oferecendo performance máxima. Apps híbridos (React Native, Flutter) funcionam em ambas plataformas com um único código, sendo mais econômicos e rápidos de desenvolver.",
  },
  {
    question: "Como funciona o modelo de outsourcing?",
    answer:
      "Alocamos desenvolvedores qualificados para integrar sua equipe de forma dedicada ou parcial. O profissional trabalha sob sua gestão, seguindo seus processos e ferramentas, com toda a parte administrativa gerenciada por nós.",
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: "Seu Nome",
    role: "CEO & Full Stack Developer",
    initials: "SN",
    description:
      "Experiencia em desenvolvimento de software, liderando projetos de alta complexidade.",
  },
  {
    name: "Equipe de Desenvolvimento",
    role: "Front-end & Back-end",
    initials: "ED",
    description:
      "Desenvolvedores especializados em React, Node.js, React Native e tecnologias cloud.",
  },
  {
    name: "Equipe de Design",
    role: "UX/UI Design",
    initials: "DS",
    description:
      "Designers focados em criar experiências intuitivas e interfaces que convertem.",
  },
];

export const COMPANY_VALUES: Value[] = [
  {
    icon: "Target",
    title: "Foco em Resultados",
    description:
      "Cada linha de código que escrevemos tem um objetivo claro: gerar valor real para o seu negócio.",
  },
  {
    icon: "Shield",
    title: "Transparência Total",
    description:
      "Comunicação aberta em todas as etapas. Você acompanha cada progresso do seu projeto.",
  },
  {
    icon: "Lightbulb",
    title: "Inovação Constante",
    description:
      "Nos mantemos atualizados com as melhores práticas e tecnologias do mercado.",
  },
  {
    icon: "Handshake",
    title: "Parceria de Longo Prazo",
    description:
      "Não somos apenas fornecedores. Somos parceiros comprometidos com o sucesso do seu projeto.",
  },
];

export const COMPANY_HISTORY = {
  title: "Nossa História",
  description:
    "Nascemos com a missão de democratizar o acesso à tecnologia de qualidade. Acreditamos que toda empresa merece soluções digitais que realmente funcionem e gerem resultados. Combinamos expertise técnica com visão de negócio para transformar ideias em produtos digitais de alto impacto.",
  mission:
    "Conectar empresas ao sucesso digital, entregando soluções tecnológicas que geram resultados reais e sustentáveis.",
  vision:
    "Ser referência em desenvolvimento de software, reconhecida pela qualidade, inovação e compromisso com o sucesso dos clientes.",
};
