// EDITAR AQUI: troque todo o conteúdo abaixo pelas suas informações reais.

import canecasDemo from '../assets/projects/canecas/canecas-demo.webm';
import canecasInicio from '../assets/projects/canecas/canecas-00-inicio.png';
import divinityDemo from '../assets/projects/divinity/divinity-demo.webm';
import divinityPoster from '../assets/projects/divinity/divinity-poster.jpg';
import pingouDemo from '../assets/projects/pingou/pingou-demo.webm';
import pingouPoster from '../assets/projects/pingou/pingou-poster.jpg';

import rangoHero from '../assets/projects/rango-do-bicho/rango-00-hero.png';
import rangoProdutos from '../assets/projects/rango-do-bicho/rango-01-produtos.png';
import rangoHistoria from '../assets/projects/rango-do-bicho/rango-02-historia.png';
import rango03 from '../assets/projects/rango-do-bicho/rango-03.png';
import rango04 from '../assets/projects/rango-do-bicho/rango-04.png';
import rango05 from '../assets/projects/rango-do-bicho/rango-05.png';
import rango06 from '../assets/projects/rango-do-bicho/rango-06.png';
import rango07 from '../assets/projects/rango-do-bicho/rango-07.png';
import rango08 from '../assets/projects/rango-do-bicho/rango-08.png';
import rango09 from '../assets/projects/rango-do-bicho/rango-09.png';
import rango10 from '../assets/projects/rango-do-bicho/rango-10.png';
import rango11 from '../assets/projects/rango-do-bicho/rango-11.png';
import rango12 from '../assets/projects/rango-do-bicho/rango-12.png';

import popyHero from '../assets/projects/popy/popy-00-hero.png';
import popy01 from '../assets/projects/popy/popy-01.png';
import popy02 from '../assets/projects/popy/popy-02.png';
import popy03 from '../assets/projects/popy/popy-03.png';
import popy04 from '../assets/projects/popy/popy-04.png';
import popy05 from '../assets/projects/popy/popy-05.png';

import servicoSites from '../assets/services/sites-e-sistemas.webp';
import servicoPlacas from '../assets/services/placas-nfc.webp';
import servicoAutomacao from '../assets/services/automacao.webp';
import servicoGoogle from '../assets/services/google-meu-negocio.webp';

import realFoto1 from '../assets/clientes/foto-1104.jpg';
import realFoto2 from '../assets/clientes/foto-1106.jpg';
import houseVideo from '../assets/clientes/video-0805.mp4';
import housePoster from '../assets/clientes/video-0805-poster.jpg';
import leoVideo from '../assets/clientes/video-0868.mp4';
import leoPoster from '../assets/clientes/video-0868-poster.jpg';

export const about = {
  name: 'Luccas Madia',
  company: 'Madia Consultoria',
  heroDescription: 'Sites, sistemas, automação, Google Meu Negócio e placas NFC, feitos sob medida para o seu negócio.',
  role: 'Desenvolvedor & Consultor de Gestão',
  tagline: 'Desenvolvimento, Administração e Gestão de Projetos',
  bio: 'Desenvolvo sites e sistemas sob medida, com foco em automatizar processos e simplificar a rotina de pequenas e médias empresas. Uno experiência em desenvolvimento a uma visão de gestão, entregando soluções que funcionam bem e geram resultado real para o negócio.',
  projectsDelivered:6,
};

export const services = [
  {
    id: 'sites',
    image: servicoSites,
    title: 'Sites e Sistemas',
    short: 'Sob medida para o seu negócio.',
    description: 'Sites, catálogos e sistemas sob medida para o seu negócio.',
    icon: 'FaCode',
  },
  {
    id: 'automation',
    image: servicoAutomacao,
    title: 'Automação',
    short: 'Menos tarefa repetitiva.',
    description: 'Tarefas repetitivas resolvidas sozinhas, sem planilha manual.',
    icon: 'FaRobot',
  },
  {
    id: 'google-business',
    image: servicoGoogle,
    title: 'Google Meu Negócio',
    short: 'Ser encontrado no Google e no Maps.',
    description: 'Seu negócio aparecendo certo no Google e no Maps, sempre atualizado.',
    icon: 'FaMapMarkerAlt',
  },
  {
    id: 'nfc',
    image: servicoPlacas,
    title: 'Placas NFC',
    short: 'Avaliações com um toque.',
    description: 'Clientes avaliam no Google ou seguem no Instagram com um toque.',
    icon: 'MdNfc',
  },
];

export const projects = [
  {
    id: 'proj-1',
    title: 'Canecas da Dri',
    description:
      'Sistema desktop de gestão de estoque para uma loja de canecas personalizadas, com controle de insumos, produtos, pedidos, clientes, fornecedores e relatórios.',
    category: 'Sistemas',
    stack: ['Python', 'Tkinter/PyQt'],
    status: 'Em funcionamento',
    video: canecasDemo,
    cover: canecasInicio,
  },
  {
    id: 'proj-5',
    title: 'Divinity',
    description:
      'Catálogo online para uma loja de roupas fictícia, criado como vitrine do tipo de trabalho que faço: cada peça muda a cor do site, as coleções se abrem conforme a página desce e o pedido sai pronto no WhatsApp.',
    category: 'E-commerce',
    stack: ['Next.js', 'React', 'Tailwind CSS'],
    status: 'Em funcionamento',
    video: divinityDemo,
    poster: divinityPoster,
    liveUrl: 'https://divinity-catalogo.vercel.app/',
  },
  {
    id: 'proj-2',
    title: 'Rango do Bicho',
    description:
      'Site institucional e catálogo de produtos para uma casa de ração de bairro, com vitrine de produtos filtrável por categoria, carrinho e pedido direto via WhatsApp.',
    category: 'E-commerce',
    stack: ['Next.js', 'Banco de Dados'],
    status: 'Em desenvolvimento',
    liveUrl: 'https://rango-do-bicho-site.vercel.app/',
    images: [
      rangoHero,
      rangoProdutos,
      rangoHistoria,
      rango03,
      rango04,
      rango05,
      rango06,
      rango07,
      rango08,
      rango09,
      rango10,
      rango11,
      rango12,
    ],
  },
  {
    id: 'proj-3',
    title: 'Popy',
    description:
      'Landing page para uma marca de sucos naturais captar parceiros comerciais, com apresentação dos sabores, diferenciais da marca e formulário de contato, usando imagens de produto geradas por IA.',
    category: 'Landing page',
    stack: ['Next.js', 'Geração de imagens com IA'],
    status: 'Em desenvolvimento',
    liveUrl: 'https://popy-ladinpage.vercel.app/',
    images: [popyHero, popy01, popy02, popy03, popy04, popy05],
  },
  {
    id: 'proj-4',
    title: 'Sorveteria Pingou',
    description:
      'Cardápio digital para uma sorveteria fictícia, criado como vitrine do tipo de trabalho que faço: apresentação dos sabores com fotos reais dos produtos, navegação simples e visual atrativo.',
    category: 'Landing page',
    stack: ['HTML', 'CSS', 'JavaScript'],
    status: 'Em funcionamento',
    video: pingouDemo,
    poster: pingouPoster,
    liveUrl: 'https://www.luccasmadia.com.br/',
  },
];

export const skills = [
  {
    category: 'Gestão',
    items: [
      { name: 'Gestão de Projetos', icon: 'FaTasks' },
      { name: 'Excel Avançado', icon: 'FaFileExcel' },
      { name: 'Power BI', icon: 'FaChartBar' },
    ],
  },
  {
    category: 'Ferramentas',
    items: [
      { name: 'Git', icon: 'FaGitAlt' },
      { name: 'Figma', icon: 'FaFigma' },
      { name: 'Notion', icon: 'SiNotion' },
    ],
  },
];

// Fotos (donos/funcionários com a placa NFC) e depoimentos em vídeo.
// Arquivos em src/assets/clientes/. Formato de cada item:
// { id, type: 'photo' | 'video', src, poster?, duration?: '0:42', business, person?, service }
export const clientMedia = [
  {
    id: 'house-video',
    type: 'video',
    src: houseVideo,
    poster: housePoster,
    duration: '0:13',
    business: 'House Hamburgueria',
    service: 'Placa NFC',
  },
  { id: 'real-foto-1', type: 'photo', src: realFoto1, business: 'Real Assessoria', service: 'Placa NFC' },
  {
    id: 'leo-video',
    type: 'video',
    src: leoVideo,
    poster: leoPoster,
    duration: '0:14',
    business: 'Leo Espetos',
    service: 'Placa NFC',
  },
  { id: 'real-foto-2', type: 'photo', src: realFoto2, business: 'Real Assessoria', service: 'Placa NFC' },
];

// ATUALIZAR À MÃO: nota, total e avaliações não se atualizam sozinhos.
// Copie do perfil no Google. O bloco só aparece com 2 avaliações ou mais.
// Formato de cada avaliação: { id, author, rating: 1-5, text, date: 'YYYY-MM' }
export const googleReviews = {
  // copiado em 09/12/2026
  rating: 5,
  total: 2,
  profileUrl: 'https://share.google/y5GVilCadsr4iO1fs',
  writeReviewUrl: 'https://g.page/r/CdRYSnNP5nGoEBM/review',
  items: [
    {
      id: 'janaina-souza',
      author: 'Janaina Souza',
      rating: 5,
      text: 'Excelente trabalho! Fiquei muito satisfeita com o resultado da placa. Serviço de qualidade, capricho, atenção e profissionalismo. Recomendo de olhos fechados! 👏😊',
      date: '2026-11',
    },
    {
      id: 'janaina-vilela',
      author: 'Janaina Vilela',
      rating: 5,
      text: 'Excelente profissional, atencioso gostei muito serviço parabéns luccas',
      date: '2026-11',
    },
  ],
};

export const socials = {
  whatsapp: 'https://wa.me/5567998746300',
  linkedin: 'https://www.linkedin.com/in/luccas-madia-b0229739b',
  github: 'https://github.com/LuccasMadia',
  instagram: 'https://www.instagram.com/madia.consultoria/',
};
