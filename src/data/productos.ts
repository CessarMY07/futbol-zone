export interface producto {
  id: number;
  categoria: string;
  categoriaSlug: string,
  nombre: string;
  precio: string;
  descripcion: string;
  imagen: string;
}

export const productos = [
  // index.astro
  {
    id: 1,
    categoria: "La Liga",
    categoriaSlug: "la-liga",
    nombre: "Camiseta Real Madrid",
    precio: "$135",
    descripcion: "Camiseta titular version Fan Temporada 24/25",
    imagen: "/img/index/real_madrid.png"
  },
  {
    id: 2,
    categoria: "Premier League",
    categoriaSlug: "premier-league",
    nombre: "Camiseta Manchester United",
    precio: "$126",
    descripcion: "Camiseta titular version Fan Temporada 23/24",
    imagen: "/img/index/manchester_united.webp"
  },
  {
    id: 3,
    categoria: "Serie A",
    categoriaSlug: "serie-a",
    nombre: "Camiseta  Inter de Milan",
    precio: "$110",
    descripcion: "Camiseta titular version Fan Temporada 25/26",
    imagen: "/img/index/inter_milan.png"
  },
  {
    id: 4,
    categoria: "Balon Ligas",
    categoriaSlug: "balon-ligas",
    nombre: "Balon de La Liga",
    precio: "$55",
    descripcion: "Balon original de la liga de españa Temporada 25/26",
    imagen: "/img/index/balon_LaLiga.png"
  },
  {
    id: 5,
    categoria: "Balon Ligas",
    categoriaSlug: "balon-ligas",
    nombre: "Balon de la Premier League",
    precio: "$60",
    descripcion: "Balon de la liga de inglaterra temporada 24/25",
    imagen: "/img/index/balon_Premier.jpg"
  },
  {
    id: 6,
    categoria: "Balon Ligas",
    categoriaSlug: "balon-ligas",
    nombre: "Balon de la Bundesliga",
    precio: "$45",
    descripcion: "Balon de la liga de inglaterra temporada 24/25",
    imagen: "/img/index/balon_Bundesliga.png"
  },

  // camisetas.astro
  {
    id: 7,
    categoria: "Liga Pro",
    categoriaSlug: "liga-pro",
    nombre: "Camiseta Liga de Quito",
    precio: "$50",
    descripcion: "Camiseta titular Liga de Quito version fan temporada 25/26",
    imagen: "/img/camisetas/liga25_26.png"
  },
  {
    id: 8,
    categoria: "Liga Pro",
    categoriaSlug: "liga-pro",
    nombre: "Camiseta Barcelona SC",
    precio: "$45",
    descripcion: "Camiseta titular Barcelona SC version fan temporada 25/26",
    imagen: "/img/camisetas/barca25_26.jpg"
  },
  {
    id: 9,
    categoria: "Liga Pro",
    categoriaSlug: "liga-pro",
    nombre: "Camiseta Emelec",
    precio: "$43",
    descripcion: "Camiseta titular Emelec version fan temporada 25/26",
    imagen: "/img/camisetas/eme25_26.webp"
  },
  {
    id: 10,
    categoria: "La Liga",
    categoriaSlug: "la-liga",
    nombre: "Camiseta FC Barcelona",
    precio: "$110",
    descripcion: "Camiseta titular FC Barcelona version fan temporada 25/26",
    imagen: "/img/camisetas/barcaFC.webp"
  },
  {
    id: 11,
    categoria: "La Liga",
    categoriaSlug: "la-liga",
    nombre: "Camiseta Atletico de Madrid",
    precio: "$100",
    descripcion: "Camiseta titular Atletico de Madrdid version fan temporada 25/26",
    imagen: "/img/camisetas/atle.avif"
  },
  {
    id: 12,
    categoria: "La Liga",
    categoriaSlug: "la-liga",
    nombre: "Camiseta Atlethic de Bilbao",
    precio: "$105",
    descripcion: "Camiseta titular Atlethic de Bilbao version fan temporada 25/26",
    imagen: "/img/camisetas/atleti.webp"
  },
  {
    id: 13,
    categoria: "Premier League",
    categoriaSlug: "premier-league",
    nombre: "Camiseta Liverpool",
    precio: "$130",
    descripcion: "Camiseta visitante Liverpool version fan temporada 25/26",
    imagen: "/img/camisetas/liv.png"
  },
  {
    id: 14,
    categoria: "Premier League",
    categoriaSlug: "premier-league",
    nombre: "Camiseta Arsenal",
    precio: "$120",
    descripcion: "Camiseta titular Arsenal version fan temporada 25/26",
    imagen: "/img/camisetas/ars.webp"
  },
  {
    id: 15,
    categoria: "Premier League",
    categoriaSlug: "premier-league",
    nombre: "Camiseta Manchester City",
    precio: "$105",
    descripcion: "Camiseta titular Manchester City version fan temporada 24/25",
    imagen: "/img/camisetas/city.webp"
  },
  {
    id: 16,
    categoria: "Serie A",
    categoriaSlug: "serie-a",
    nombre: "Camiseta AC Milan",
    precio: "$115",
    descripcion: "Camiseta titular AC Milan version fan temporada 25/26",
    imagen: "/img/camisetas/milan.webp"
  },
  {
    id: 17,
    categoria: "Serie A",
    categoriaSlug: "serie-a",
    nombre: "Camiseta Juventus",
    precio: "$125",
    descripcion: "Camiseta titular Juventus version fan temporada 25/26",
    imagen: "/img/camisetas/juve.webp"
  },
  {
    id: 18,
    categoria: "Serie A",
    categoriaSlug: "serie-a",
    nombre: "Camiseta Napoli",
    precio: "$100",
    descripcion: "Camiseta titular Napoli version fan temporada 25/26",
    imagen: "/img/camisetas/nap.webp"
  },
  {
    id: 19,
    categoria: "Bundesliga",
    categoriaSlug: "bundesliga",
    nombre: "Camiseta Bayern Munich",
    precio: "$110",
    descripcion: "Camiseta titular Bayern Munich version fan temporada 24/25",
    imagen: "/img/camisetas/bayern.png"
  },
  {
    id: 20,
    categoria: "Bundesliga",
    categoriaSlug: "bundesliga",
    nombre: "Camiseta Borussia Dortmund",
    precio: "$100",
    descripcion: "Camiseta titular Borussia Dortmund version fan temporada 25/26",
    imagen: "/img/camisetas/dor.webp"
  },
  {
    id: 21,
    categoria: "Ligue 1",
    categoriaSlug: "ligue-1",
    nombre: "Camiseta Paris Saint Germain",
    precio: "$110",
    descripcion: "Camiseta titular PSG version fan temporada 25/26",
    imagen: "/img/camisetas/psg.webp"
  },
  {
    id: 22,
    categoria: "Ligue 1",
    categoriaSlug: "ligue-1",
    nombre: "Camiseta Oymplique de Marsella",
    precio: "$99",
    descripcion: "Camiseta titular Marsella version fan temporada 25/26",
    imagen: "/img/camisetas/mar.webp"
  },

  // balones.astro
  {
    id: 23,
    categoria: "Balon Champions",
    categoriaSlug: "balon-champions",
    nombre: "Balon Champions League",
    precio: "$60",
    descripcion: "Balon original Champions League temporada 26/27",
    imagen: "/img/balones/cham2627.avif"
  },
  {
    id: 24,
    categoria: "Balon Champions",
    categoriaSlug: "balon-champions",
    nombre: "Balon Champions League",
    precio: "$50",
    descripcion: "Balon original de la final Champions League temporada 25/26",
    imagen: "/img/balones/cham2526.png"
  },
  {
    id: 25,
    categoria: "Balon Champions",
    categoriaSlug: "balon-champions",
    nombre: "Balon Champions League",
    precio: "$45",
    descripcion: "Balon original Champions League temporada 17/18",
    imagen: "/img/balones/cham1718.png"
  },
  {
    id: 26,
    categoria: "Balon Mundial",
    categoriaSlug: "balon-mundial",
    nombre: "Balon Mundial 2010",
    precio: "$90",
    descripcion: "Balon original Jabulani",
    imagen: "/img/balones/jab.webp"
  },
  {
    id: 27,
    categoria: "Balon Mundial",
    categoriaSlug: "balon-mundial",
    nombre: "Balon Mundial 2014",
    precio: "$75",
    descripcion: "Balon original Brazuca",
    imagen: "/img/balones/bra.webp"
  },
  {
    id: 28,
    categoria: "Balon Mundial",
    categoriaSlug: "balon-mundial",
    nombre: "Balon Mundial 2022",
    precio: "$50.00",
    descripcion: "Balon original AL Rihla",
    imagen: "/img/balones/qa.avif"
  },
];

export const categorias = Array.from(
  new Map(
    productos.map((p) => [p.categoriaSlug, { nombre: p.categoria, slug: p.categoriaSlug }])
  ).values()
);
