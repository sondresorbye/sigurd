export interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
  objectPosition?: string;
  zoom?: number;
  zoomOrigin?: string;
  frame?: "gray";
}

/**
 * Drop project photos into `public/images/` with these exact names:
 *   prosjekt-papp-gradrenne-fotbeslag.jpg
 *   prosjekt-gradrenne-overgang.jpg
 *   prosjekt-bandtekking-snofangere.jpg
 *   prosjekt-zink-pipe.jpg
 *   prosjekt-zink-pipebeslag-lys.jpg
 *   prosjekt-zink-pipebeslag-tegl.jpg
 *   prosjekt-zink-pipe-to-loep.jpg
 *   prosjekt-takrenner.jpg
 *   prosjekt-pipebeslag.jpg
 *   prosjekt-svart-hus.jpg
 *   prosjekt-pipe-detalj.jpg
 *   prosjekt-takmoene.jpg
 *   prosjekt-luftehatt.jpg
 * They show first in the gallery.
 */
export const galleryImages: GalleryImage[] = [
  {
    src: "/images/prosjekt-papp-gradrenne-fotbeslag.jpg",
    alt: "Ny takpapp, gradrenne og fotbeslag rundt pipe på tegltak",
    caption: "Ny papp, 2 meter gradrenne og fotbeslag",
  },
  {
    src: "/images/prosjekt-gradrenne-overgang.jpg",
    alt: "Gradrenneovergang i beslag på snødekket tegltak",
    caption: "Gradrenne overgang",
  },
  {
    src: "/images/prosjekt-bandtekking-snofangere.jpg",
    alt: "Mørkt båndtekket tak med snøfangere og pipebeslag",
    caption: "Klikkfals-system fra Polen",
  },
  {
    src: "/images/prosjekt-zink-pipebeslag-lys.jpg",
    alt: "Zinkbeslag på pipe med utsikt over boligområde",
    caption: "Zink tekking",
  },
  {
    src: "/images/prosjekt-zink-pipe.jpg",
    alt: "Zink pipekasse på rødt tegltak",
    caption: "Zink pipe",
  },
  {
    src: "/images/prosjekt-zink-pipebeslag-tegl.jpg",
    alt: "Zinkbeslag rundt pipe på rødt tegltak",
    caption: "Zink tekking",
  },
  {
    src: "/images/prosjekt-zink-pipe-to-loep.jpg",
    alt: "Zinkbeslag på pipe med to løp på mørkt tegltak",
    caption: "Zink tekking",
  },
  {
    src: "/images/prosjekt-takrenner.jpg",
    alt: "Nye takrenner montert langs takfot med stillas",
    caption: "Takrenner",
  },
  {
    src: "/images/prosjekt-pipebeslag.jpg",
    alt: "Svart pipebeslag i blikk på teglsteinstak",
    caption: "Pipebeslag",
  },
  {
    src: "/images/prosjekt-svart-hus.jpg",
    alt: "Moderne hus med svart takstein og svarte pipebeslag",
    caption: "Komplett tak renovasjon",
  },
  {
    src: "/images/prosjekt-pipe-detalj.jpg",
    alt: "Nærbilde av svart pipebeslag tilpasset takstein",
    caption: "Luftehatt med ett integrert soilerrør",
  },
  {
    src: "/images/prosjekt-takmoene.jpg",
    alt: "Takmøne med to svarte pipebeslag",
    caption: "Valmet tak",
  },
  {
    src: "/images/prosjekt-luftehatt.jpg",
    alt: "Svart pipebeslag med luftehatt på tak",
    caption: "Pipebeslag med vifte",
  },
  {
    src: "/images/42D20209-88AB-4607-8413-58037ADF5009.JPG",
    alt: "Takarbeid på tradisjonelt hvitt trehus med skifertak",
    caption: "Takarbeid på skifertak",
    objectPosition: "center 30%",
  },
  {
    src: "/images/1000029376.jpg",
    alt: "Takarbeid på teglsteinstak med utsikt over boligområde",
    caption: "Teglsteinstak i boligområde",
  },
  {
    src: "/images/1000029379.jpg",
    alt: "Montering og kontroll av snøfangere på teglsteinstak",
    caption: "Snøfangere og taksikringer",
  },
  {
    src: "/images/1000029375.jpg",
    alt: "Sikkerhetsarbeid på tak med takstein",
    caption: "Takstein og sikring",
  },
  {
    src: "/images/1000029381.jpg",
    alt: "Arbeid ved luftehatt på tak",
    caption: "Luftehatt og beslag",
  },
  {
    src: "/images/1000029382.jpg",
    alt: "Takreparasjon med sikkerhetsutstyr",
    caption: "Takreparasjon og service",
  },
  {
    src: "/images/24046B2D-04DE-4C61-A4F3-10106A36A73E.JPG",
    alt: "Håndlagde metallroser i stål, messing og kobber",
    caption: "Håndlagde metallroser",
    objectPosition: "center 35%",
  },
  {
    src: "/images/8FFE8AEF-B712-4018-BB3B-0EB403585176.JPG",
    alt: "Håndlaget kobberkopp og metallrose",
    caption: "Kobberarbeid",
  },
  {
    src: "/images/4194D153-BA41-4449-AF83-5224E684BC40.JPG",
    alt: "Håndlaget metalltrakt i blikk",
    caption: "Blikkenslagerarbeid",
  },
  {
    src: "/images/1000026674.jpg",
    alt: "Metallskulptur formet som et dragehode",
    caption: "Skreddersydd metallarbeid",
    objectPosition: "center top",
  },
];
