export const profile = {
  brandFirst: 'ryan',
  brandLast: 'falcão',
  fullName: 'Ryan Marques Monteiro Falcão',
  shortName: 'Ryan Falcão',
  role: 'BACKEND ENGINEER',
  stackHeadline: 'JAVA & SPRING BOOT',
  tagline: 'Por trás de uma boa experiência, existe um backend bem construído.',
  heroSubcopy:
    'Arquitetura backend, APIs REST seguras e modelagem de dados desenvolvidas com disciplina de engenharia e identidade autoral.',
  location: 'João Pessoa, PB',
  course: 'Engenharia de Software',
  email: 'ryanmarques2007f@gmail.com',
  phone: '(83) 98851-9664',
  github: 'https://github.com/Ryan-Falcao/',
  linkedin: 'https://www.linkedin.com/in/ryan-falcao',
  whatsapp:
    'https://wa.me/5583988519664?text=' +
    encodeURIComponent('Olá, Ryan! Conheci seu portfólio e gostaria de conversar.'),
  profilePhoto: '/images/ryan.jpg',
}

export const engineeringPillars = [
  {
    index: '01',
    jp: '設計 // ARCHITECTURE',
    title: 'Domínio & APIs Limpas',
    description:
      'Separação clara entre regras de negócio, contratos REST previsíveis e código orientado a objetos fácil de manter e evoluir em equipe.',
    metrics: ['Java · POO', 'Spring Boot', 'Contratos REST'],
  },
  {
    index: '02',
    jp: '防御 // SECURITY',
    title: 'Segurança na Fundação',
    description:
      'Autenticação e autorização não são remendos finais: projeto fluxos com Spring Security, JWT e OAuth desde a primeira rota da aplicação.',
    metrics: ['Spring Security', 'JWT Stateless', 'OAuth 2.0'],
  },
  {
    index: '03',
    jp: '基盤 // DATA & INFRA',
    title: 'Dados & Persistência Real',
    description:
      'Modelagem relacional sólida antes da primeira linha de controller — conectando SQL, PostgreSQL, MySQL, Azure Data Lake e ambientes Docker.',
    metrics: ['Modelagem ER', 'PostgreSQL · MySQL', 'Docker · Azure'],
  },
]

export const backendPipeline = [
  {
    id: 'client',
    step: '01',
    layer: 'CLIENT LAYER',
    tech: 'React · TypeScript',
    title: 'Requisição & Contrato',
    summary: 'Interface tipada envia a requisição HTTP com payload validado e cabeçalhos limpos.',
    snippet: `POST /api/v1/stand/generate HTTP/1.1\nAuthorization: Bearer eyJhbGciOiJIUzI1NiJ9...\nContent-Type: application/json\n\n{ "name": "Ryan Falcão", "birthDate": "2007-01-01" }`,
    latency: '04ms',
  },
  {
    id: 'security',
    step: '02',
    layer: 'SECURITY GATE',
    tech: 'Spring Security · JWT · OAuth',
    title: 'Filtro & Autenticação',
    summary: 'Validação de assinatura do token, escopo de permissões e proteção contra acessos indevidos.',
    snippet: `[FILTER] JwtAuthenticationFilter -> signature OK\n[POLICY] Role: USER · RateLimit: 120/min\n[STATUS] Request authorized -> forwarding to controller`,
    latency: '03ms',
  },
  {
    id: 'core',
    step: '03',
    layer: 'DOMAIN ENGINE',
    tech: 'Java · Spring Boot',
    title: 'Regras de Negócio',
    summary: 'Camada de serviço executa validações de domínio, orquestra entidades e trata exceções.',
    snippet: `@Service\npublic class StandService {\n  public StandResponse resolve(StandRequest req) {\n    return mapper.toDto(repository.save(domain.build(req)));\n  }\n}`,
    latency: '09ms',
  },
  {
    id: 'data',
    step: '04',
    layer: 'DATA & INFRA',
    tech: 'PostgreSQL · Docker',
    title: 'Persistência & Resposta',
    summary: 'Consulta indexada no banco relacional em container isolado e retorno estruturado em JSON.',
    snippet: `COMMIT TRANSACTION [PostgreSQL 16 · Docker]\n-> HTTP/1.1 200 OK · payload 1.4kb\n-> Total pipeline execution: 18ms`,
    latency: '02ms',
  },
]

export const featuredStack = [
  {
    index: '01',
    name: 'Java',
    tag: 'CORE LANGUAGE',
    icon: '/images/skills/java.svg',
    description:
      'Linguagem principal do meu foco em backend, na construção da lógica das aplicações e arquitetura orientada a objetos.',
  },
  {
    index: '02',
    name: 'Spring Boot',
    tag: 'BACKEND FRAMEWORK',
    icon: '/images/skills/springboot.svg',
    description:
      'Framework central das minhas APIs REST, segurança com Spring Security/JWT e integração com bancos relacionais.',
  },
]

export const skillLogos = {
  Java: '/images/skills/java.svg',
  'Spring Boot': '/images/skills/springboot.svg',
  Python: '/images/skills/python.svg',
  Django: '/images/skills/django.svg',
  'Spring Security': '/images/skills/springsecurity.svg',
  JWT: '/images/skills/jsonwebtokens.svg',
  PostgreSQL: '/images/skills/postgresql.svg',
  MySQL: '/images/skills/mysql.svg',
  'Azure Data Lake': '/images/skills/azure.svg',
  React: '/images/skills/react.svg',
  TypeScript: '/images/skills/typescript.svg',
  JavaScript: '/images/skills/javascript.svg',
  Docker: '/images/skills/docker.svg',
  Git: '/images/skills/git.svg',
  GitHub: '/images/skills/github.svg',
  C: '/images/skills/c.svg',
}

export const skillGroups = [
  {
    id: 'backend',
    title: 'Backend & APIs',
    description: 'Linguagens e frameworks para construir serviços e lógica de negócio.',
    items: ['Java', 'Spring Boot', 'Python', 'Django', 'APIs REST'],
  },
  {
    id: 'security',
    title: 'Segurança',
    description: 'Autenticação e controle de acesso às aplicações.',
    items: ['Spring Security', 'JWT', 'OAuth'],
  },
  {
    id: 'data',
    title: 'Dados & bancos',
    description: 'Modelagem de dados, bancos relacionais e fundamentos de plataforma de dados.',
    items: ['SQL', 'PostgreSQL', 'MySQL', 'Azure Data Lake'],
  },
  {
    id: 'web',
    title: 'Interfaces web',
    description: 'Conhecimentos para conectar a experiência do usuário ao backend.',
    items: ['React', 'TypeScript', 'JavaScript'],
  },
  {
    id: 'infra',
    title: 'Infra & ferramentas',
    description: 'Organização do código e dos ambientes de desenvolvimento.',
    items: ['Docker', 'Git', 'GitHub'],
  },
  {
    id: 'core',
    title: 'Fundamentos',
    description: 'Lógica de programação e conhecimentos na linguagem C.',
    items: ['C'],
  },
]

export const projects = [
  {
    caseId: '01',
    title: 'Polaris Model',
    category: 'MODELAGEM DE DADOS',
    image: '/images/projects/polaris-model.jpg',
    imageWidth: 1251,
    imageHeight: 712,
    description:
      'Da ideia à estrutura de dados: crie diagramas entidade-relacionamento, documente regras e converta seus modelos em SQL, em uma ferramenta online.',
    tags: ['Diagramas ER', 'Modelagem de dados', 'Geração de SQL'],
    url: 'https://polaris-model.vercel.app/',
    domain: 'polaris-model.vercel.app',
  },
  {
    caseId: '02',
    title: 'Descubra seu Stand',
    category: 'EXPERIÊNCIA INTERATIVA',
    image: '/images/projects/descubra-seu-stand.jpg',
    imageWidth: 1280,
    imageHeight: 720,
    description:
      'Descubra seu Stand a partir do nome e da data de nascimento. Uma interface React conectada ao backend Java apresenta o resultado em uma carta personalizada.',
    tags: ['Java', 'Spring Boot', 'React', 'API REST'],
    url: 'https://descubra-seu-stand-frontend.vercel.app/',
    domain: 'descubra-seu-stand-frontend.vercel.app',
  },
  {
    caseId: '03',
    title: 'CurtaLink',
    category: 'UTILIDADE PARA O DIA A DIA',
    image: '/images/projects/curtalink.jpg',
    imageWidth: 1251,
    imageHeight: 712,
    description:
      'URLs longas viram links curtos, prontos para compartilhar. Basta colar o endereço, gerar o link e copiar — sem precisar de cadastro.',
    tags: ['Encurtador de URLs', 'Links persistentes', 'Compartilhamento'],
    url: 'https://curtalink.vercel.app/',
    domain: 'curtalink.vercel.app',
  },
]

export const certificates = [
  {
    title: 'Introdução à IA generativa e aos agentes',
    issuer: 'Microsoft',
    date: 'Setembro de 2026',
    yearTag: '2026.09',
    skills: ['Inteligência artificial', 'IA generativa'],
  },
  {
    title: 'Introdução ao Git',
    issuer: 'Microsoft',
    date: 'Setembro de 2026',
    yearTag: '2026.09',
    skills: ['Git', 'GitHub'],
  },
  {
    title: 'Introdução à Engenharia de Dados no Azure',
    issuer: 'Microsoft',
    date: 'Julho de 2026',
    yearTag: '2026.07',
    skills: ['Data warehouse', 'Azure Data Lake'],
  },
  {
    title: 'Engenharia de Prompt e Aplicação em IA',
    issuer: 'Centro Universitário de João Pessoa (Unipê)',
    date: 'Junho de 2026',
    yearTag: '2026.06',
    skills: ['IA Prompting', 'PROMPT'],
    logo: '/images/certificates/unipe.png',
    logoAlt: 'Logo original da Unipê conforme aparece no certificado',
  },
  {
    title: 'Introdução à programação orientada a objetos (POO)',
    issuer: 'Fundação Bradesco',
    date: 'Fevereiro de 2026',
    yearTag: '2026.02',
    credential: 'B66781E5-B18D-479F-82B4-6EA0ACB5EF0E',
    skills: ['POO', 'Fundamentos'],
    logo: '/images/certificates/bradesco.png',
    logoAlt: 'Logo original da Fundação Bradesco conforme aparece no certificado',
  },
]
