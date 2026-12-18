export type Service = {
  id: string;
  name: string;
  durationMin: number;
};

export type ServiceCategory = {
  id: string;
  name: string;
  tabLabel: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  services: Service[];
};

export type GalleryItem = {
  src: string;
  alt: string;
  width: number;
  height: number;
  objectPosition?: string;
};

export const site = {
  name: "Dom F Barber Club",
  shortName: "Dom F",
  tagline: "Barbearia premium em Fortaleza",
  instagramHandle: "@domfbarberclub",
  instagramUrl: "https://www.instagram.com/domfbarberclub/",
  bookingUrl: "https://app.orbeauty.com.br/agendar/domf-barberclub",
  whatsappNumber: "5585996384896",
  whatsappDisplay: "(85) 99638-4896",
  whatsappUrl:
    "https://wa.me/5585996384896?text=" +
    encodeURIComponent("Olá! Gostaria de agendar um horário na Dom F Barber Club."),
  address: {
    street: "Rua Cônego Braveza, 526",
    neighborhood: "Cidade dos Funcionários",
    city: "Fortaleza",
    region: "CE",
    postalCode: "60822-815",
    line: "Rua Cônego Braveza, 526 · Fortaleza, CE",
  },
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("Rua Cônego Braveza, 526 - Fortaleza, CE"),
  mapsEmbedUrl:
    "https://www.google.com/maps?q=" +
    encodeURIComponent("Rua Cônego Braveza, 526 - Fortaleza, CE") +
    "&z=16&output=embed",
  hours: [
    { days: "Segunda a sexta", time: "09h às 19h" },
    { days: "Sábado", time: "09h às 17h" },
  ],
} as const;

export const navLinks = [
  { href: "#clube", label: "O clube" },
  { href: "#servicos", label: "Serviços" },
  { href: "#galeria", label: "Galeria" },
  { href: "#agendar", label: "Agendar" },
  { href: "#contato", label: "Contato" },
] as const;

export const serviceCategories: ServiceCategory[] = [
  {
    id: "cortes",
    name: "Cortes",
    tabLabel: "Cortes",
    image: "/images/corte-e-barba.webp",
    imageAlt:
      "Cliente da Dom F Barber Club com corte de cabelo e barba alinhados, sentado na cadeira da barbearia",
    imagePosition: "42% 44%",
    services: [
      { id: "acabamento-corte", name: "Acabamento de corte", durationMin: 35 },
      { id: "corte-de-cabelo", name: "Corte de cabelo", durationMin: 45 },
      { id: "corte-e-barba", name: "Corte e barba", durationMin: 60 },
      { id: "corte-e-barboterapia", name: "Corte e barboterapia", durationMin: 70 },
    ],
  },
  {
    id: "barba",
    name: "Barba",
    tabLabel: "Barba",
    image: "/images/barboterapia.webp",
    imageAlt:
      "Profissional da Dom F aplicando espuma e cuidando da barba de um cliente na cadeira",
    imagePosition: "46% 42%",
    services: [
      { id: "barba", name: "Barba", durationMin: 45 },
      { id: "barboterapia", name: "Barboterapia", durationMin: 45 },
      { id: "pigmentacao-da-barba", name: "Pigmentação da barba", durationMin: 35 },
    ],
  },
  {
    id: "coloracao",
    name: "Coloração",
    tabLabel: "Coloração",
    image: "/images/coloracao.webp",
    imageAlt: "Cliente da Dom F Barber Club com luzes loiras no cabelo",
    imagePosition: "50% 8%",
    services: [
      { id: "luzes", name: "Luzes", durationMin: 120 },
      { id: "platinado", name: "Platinado", durationMin: 120 },
    ],
  },
  {
    id: "cuidados-capilares",
    name: "Cuidados capilares",
    tabLabel: "Cuidados capilares",
    image: "/images/cuidados-capilares.webp",
    imageAlt:
      "Cliente da Dom F Barber Club durante uma hidratação capilar na cadeira da barbearia",
    imagePosition: "50% 18%",
    services: [
      { id: "hidratacao", name: "Hidratação", durationMin: 40 },
      { id: "selagem", name: "Selagem", durationMin: 80 },
    ],
  },
  {
    id: "estetica-facial",
    name: "Estética facial",
    tabLabel: "Estética facial",
    image: "/images/estetica-facial.webp",
    imageAlt:
      "Profissional da Dom F realizando depilação de nariz em um cliente com luvas descartáveis",
    imagePosition: "62% 44%",
    services: [
      { id: "depilacao-de-nariz", name: "Depilação de nariz", durationMin: 15 },
      { id: "limpeza-de-pele", name: "Limpeza de pele", durationMin: 30 },
      { id: "sobrancelha", name: "Sobrancelha", durationMin: 30 },
    ],
  },
];

export const galleryItems: GalleryItem[] = [
  {
    src: "/images/clube-interior.webp",
    alt: "Interior da Dom F Barber Club com cadeiras, espelhos redondos e iluminação âmbar",
    width: 360,
    height: 640,
    objectPosition: "50% 55%",
  },
  {
    src: "/images/clube-corte.webp",
    alt: "Barbeiro da Dom F finalizando o corte de um cliente na cadeira",
    width: 480,
    height: 640,
    objectPosition: "50% 45%",
  },
  {
    src: "/images/clube-equipe.webp",
    alt: "Duas pessoas sorrindo à porta da Dom F Barber Club",
    width: 361,
    height: 640,
    objectPosition: "50% 64%",
  },
  {
    src: "/images/clube-cadeira.webp",
    alt: "Cadeira e capa com a marca Dom F Barber Club em primeiro plano",
    width: 360,
    height: 640,
    objectPosition: "50% 60%",
  },
  {
    src: "/images/clube-logo.webp",
    alt: "Marca da Dom F Barber Club gravada em couro verde",
    width: 512,
    height: 640,
    objectPosition: "50% 50%",
  },
];

export const serviceCount = serviceCategories.reduce(
  (total, category) => total + category.services.length,
  0,
);
