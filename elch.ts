export interface MenuItem {
  name: string;
  price: string;
  description?: string;
}

export interface MenuCategory {
  id: string;
  label: string;
  note?: string;
  items: MenuItem[];
}

export const CONTACT = {
  name: "El CH*",
  owner: "Loma Trama",
  address: "Cra. 30 #28-78, El Carmen de Viboral, Antioquia",
  phoneDisplay: "322 600 1800",
  phoneHref: "tel:+573226001800",
  whatsappHref:
    "https://wa.me/573226001800?text=Hola%2C%20El%20CH*.%20Quisiera%20consultar%20por%20la%20carta.",
  instagramHref: "https://www.instagram.com/Elch.col",
  instagramHandle: "@Elch.col",
  tiktokHref: "https://www.tiktok.com/@elch.col",
  tiktokHandle: "@elch.col",
  mapsEmbedSrc:
    "https://maps.google.com/maps?q=El%20CH%2C%20Cra.%2030%20%2328-78%2C%20El%20Carmen%20de%20Viboral%2C%20Antioquia%2C%20Colombia&t=&z=16&ie=UTF8&iwloc=&output=embed",
  mapsDirectionsHref:
    "https://www.google.com/maps/dir/?api=1&destination=El%20CH%2C%20Cra.%2030%20%2328-78%2C%20El%20Carmen%20de%20Viboral%2C%20Antioquia%2C%20Colombia",
} as const;

export const HOURS = [
  { days: "Lunes a jueves y domingo", time: "4:00 p. m.–10:00 p. m." },
  { days: "Viernes", time: "4:00 a. m.–11:30 p. m." },
  { days: "Sábado", time: "4:00 p. m.–11:30 p. m." },
] as const;

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: "hamburguesas",
    label: "Hamburguesas",
    note: "Todas con pan pretzel.",
    items: [
      {
        name: "CH*CKEN Burger",
        price: "$31.000",
        description:
          "150 g de filete de pollo apanado, mozzarella, relish artesanal, tocineta, lechuga romana, tomate y salsas de la casa.",
      },
      {
        name: "Classic Burger",
        price: "$29.000",
        description:
          "150 g de carne de res, cheddar, lechuga, tomate, tocineta, cebolla caramelizada y salsas de la casa.",
      },
      {
        name: "Doble Classic Burger",
        price: "$42.000",
        description:
          "300 g de carne de res, doble cheddar, lechuga, tomate, tocineta, cebolla caramelizada y salsas de la casa.",
      },
      {
        name: "La CH* Burger",
        price: "$32.000",
        description:
          "150 g de carne de res, queso asado, tocineta, cebolla caramelizada y salsas de la casa.",
      },
      {
        name: "Philadelphia",
        price: "$34.000",
        description:
          "150 g de carne de res, lechuga romana, cebolla caramelizada, tocineta, queso Philadelphia y salsas de la casa.",
      },
      {
        name: "La Renacida",
        price: "$31.000",
        description:
          "150 g de carne de res sellada con salsa macha, gouda, cebolla caramelizada, mermelada de tocineta y salsa de pimentón.",
      },
      {
        name: "Tropical Burger",
        price: "$33.000",
        description:
          "150 g de carne de res, queso Colby Jack, piña paprika, tocineta, salsa BBQ de maracuyá, mayonesa, tomate y lechuga.",
      },
      {
        name: "Veggi Burger",
        price: "$35.000",
        description:
          "150 g de proteína de lenteja y garbanzos, cheddar, lechuga, tomate, relish artesanal y salsas de la casa.",
      },
    ],
  },
  {
    id: "papas",
    label: "Papas",
    note: "Todas con 300 g de papas a la francesa.",
    items: [
      {
        name: "Mexicanas",
        price: "$32.000",
        description: "Carne desmechada en BBQ, queso, guacamole, sour cream y pico de gallo.",
      },
      {
        name: "Chilli con carne",
        price: "$31.000",
        description:
          "Chilli con carne, guacamole, sour cream, queso, perejil, salsa BBQ, mayo picante y mayo pimentón.",
      },
      {
        name: "Sweet Pork",
        price: "$30.000",
        description: "Cerdo en salsa agridulce, queso, crema leña y cilantro.",
      },
      {
        name: "Sweet Bacon",
        price: "$29.000",
        description: "Plátano maduro, tocineta, sour cream y queso.",
      },
    ],
  },
  {
    id: "infantil",
    label: "Menú infantil",
    items: [
      {
        name: "Nuggets",
        price: "$24.000",
        description:
          "Trozos de pechuga de pollo, salsa de la casa a elección entre BBQ, búfalo o miel mostaza, papas y jugo en cajita.",
      },
      {
        name: "CH*CKEN Tenders",
        price: "$29.000",
        description:
          "Trozos de pechuga de pollo apanado, papas y salsas de la casa: BBQ, búfalo o miel mostaza.",
      },
    ],
  },
  {
    id: "adiciones",
    label: "Adiciones",
    items: [
      { name: "Carne de hamburguesa", price: "$9.000" },
      { name: "Carne desmechada", price: "$7.000" },
      { name: "Cerdo en trozos", price: "$7.000" },
      { name: "Tocineta", price: "$4.000" },
    ],
  },
  {
    id: "bebidas",
    label: "Bebidas",
    items: [
      { name: "Gaseosa", price: "$6.000" },
      { name: "Soda", price: "$4.000" },
      { name: "Soda Hatsu", price: "$6.000" },
      { name: "Tea Hatsu", price: "$8.000" },
    ],
  },
  {
    id: "cervezas",
    label: "Cervezas",
    items: [
      {
        name: "Nacionales",
        price: "$7.000",
        description: "Club Colombia, Águila Light o Pilsen.",
      },
      { name: "Importadas", price: "$10.000" },
      { name: "Adición michelada", price: "$6.000" },
    ],
  },
];

export const PENDING_DETAILS = [
  "Vigencia de precios y disponibilidad de la carta.",
  "Permiso de publicación de imágenes reales del restaurante.",
  "URL definitiva para generación de código QR.",
] as const;