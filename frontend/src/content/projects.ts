import type { Locale } from "./locale.ts";

export type Project = {
	slug: string;
	title: string;
	kind: string;
	summary: string;
	problem: string;
	solution: string;
	engineering: string[];
	result: string;
	image: string;
	imageAlt: string;
	tags: string[];
	repository?: string;
	demo?: string;
	demoLabel?: string;
	team?: string;
	imageSource?: "repository" | "production";
	sourceNote: string;
	status: "documentado" | "em revisão";
	architecture?: {
		intro: string;
		decisions: ProjectReference[];
		evidence: ProjectReference[];
	};
};

export type ProjectReference = {
	title: string;
	description: string;
	href: string;
};

export const projects: Project[] = [
	{
		slug: "judo-exam-platform",
		title: "Ryogan",
		kind: "Produto principal",
		summary:
			"Plataforma de exames de judô que acompanha o aluno do estudo à graduação e ajuda professores a organizar eventos, avaliar pelo celular e acompanhar a evolução da turma.",
		problem:
			"O exame reunia matrizes extensas, fichas dispersas e decisões difíceis de consolidar. Em um mesmo dia, vários avaliadores precisam trabalhar pelo celular, preservar autoria, lidar com conexão instável e acompanhar candidatos — inclusive menores sem e-mail — sem confundir presença, execução, nota e resultado final.",
		solution:
			"O portal do aluno reúne material de estudo, provas teóricas e histórico de avaliações. No dia do exame, a equipe organiza inscrições e chamada, distribui tarefas entre avaliadores, registra avaliações técnicas e de kata e acompanha notas e promoções. Os avaliadores podem guardar rascunhos no aparelho e sincronizar quando a conexão retorna.",
		engineering: [
			"O frontend estático usa Next.js e React e é publicado no Cloudflare Pages. A API roda em Cloudflare Workers com D1. O pipeline prevê publicação do frontend e migrações versionadas do banco.",
			"O código segue um monólito modular por capacidade. Identidade, teoria, avaliações, eventos e administração possuem rotas, casos de uso e repositórios próprios; regras de pontuação permanecem em funções puras e testáveis.",
			"Autenticação separa os contextos de aluno e profissional sobre uma mesma identidade. A API deriva a autoria da sessão, aplica RBAC, armazena apenas hashes de tokens e usa PBKDF2 com salt individual para senhas.",
			"A operação de evento combina atribuição de tarefas, escrita idempotente e fila offline no aparelho. O catálogo oficial é versionado no código, e correções preservam revisões e auditoria em vez de sobrescrever silenciosamente o histórico.",
			"GitHub Actions verifica testes, lint, tipos e build. As ADRs, os diagramas C4 e o runbook registram escolhas, operação e recuperação.",
		],
		result:
			"O Ryogan está publicado e atende à Associação Judô Rogério Cruz. A demonstração e a homologação com dados fictícios usam ambientes separados. A expansão para outras academias está em preparação. A adaptação para jiu-jitsu está na etapa de pesquisa de requisitos.",
		team: "Paulo Victor R. Alexandre idealizou a plataforma para a Associação Judô Rogério Cruz. Arthur Nunes desenvolve o Ryogan e é responsável pela arquitetura e pela implementação apresentadas neste caso.",
		image: "ryogan.webp",
		imageAlt:
			"Página inicial do Ryogan com a chamada Do estudo ao exame de faixa e entradas para alunos e avaliadores",
		imageSource: "production",
		tags: [
			"Next.js",
			"TypeScript",
			"Cloudflare Workers",
			"D1",
			"React",
			"Cloudflare",
			"Arquitetura",
		],
		repository: "https://github.com/ArthurViniNunes/judo-exam-platform",
		demo: "https://ryogan.pages.dev/",
		demoLabel: "Visitar o Ryogan",
		sourceNote:
			"Código, decisões de arquitetura e estado de produção conferidos no repositório. Captura da página pública em 06/12/2026.",
		status: "documentado",
		architecture: {
			intro:
				"As decisões não aparecem apenas como descrição final da stack. O repositório preserva o contexto, as alternativas rejeitadas e as consequências que orientaram cada mudança de produto.",
			decisions: [
				{
					title: "Workers e D1 como plataforma de baixo custo",
					description:
						"Frontend estático e API no edge reduzem operação própria; o D1 mantém dados relacionais e migrações versionadas.",
					href: "https://github.com/ArthurViniNunes/judo-exam-platform/blob/main/docs/architecture/adr/001-cloudflare-workers-d1.md",
				},
				{
					title: "Monólito modular antes de microserviços",
					description:
						"Capacidades de negócio têm limites explícitos sem pagar antecipadamente o custo operacional de serviços distribuídos.",
					href: "https://github.com/ArthurViniNunes/judo-exam-platform/blob/main/docs/architecture/adr/003-monolito-modular.md",
				},
				{
					title: "Avaliação offline e sincronização idempotente",
					description:
						"O rascunho permanece no aparelho durante falhas de rede e pode ser reenviado sem criar avaliações duplicadas.",
					href: "https://github.com/ArthurViniNunes/judo-exam-platform/blob/main/docs/architecture/adr/006-offline-first-sync.md",
				},
				{
					title: "Identidade estudantil sem exigir e-mail",
					description:
						"Nome normalizado e senha atendem crianças e homônimos, enquanto a entrada profissional preserva e-mail e autorização própria.",
					href: "https://github.com/ArthurViniNunes/judo-exam-platform/blob/main/docs/architecture/adr/018-identidade-estudantil-sem-email.md",
				},
			],
			evidence: [
				{
					title: "Arquitetura e diagramas",
					description:
						"Contexto C4, contêineres, sequência da avaliação e modelo de dados.",
					href: "https://github.com/ArthurViniNunes/judo-exam-platform/blob/main/docs/architecture/README.md",
				},
				{
					title: "Índice de decisões de arquitetura",
					description:
						"Decisões aceitas, propostas e substituídas, sem apagar o histórico.",
					href: "https://github.com/ArthurViniNunes/judo-exam-platform/blob/main/docs/architecture/adr/README.md",
				},
				{
					title: "Runbook operacional",
					description:
						"Deploy, migrações, secrets, backup, recuperação e diagnóstico.",
					href: "https://github.com/ArthurViniNunes/judo-exam-platform/blob/main/docs/operations/runbook.md",
				},
				{
					title: "Estado do produto e próximos passos",
					description:
						"Estado da produção e preparação dos ambientes de demonstração e homologação.",
					href: "https://github.com/ArthurViniNunes/judo-exam-platform/blob/main/docs/product/next-steps.md",
				},
			],
		},
	},
	{
		slug: "smash-or-pass",
		title: "Smash or Pass",
		kind: "Descoberta de receitas",
		summary:
			"Descubra receitas com Smash ou Pass, compartilhe suas criações e explore um catálogo com ingredientes, preferências e alérgenos.",
		problem:
			"Tornar a descoberta de receitas mais direta, enquanto publicação, comentários e moderação convivem em uma mesma plataforma.",
		solution:
			"Uma aplicação web permite avaliar receitas, desfazer a última interação e priorizar as ainda não avaliadas. Pessoas autenticadas podem cadastrar receitas e comentar; administradores aprovam conteúdos do catálogo.",
		engineering: [
			"A primeira publicação reuniu Next.js na Vercel, API Express no Render, PostgreSQL no Neon e imagens no Cloudinary. O deploy exigiu ajustar a geração do Prisma Client, as migrações e o CORS entre os domínios.",
			"O armazenamento persistente de imagens resolveu a perda de uploads no sistema de arquivos efêmero do servidor. A API usa JWT e papéis para limitar ações administrativas.",
			"Uma etapa posterior documentou a execução com Docker Compose, incluindo Nginx, PostgreSQL, MinIO e RabbitMQ para processar imagens de forma assíncrona. A auditoria dessa configuração usa DynamoDB.",
		],
		result:
			"A versão web pode ser aberta pelo endereço da Vercel. O repositório também documenta a configuração com Docker Compose e suas evidências de execução local.",
		team: "Projeto acadêmico desenvolvido por Arthur Nunes, João Igor Almeida Gomes, Marcos Antonio Alencar da Rocha Junior e Samyra Vitória Lima de Almeida. Arthur liderou a parte técnica e trabalhou no backend e na publicação.",
		image: "smash-or-pass.png",
		imageAlt:
			"Página inicial do Smash or Pass, capturada no repositório do produto",
		imageSource: "repository",
		tags: ["React", "TypeScript", "Node.js", "PostgreSQL", "Prisma"],
		repository: "https://github.com/ArthurViniNunes/smash-or-pass/",
		demo: "https://smash-or-pass-lemon.vercel.app/",
		demoLabel: "Abrir aplicação",
		sourceNote:
			"Fontes: relato de Arthur no LinkedIn sobre o deploy e guia Docker Compose do repositório. A captura do repositório mostra a versão anterior.",
		status: "documentado",
	},
	{
		slug: "year-in-code",
		title: "Year in Code",
		kind: "Retrospectiva interativa",
		summary:
			"Uma retrospectiva do GitHub que transforma contribuições públicas em capítulos sobre atividade, projetos e linguagens, com um pôster para baixar.",
		problem:
			"O calendário do GitHub mostra a atividade por dia. Uma retrospectiva precisa dar contexto a esses números e mostrar padrões que sejam fáceis de entender e compartilhar.",
		solution:
			"O visitante informa um usuário do GitHub e escolhe o ano. A retrospectiva mostra períodos de maior atividade, sequências de contribuições, linguagens e projetos. No fim, é possível baixar um pôster em formato quadrado ou vertical.",
		engineering: [
			"React e Vite compõem uma aplicação bilíngue e estática. O navegador consulta a API pública do GitHub e um serviço de calendário de contribuições.",
			"O pôster é desenhado em Canvas e exportado como PNG. A interface respeita a preferência por movimento reduzido.",
			"O ranking compara commits públicos com uma amostra de perfis e apresenta o tamanho da amostra e a data de corte.",
		],
		result: "Aplicação publicada no Cloudflare Pages em português e inglês.",
		image: "year-in-code.webp",
		imageAlt:
			"Página inicial do Year in Code com um campo para informar o usuário do GitHub e escolher o ano",
		imageSource: "production",
		tags: ["React", "Vite", "GitHub API", "Canvas", "Cloudflare"],
		demo: "https://yearincode.pages.dev/",
		demoLabel: "Criar retrospectiva",
		sourceNote:
			"Descrição conferida no código e no README do projeto. Captura da página pública em 06/12/2026.",
		status: "documentado",
	},
	{
		slug: "dona-sobrancelha",
		title: "Dona Sobrancelha",
		kind: "Site comercial",
		summary:
			"Site do estúdio Dona Sobrancelha em Fortaleza, com procedimentos, apresentação da equipe e agendamento pelo WhatsApp.",
		problem:
			"Quem chega ao estúdio por uma rede social precisa encontrar os procedimentos, o endereço e o canal de agendamento com facilidade no celular.",
		solution:
			"Reuni procedimentos, fotos da equipe, localização e acesso ao Instagram em uma página com atalho de agendamento pelo WhatsApp.",
		engineering: [
			"O site usa HTML, CSS e JavaScript e é servido diretamente a partir de arquivos estáticos.",
			"O GitHub Actions publica a pasta pública no Cloudflare Pages sem uma etapa de compilação.",
		],
		result:
			"Site público com navegação por procedimentos, estúdio e localização.",
		image: "dona-sobrancelha.webp",
		imageAlt:
			"Página inicial do estúdio Dona Sobrancelha com foto, apresentação e botão de agendamento",
		imageSource: "production",
		tags: ["HTML", "CSS", "JavaScript", "Cloudflare"],
		repository: "https://github.com/ArthurViniNunes/dona-sombrancelha",
		demo: "https://donasobrancelhaa.pages.dev/",
		demoLabel: "Visitar o site",
		sourceNote:
			"README, workflow e página publicada conferidos em 06/12/2026, data da captura.",
		status: "documentado",
	},
	{
		slug: "quadrafacil",
		title: "QuadraFácil",
		kind: "Reservas esportivas",
		summary:
			"Sistema de agendamento de quadras esportivas com consulta de horários, reservas e painel administrativo.",
		problem:
			"Centralizar a agenda de quadras e ajudar jogadores e administradores a evitar reservas com horários sobrepostos.",
		solution:
			"Jogadores consultam quadras por data e gerenciam suas reservas. Administradores acompanham indicadores, mantêm cadastros e consultam as reservas do sistema.",
		engineering: [
			"Frontend em React e Material UI, com API Express e persistência em PostgreSQL via Prisma.",
			"A aplicação verifica a sobreposição de horários ao criar ou atualizar reservas. O banco impede a duplicação exata de um intervalo para a mesma quadra e data.",
		],
		result:
			"Entrega acadêmica com código, modelo de dados e instruções de execução no repositório.",
		team: "Projeto em equipe do Squad 03 no desafio DFS-2026.2 do Avanti Bootcamp Full Stack, do Instituto Atlântico.",
		image: "quadrafacil.webp",
		imageAlt:
			"Página inicial do QuadraFácil com apresentação do sistema de reserva de quadras",
		imageSource: "repository",
		tags: ["React", "Node.js", "PostgreSQL", "Prisma"],
		repository:
			"https://github.com/ArthurViniNunes/sports-court-booking-system",
		sourceNote:
			"README do projeto e relato de apresentação do Squad 03 no LinkedIn de Arthur. Captura da aplicação executada localmente a partir do repositório público.",
		status: "documentado",
	},
	{
		slug: "open-cv-template",
		title: "Open CV Template",
		kind: "Código aberto",
		summary:
			"Modelo de currículo responsivo e pronto para impressão, em HTML, CSS e JavaScript, para copiar, personalizar e publicar.",
		problem:
			"Estudantes e profissionais precisam de uma maneira simples de criar um currículo online e gerar uma versão adequada para impressão.",
		solution:
			"O repositório oferece um modelo editável e um guia de personalização. A mesma página funciona como currículo online e como ponto de partida para a versão impressa.",
		engineering: [
			"HTML, CSS e JavaScript sem bibliotecas externas. As regras de impressão são mantidas na folha de estilos do próprio modelo.",
			"Os arquivos estáticos podem ser publicados pelo GitHub Pages. O projeto usa licença MIT.",
		],
		result:
			"Modelo em código aberto com instruções de uso e exemplo de currículo publicado.",
		image: "open-cv-template.webp",
		imageAlt:
			"Modelo de currículo no navegador, com campos de exemplo e opção de impressão",
		imageSource: "repository",
		tags: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
		repository: "https://github.com/ArthurViniNunes/open-CV-template",
		demo: "https://arthurvininunes.github.io/Curriculum-Vitae/",
		demoLabel: "Ver exemplo publicado",
		sourceNote:
			"README e publicação de lançamento no LinkedIn de Arthur. A captura usa os dados de exemplo do template.",
		status: "documentado",
	},
	{
		slug: "home-expense-control",
		title: "Home Expense Control",
		kind: "Finanças residenciais",
		summary:
			"Pessoas, receitas, despesas e saldos reunidos em uma aplicação para acompanhar os gastos de uma residência.",
		problem:
			"Registrar movimentações de diferentes pessoas e consultar os resultados financeiros sem perder as regras de cada operação.",
		solution:
			"A aplicação permite cadastrar pessoas e transações, filtrar movimentações e consultar totais gerais e individuais. A interface mantém os filtros após cadastro, edição ou exclusão.",
		engineering: [
			"Valores monetários são persistidos em centavos inteiros e convertidos em um ponto central. A escolha evita arredondamentos de ponto flutuante e mantém filtros e totais na mesma precisão, com o custo de converter os números na fronteira da API.",
			"Regras como o bloqueio de receitas para menores de idade são protegidas pela API; a interface também valida os dados de entrada.",
			"O repositório inclui testes do back-end e uma rotina de CI que verifica build, testes e lint.",
		],
		result:
			"O repositório documenta os fluxos, as regras de negócio e as verificações automatizadas. Não há métrica pública de uso ou impacto.",
		image: "home-expense.webp",
		imageAlt:
			"Painel do Home Expense Control em uma captura da versão anterior",
		tags: ["React", "TypeScript", ".NET", "SQLite", "Testes"],
		repository: "https://github.com/ArthurViniNunes/home-expense-control",
		sourceNote:
			"Fontes: README e docs/architecture.md do repositório, revistos em 14/10/2026. Imagem histórica do portfólio anterior, ainda não comparada com a interface atual.",
		status: "documentado",
	},
	{
		slug: "kanban-realtime",
		title: "Kanban Realtime",
		kind: "Gestão colaborativa de tarefas",
		summary:
			"Boards, colunas e cards em uma aplicação Full Stack com atualização entre participantes do mesmo board.",
		problem:
			"Organizar trabalho em boards compartilhados, com acesso autorizado, ordem consistente dos cards e atualização para participantes conectados.",
		solution:
			"O projeto reúne cadastro e login, boards com membros e papéis, colunas e cards arrastáveis. A página do board recebe eventos via Socket.IO e sincroniza o estado após a conexão.",
		engineering: [
			"A API verifica a participação no board antes de permitir acesso. Papéis de proprietário, administrador e membro delimitam a gestão de participantes; isso impede que conhecer o identificador de um board conceda acesso.",
			"A movimentação de cards ocorre em uma transação: a API valida origem, destino e posição, reindexa as colunas e só depois emite o evento. Assim, outros clientes recebem a mudança após a persistência, sem aceitar movimentos entre boards.",
			"O frontend usa Socket.IO para entrar na sala do board, recuperar um snapshot ao conectar e receber alterações de cards, colunas, membros e presença. O snapshot recompõe o estado quando uma conexão é retomada.",
		],
		result:
			"O código inclui colaboração em tempo real no board e testes de acesso, membros e movimentação de cards. Não há métrica pública de uso nem validação de uma implantação hospedada.",
		image: "kanban-realtime.webp",
		imageAlt: "Board do Kanban Realtime em uma captura da versão anterior",
		tags: ["React", "TypeScript", "Node.js", "PostgreSQL", "Autenticação"],
		repository: "https://github.com/ArthurViniNunes/kanban-realtime",
		sourceNote:
			"Fontes: README e código de BoardPage, Socket.IO, acesso e movimentação de cards, revistos em 14/10/2026. Imagem histórica ainda não comparada com a interface atual.",
		status: "documentado",
	},
	{
		slug: "plateia-ingressos",
		title: "Plateia Ingressos",
		kind: "Eventos e ingressos",
		summary:
			"Plataforma de eventos e ingressos para um desafio técnico, da escolha de assentos à validação na portaria.",
		problem:
			"Permitir que organizadores publiquem eventos e que clientes reservem lugares sem dupla ocupação, concluam uma compra simulada e apresentem um ingresso verificável na entrada.",
		solution:
			"A aplicação React atende clientes, organizadores e portaria. Uma API em Node.js e PostgreSQL integra o catálogo da Ticketmaster, mantém reservas temporárias, simula pagamentos e emite ingressos com QR Code para validação manual ou por câmera.",
		engineering: [
			"Reservas bloqueiam até quatro assentos por dez minutos, com o PostgreSQL como fonte de disponibilidade. O prazo libera compras abandonadas, enquanto a transação e o bloqueio dos lugares impedem que reservas concorrentes ocupem o mesmo assento.",
			"O pagamento é simulado, sem transação financeira real. Após aprovação, a API emite um ingresso por assento; recusa ou expiração devolve os lugares ao catálogo. Essa escolha entrega o fluxo exigido pelo desafio sem integrar um provedor financeiro.",
			"O QR Code aponta para um ingresso compartilhável com código opaco. A portaria consulta o estado no servidor para rejeitar reutilização e ingressos de eventos cancelados.",
		],
		result:
			"A demonstração pública tem um catálogo visual inspirado em cartazes de eventos. O fluxo de compra usa pagamento simulado, sem cobrança real.",
		image: "plateia-atual.webp",
		imageAlt:
			"Página inicial do Plateia com apresentação da agenda de eventos em amarelo e azul",
		imageSource: "production",
		tags: ["React", "TypeScript", "Node.js", "PostgreSQL", "Ingressos"],
		repository: "https://github.com/ArthurViniNunes/plateia",
		demo: "https://plateia-ingressos.vercel.app/",
		sourceNote:
			"Fontes: README, ADRs e testes do repositório Plateia. Captura da página pública em 06/12/2026.",
		status: "documentado",
	},
];

function baseProject(slug: string): Project {
	const project = projects.find((item) => item.slug === slug);
	if (!project) throw new Error(`Unknown project translation: ${slug}`);
	return project;
}

const english: Project[] = [
	{
		...baseProject("judo-exam-platform"),
		kind: "Flagship product",
		summary:
			"A judo exam platform that takes students from study to belt promotion and helps instructors organize events, assess students on their phones and track progress.",
		problem:
			"The exam process combined large matrices, scattered forms and results that were hard to consolidate. On the same day, multiple evaluators need to work from their phones, preserve authorship, tolerate unstable connectivity and follow candidates — including minors without email — without mixing up attendance, execution, scores and final outcomes.",
		solution:
			"The student portal brings together study materials, theory exams and assessment history. On exam day, staff manage registration and attendance, assign tasks, record technical assessments and kata scoring, and track grades and promotions. Evaluators can keep drafts on their devices and sync when the connection returns.",
		engineering: [
			"The static Next.js and React frontend is deployed to Cloudflare Pages. The API runs on Cloudflare Workers with D1. The delivery pipeline publishes the frontend and applies versioned database migrations.",
			"The code follows a capability-oriented modular monolith. Identity, theory, assessments, events and administration each own routes, use cases and repositories, while scoring rules remain pure and testable.",
			"Authentication separates student and professional contexts over one identity. The API derives authorship from the session, enforces RBAC, stores session token hashes only and protects passwords with PBKDF2 and an individual salt.",
			"Event operations combine task ownership, idempotent writes and an offline queue on the device. The official catalog is versioned in code, and corrections preserve revisions and audit history instead of silently overwriting records.",
			"GitHub Actions runs tests, lint, type checks and builds. ADRs, C4 diagrams and the runbook document decisions, operations and recovery.",
		],
		result:
			"Ryogan is live and serves Associação Judô Rogério Cruz. The demo and acceptance testing use separate environments with fictional data. Expansion to other academies is in preparation. A jiu-jitsu version is at the requirements research stage.",
		team: "Paulo Victor R. Alexandre conceived the platform for Associação Judô Rogério Cruz. Arthur Nunes develops Ryogan and is responsible for the architecture and implementation shown here.",
		tags: [
			"Next.js",
			"TypeScript",
			"Cloudflare Workers",
			"D1",
			"React",
			"Cloudflare",
			"Architecture",
		],
		demoLabel: "Visit Ryogan",
		imageAlt:
			"Ryogan homepage with the headline From study to belt exam and sign-in links for students and evaluators",
		sourceNote:
			"Code, architecture decisions and production status checked against the repository. Public homepage captured on December 6, 2026.",
		architecture: {
			intro:
				"Decisions are not presented as a final stack description alone. The repository keeps the context, rejected alternatives and consequences that guided each product change.",
			decisions: [
				{
					title: "Workers and D1 as a low-operations platform",
					description:
						"A static frontend and edge API reduce owned infrastructure; D1 provides relational data and versioned migrations.",
					href: "https://github.com/ArthurViniNunes/judo-exam-platform/blob/main/docs/architecture/adr/001-cloudflare-workers-d1.md",
				},
				{
					title: "A modular monolith before microservices",
					description:
						"Business capabilities have explicit boundaries without paying the operational cost of distributed services too early.",
					href: "https://github.com/ArthurViniNunes/judo-exam-platform/blob/main/docs/architecture/adr/003-monolito-modular.md",
				},
				{
					title: "Offline assessment and idempotent synchronization",
					description:
						"Drafts remain on the device during network failures and can be retried without creating duplicate assessments.",
					href: "https://github.com/ArthurViniNunes/judo-exam-platform/blob/main/docs/architecture/adr/006-offline-first-sync.md",
				},
				{
					title: "Student identity without mandatory email",
					description:
						"A normalized name and password support children and namesakes, while professional access keeps its own email authorization.",
					href: "https://github.com/ArthurViniNunes/judo-exam-platform/blob/main/docs/architecture/adr/018-identidade-estudantil-sem-email.md",
				},
			],
			evidence: [
				{
					title: "Architecture and diagrams",
					description:
						"C4 context, containers, assessment sequence and data model.",
					href: "https://github.com/ArthurViniNunes/judo-exam-platform/blob/main/docs/architecture/README.md",
				},
				{
					title: "Architecture decision index",
					description:
						"Accepted, proposed and superseded decisions without erasing history.",
					href: "https://github.com/ArthurViniNunes/judo-exam-platform/blob/main/docs/architecture/adr/README.md",
				},
				{
					title: "Operations runbook",
					description:
						"Deployment, migrations, secrets, backup, recovery and diagnostics.",
					href: "https://github.com/ArthurViniNunes/judo-exam-platform/blob/main/docs/operations/runbook.md",
				},
				{
					title: "Product status and next steps",
					description:
						"Production status and preparation of the demo and acceptance-testing environments.",
					href: "https://github.com/ArthurViniNunes/judo-exam-platform/blob/main/docs/product/next-steps.md",
				},
			],
		},
	},
	{
		...baseProject("smash-or-pass"),
		kind: "Recipe discovery",
		summary:
			"Discover recipes with Smash or Pass, share your creations and explore a catalog of ingredients, preferences and allergens.",
		problem:
			"Make recipe discovery more direct while publishing, comments and moderation share a single platform.",
		solution:
			"A web application lets people rate recipes, undo the latest interaction and prioritize recipes they have not rated. Signed-in users can publish recipes and comments; administrators approve catalog content.",
		engineering: [
			"The first release combined Next.js on Vercel, an Express API on Render, PostgreSQL on Neon and images on Cloudinary. Deploying it required fixing Prisma Client generation, migrations and cross-domain CORS settings.",
			"Persistent image storage addressed the loss of uploaded files on the server's ephemeral filesystem. The API uses JWT and roles to restrict administrative actions.",
			"A later milestone documented a Docker Compose setup with Nginx, PostgreSQL, MinIO and RabbitMQ for asynchronous image processing. That setup uses DynamoDB for audit logs.",
		],
		result:
			"The web version is available on Vercel. The repository also documents the Docker Compose setup and includes evidence from a local run.",
		team: "An academic project built by Arthur Nunes, João Igor Almeida Gomes, Marcos Antonio Alencar da Rocha Junior and Samyra Vitória Lima de Almeida. Arthur took the technical lead and worked on the backend and deployment.",
		demoLabel: "Open application",
		imageAlt: "Smash or Pass home page, captured in the product repository",
		sourceNote:
			"Sources: Arthur's LinkedIn post on the deployment and the repository's Docker Compose guide. The repository screenshot shows the previous version.",
	},
	{
		...baseProject("year-in-code"),
		kind: "Interactive year in review",
		summary:
			"A GitHub year in review that turns public contributions into chapters about activity, projects and languages, with a downloadable poster.",
		problem:
			"The GitHub calendar displays activity day by day. A year in review needs to put the numbers in context and show patterns people can understand and share.",
		solution:
			"Visitors enter a GitHub username and pick a year. The story shows peak activity, contribution streaks, languages and projects. At the end, they can download a square or vertical poster.",
		engineering: [
			"React and Vite power the bilingual static app. The browser queries the public GitHub API and a contribution calendar service.",
			"The poster is drawn on Canvas and exported as a PNG. The interface respects reduced-motion preferences.",
			"The ranking compares public commits against a sample of profiles and displays the sample size and cutoff date.",
		],
		result: "Published on Cloudflare Pages in Portuguese and English.",
		imageAlt:
			"Year in Code homepage with fields for a GitHub username and year",
		demoLabel: "Create a recap",
		sourceNote:
			"Description checked against the source code and README. Public homepage captured on December 6, 2026.",
	},
	{
		...baseProject("dona-sobrancelha"),
		kind: "Business website",
		summary:
			"A website for the Dona Sobrancelha studio in Fortaleza, covering its services, team and booking through WhatsApp.",
		problem:
			"People arriving from social media need to find treatments, the address and a way to book on their phones.",
		solution:
			"I brought services, team photos, location and Instagram together on one page with a direct link to book via WhatsApp.",
		engineering: [
			"The site uses HTML, CSS and JavaScript and is served from static files.",
			"GitHub Actions deploys the public directory to Cloudflare Pages without a build step.",
		],
		result:
			"A live site with sections for services, the studio and directions.",
		imageAlt:
			"Dona Sobrancelha homepage showing a portrait, studio introduction and booking button",
		demoLabel: "Visit the site",
		sourceNote:
			"README, workflow and public site checked on December 6, 2026, when the screenshot was taken.",
	},
	{
		...baseProject("quadrafacil"),
		kind: "Sports court booking",
		summary:
			"A sports court booking system with availability, reservations and an administrative dashboard.",
		problem:
			"Centralize court schedules and help players and administrators avoid overlapping bookings.",
		solution:
			"Players view availability by date and manage bookings. Administrators monitor dashboard indicators, maintain records and view reservations.",
		engineering: [
			"React and Material UI on the frontend, with an Express API and PostgreSQL accessed through Prisma.",
			"The application checks for overlapping bookings on create and update. The database prevents exact duplicate time slots for the same court and date.",
		],
		result:
			"Bootcamp project with public source code, a data model and setup instructions.",
		team: "A team project by Squad 03 for the Avanti Full Stack Bootcamp's DFS-2026.2 challenge at Instituto Atlântico.",
		imageAlt:
			"QuadraFácil homepage introducing the sports court booking system",
		sourceNote:
			"Project README and Arthur's LinkedIn recap of Squad 03. Screenshot from a local run of the public repository.",
	},
	{
		...baseProject("open-cv-template"),
		kind: "Open source",
		summary:
			"A responsive, print-ready résumé template in HTML, CSS and JavaScript that anyone can copy, customize and publish.",
		problem:
			"Students and professionals need a simple way to create a résumé online and generate a version suited for printing.",
		solution:
			"The repository provides an editable template and a customization guide. The same page works as an online résumé and as the basis for a printed copy.",
		engineering: [
			"HTML, CSS and JavaScript with no external libraries. Print rules live in the template's own stylesheet.",
			"The static files can be published on GitHub Pages. The project uses the MIT license.",
		],
		result:
			"An open-source template with usage instructions and a published résumé example.",
		imageAlt:
			"Résumé template in the browser, showing placeholder fields and a print option",
		demoLabel: "View published example",
		sourceNote:
			"README and Arthur's launch post on LinkedIn. The screenshot uses the template's sample data.",
	},
	{
		...baseProject("home-expense-control"),
		kind: "Household finances",
		summary:
			"People, income, expenses and balances in an application for tracking household spending.",
		problem:
			"Record transactions for different people and review financial totals while preserving each operation's business rules.",
		solution:
			"The application manages people and transactions, filters entries and shows overall and individual totals. The interface preserves filters after creating, editing or deleting records.",
		engineering: [
			"Monetary values are stored as integer cents and converted at one boundary. This avoids floating-point rounding and keeps filters and totals at the same precision, at the cost of converting values at the API boundary.",
			"Rules such as preventing income entries for minors are enforced by the API; the interface also validates input.",
			"The repository includes back-end tests and a CI routine for builds, tests and lint.",
		],
		result:
			"The repository documents workflows, business rules and automated checks. No public usage or impact metrics are available.",
		imageAlt: "Home Expense Control dashboard from a previous version",
		tags: ["React", "TypeScript", ".NET", "SQLite", "Testing"],
		sourceNote:
			"Sources: repository README and docs/architecture.md, reviewed on October 14, 2026. Historical image from the previous portfolio, not yet compared with the current interface.",
	},
	{
		...baseProject("kanban-realtime"),
		kind: "Collaborative task management",
		summary:
			"Boards, columns and cards in a Full Stack application that updates across participants in the same board.",
		problem:
			"Organize work in shared boards with authorized access, consistent card ordering and updates for connected participants.",
		solution:
			"The project includes registration, login, boards with members and roles, columns and draggable cards. The board page receives Socket.IO events and synchronizes state after connecting.",
		engineering: [
			"The API checks board membership before granting access. Owner, admin and member roles govern member management, so knowing a board ID does not grant access.",
			"Card movement runs in a transaction: the API validates source, destination and position, reindexes columns and only then emits an event. Other clients receive the change after persistence, while cross-board moves are rejected.",
			"The frontend uses Socket.IO to join a board room, fetch a snapshot on connection and receive card, column, member and presence updates. The snapshot restores state when a connection resumes.",
		],
		result:
			"The code includes real-time board collaboration and tests for access, members and card movement. No public usage metrics or hosted deployment validation are available.",
		imageAlt: "Kanban Realtime board from a previous version",
		tags: ["React", "TypeScript", "Node.js", "PostgreSQL", "Authentication"],
		sourceNote:
			"Sources: repository README and BoardPage, Socket.IO, access and card movement code, reviewed on October 14, 2026. Historical image not yet compared with the current interface.",
	},
	{
		...baseProject("plateia-ingressos"),
		kind: "Events and tickets",
		summary:
			"An events and tickets platform built for a technical challenge, from seat selection to gate validation.",
		problem:
			"Let organizers publish events and customers reserve seats without double booking, complete a simulated purchase and present a verifiable ticket at the gate.",
		solution:
			"The React application serves customers, organizers and gate staff. A Node.js and PostgreSQL API integrates the Ticketmaster catalog, holds temporary reservations, simulates payments and issues QR-code tickets for manual or camera-based validation.",
		engineering: [
			"Reservations hold up to four seats for ten minutes, with PostgreSQL as the source of availability. The deadline frees abandoned purchases, while transactions and seat locks prevent concurrent reservations from taking the same seat.",
			"Payment is simulated, with no real financial transaction. On approval, the API issues one ticket per seat; rejection or expiry returns seats to the catalog. This meets the challenge's flow without integrating a payment provider.",
			"The QR code points to a shareable ticket with an opaque code. Gate validation checks server state to reject reuse and tickets for canceled events.",
		],
		result:
			"The public demo presents its catalog in a style inspired by event posters. Checkout uses simulated payments with no real charges.",
		imageAlt:
			"Plateia homepage introducing the event schedule in yellow and blue",
		tags: ["React", "TypeScript", "Node.js", "PostgreSQL", "Tickets"],
		sourceNote:
			"Sources: Plateia repository README, ADRs and tests. Public homepage captured on December 6, 2026.",
	},
];

export function getProjects(locale: Locale = "pt") {
	return locale === "en" ? english : projects;
}

export function getProject(slug: string | undefined, locale: Locale = "pt") {
	return getProjects(locale).find((project) => project.slug === slug);
}
