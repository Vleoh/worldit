export const email = 'info@worldit.com.ar';
export const whatsapp = 'https://wa.me/5491122743626';
export const contactEndpoint = 'https://formspree.io/f/xrbgpljq';

export const displayPhone = '+54 9 11 2274-3626';

export const generalDescription = 'Instalaciones tecnológicas y telecomunicaciones para empresas. Cableado estructurado, fibra óptica, redes Wi-Fi, centros de datos y videovigilancia.';

export const categories = {
  'sin-categoria': 'Sin categoría',
  imagenes: 'Imágenes',
};

const photo = (file, alt, width, height) => ({ file, alt, width, height });

export const posts = [
  {
    slug: 'instalaciones-de-ap-outdoor-e-indoor',
    title: 'Instalaciones de AP Outdoor e indoor',
    name: 'Wi-Fi interior y exterior',
    eyebrow: 'Conectividad inalámbrica',
    icon: 'wifi',
    summary: 'Instalación de puntos de acceso para conectar espacios interiores y exteriores.',
    detailTitle: 'Puntos de acceso para distintos espacios',
    detail: 'Los puntos de acceso se incorporan a la red para ofrecer conectividad inalámbrica. En la imagen se muestra un equipo montado en altura.',
    tags: ['Access points', 'Redes Wi-Fi', 'Indoor y outdoor'],
    cover: photo('access-point.webp', 'Punto de acceso instalado bajo una estructura metálica', 1024, 576),
    date: '2022-08-02',
    category: 'sin-categoria',
    blocks: [[photo('access-point.webp', 'Punto de acceso inalámbrico instalado en un techo', 1024, 576)]],
  },
  {
    slug: 'instalaciones-de-fibra-optica',
    title: 'Instalaciones de fibra óptica',
    name: 'Fibra óptica',
    eyebrow: 'Redes de fibra',
    icon: 'fiber',
    summary: 'Instalación de fibra óptica para la infraestructura de telecomunicaciones de tu empresa.',
    detailTitle: 'Tendido de redes de fibra óptica',
    detail: 'La fibra óptica permite enlazar distintos puntos de una instalación. Las imágenes muestran una fusionadora y una ilustración de un tendido.',
    tags: ['Fibra óptica', 'Instalación', 'Fusión de fibra'],
    cover: photo('fiber-splicer.webp', 'Fusionadora de fibra óptica', 786, 800),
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
    name: 'Cableado y redes',
    eyebrow: 'Infraestructura de red',
    icon: 'network',
    summary: 'Cableado estructurado e instalación y mantenimiento de equipos para la red de tu empresa.',
    detailTitle: 'Instalación y mantenimiento de redes',
    tags: ['Cat 5e, 6 y 6a', 'Routers y switches', 'Mantenimiento'],
    cover: photo('hero-offices.webp', 'Racks de equipos de red con cableado organizado', 1573, 1077),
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
    name: 'Centros de datos',
    eyebrow: 'Salas técnicas',
    icon: 'server',
    summary: 'Acondicionamiento de salas técnicas y cuartos de cableado, con infraestructura para equipos informáticos.',
    detailTitle: 'Acondicionamiento de salas técnicas',
    tags: ['Salas técnicas', 'Cableado', 'Equipamiento informático'],
    cover: photo('data-center-1.webp', 'Racks y equipos instalados en una sala técnica', 1200, 1600),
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
    name: 'Videovigilancia',
    eyebrow: 'Seguridad electrónica',
    icon: 'camera',
    summary: 'Instalación y soporte de cámaras IP y sistemas analógicos con grabación NVR o DVR.',
    detailTitle: 'Instalación y soporte de sistemas de seguridad',
    tags: ['Cámaras IP', 'Cámaras analógicas', 'DVR y NVR'],
    cover: photo('security-1.webp', 'Cámara de seguridad instalada en una pared', 1024, 576),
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

const serviceOrder = [
  'cableado-estructurado',
  'instalaciones-de-fibra-optica',
  'instalaciones-de-ap-outdoor-e-indoor',
  'imagenes',
  'alarmas-y-camaras-de-seguridad',
];

export const services = serviceOrder.map((slug) => posts.find((post) => post.slug === slug));
