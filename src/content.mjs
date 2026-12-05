export const email = 'info@worldit.com.ar';
export const phone = '+541155990107';
export const whatsapp = 'https://wa.me/541155990107';

export const slides = [
  {
    image: 'hero-cabling.webp',
    eyebrow: 'Bienvenido a la innovación en servicios informáticos',
    title: 'Instalaciones Tecnológicas',
    accent: 'WORLD IT',
    text: 'Realizamos el cableado y estructurado de la red de su empresa, cumpliendo con los estándares de homologación de la industria.',
    action: 'Quiero una cotización',
  },
  {
    image: 'hero-offices.webp',
    eyebrow: 'Realícenos su consulta',
    title: 'Equipamiento de salas y oficinas',
    text: 'Instalamos la infraestructura necesaria en salas y oficinas para el uso adecuado y eficaz de los equipos informáticos.',
    action: 'Consulte',
  },
];

export const about = 'WORLD IT nace de la necesidad que presentan las empresas para poder estructurar y conectar las telecomunicaciones de manera eficiente.';

export const categories = {
  'sin-categoria': 'Sin categoría',
  imagenes: 'Imágenes',
};

const photo = (file, alt, width, height) => ({ file, alt, width, height });

export const posts = [
  {
    slug: 'instalaciones-de-ap-outdoor-e-indoor',
    title: 'Instalaciones de AP Outdoor e indoor',
    date: '2022-08-02',
    category: 'sin-categoria',
    blocks: [[photo('access-point.webp', 'Punto de acceso inalámbrico instalado en un techo', 1024, 576)]],
  },
  {
    slug: 'instalaciones-de-fibra-optica',
    title: 'Instalaciones de fibra óptica',
    date: '2022-07-21',
    category: 'imagenes',
    blocks: [
      [photo('fiber-installation.webp', 'Ilustración de una instalación de fibra óptica', 410, 261)],
      [photo('fiber-splicer.webp', 'Fusionadora de fibra óptica', 786, 800)],
    ],
  },
  {
    slug: 'cableado-estructurado',
    title: 'Ofrecemos servicio de Mantenimiento de Redes',
    date: '2022-07-21',
    category: 'sin-categoria',
    blocks: [
      [photo('network-racks.webp', 'Racks de equipos y cableado de red', 1024, 701)],
      'Realizamos instalaciones de equipos de red, tanto routers, switches, access point, como también cableado estructurado categoría 5e, 6, 6a y fibra óptica.',
      [photo('cabling.webp', 'Cableado estructurado', 399, 300)],
    ],
  },
  {
    slug: 'imagenes',
    title: 'Centro de Procesamiento de Datos',
    date: '2022-07-15',
    category: 'imagenes',
    blocks: [
      'En World IT, adaptamos y convertimos tu sala en un cuarto de cableado acorde a las normas vigentes.\nUn Data Center es, tal y como su nombre indica, un “centro de datos” o “Centro de Procesamiento de Datos” (CPD).',
      [photo('data-center-1.webp', 'Instalación en un centro de datos', 1200, 1600), photo('data-center-2.webp', 'Cableado y equipos del centro de datos', 1200, 1600)],
    ],
  },
  {
    slug: 'alarmas-y-camaras-de-seguridad',
    title: 'Instalación, soporte técnico y mantenimiento de sistemas de video vigilancia.',
    date: '2022-07-14',
    category: 'sin-categoria',
    blocks: [
      'Somos una empresa proveedora de sistemas de seguridad y control basados en la videovigilancia.\nInstalamos cámaras de vigilancia analógicas con DVR y cámaras de seguridad IP con NVR.',
      [photo('security-1.webp', 'Instalación de videovigilancia', 1024, 576), photo('security-2.webp', 'Equipo de seguridad instalado', 576, 1024)],
      [photo('security-3.webp', 'Instalación de cámaras de seguridad', 1024, 576)],
    ],
  },
];

export const archives = [
  { path: '/2022/08/', label: 'agosto 2022', month: 'Ago', prefix: '2022-08' },
  { path: '/2022/07/', label: 'julio 2022', month: 'Jul', prefix: '2022-07' },
];

export const archiveFor = (date) => archives.find(({ prefix }) => date.startsWith(prefix));
