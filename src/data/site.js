import bottling from '../assets/images/bottling.webp'
import heroProduct from '../assets/images/hero-product.webp'
import kaaxGold from '../assets/brand/kaax-gold.png'
import packagingLine from '../assets/images/packaging-line.webp'
import packagingOneImage from '../assets/images/packaging-line.webp'
import packagingTwoImage from '../assets/images/bottling.webp'
import plantWide from '../assets/images/plant-wide.webp'

export const site = {
  name: "K'áax",
  nameUpper: "K'ÁAX",
  slogan: 'Más proteína en cada bocado.',
  email: 'Kaaxproyects@gmail.com',
  instagramHandle: '@kaax_proyects',
  instagramUrl: 'https://www.instagram.com/kaax_proyects/',
  location: 'Apatzingán, Michoacán, México',
  addressLine: 'Apatzingán de la Constitución, Michoacán, México',
  mapUrl:
    'https://www.openstreetmap.org/export/embed.html?bbox=-102.4108%2C19.0414%2C-102.2918%2C19.1358&layer=mapnik&marker=19.0886%2C-102.3508',
  mapLink: 'https://www.openstreetmap.org/?mlat=19.0886&mlon=-102.3508#map=12/19.0886/-102.3508',
}

export const navLinks = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Producto K’rix', href: '#krix' },
  { label: 'Producción', href: '#produccion' },
  { label: 'Innovación', href: '#innovacion' },
  { label: 'Contacto', href: '#contacto' },
]

export const heroStats = [
  { value: '03', label: 'Fuentes de proteína', detail: 'Pollo · soya · grillo' },
  { value: '01', label: 'Producto insignia', detail: 'K’rix, milanesa de pollo' },
  { value: 'MX', label: 'Origen michoacano', detail: 'Apatzingán, Michoacán' },
]

export const productFeatures = [
  {
    icon: 'drumstick',
    title: 'Base de pollo',
    text: 'Producto elaborado a base de pollo, con la familiaridad de una milanesa casera.',
  },
  {
    icon: 'sprout',
    title: 'Ingredientes proteicos',
    text: 'Incorporación de ingredientes alternativos que amplían el perfil de la formulación.',
  },
  {
    icon: 'bug',
    title: 'Soya y harina de grillo',
    text: 'Desarrollo de formulaciones con soya y harina de grillo como fuente alternativa de proteína.',
  },
  {
    icon: 'package',
    title: 'Presentación práctica',
    text: 'Formato pensado para una preparación sencilla y un consumo cotidiano.',
  },
  {
    icon: 'utensils',
    title: 'Versátil en cocina',
    text: 'Diseñado para integrarse fácilmente a diferentes platillos y ocasiones.',
  },
  {
    icon: 'factory',
    title: 'Enfoque industrial',
    text: 'Elaboración bajo un enfoque de producción industrial y mejora continua.',
  },
]

export const values = [
  {
    icon: 'lightbulb',
    title: 'Innovación',
    text: 'Desarrollar nuevas ideas y alternativas alimentarias.',
  },
  {
    icon: 'badge-check',
    title: 'Calidad',
    text: 'Mantener un enfoque de mejora continua en nuestros productos y procesos.',
  },
  {
    icon: 'shield-check',
    title: 'Responsabilidad',
    text: 'Trabajar con compromiso en cada etapa de producción.',
  },
  {
    icon: 'leaf',
    title: 'Sostenibilidad',
    text: 'Explorar alternativas que contribuyan a una producción alimentaria más consciente.',
  },
  {
    icon: 'heart-handshake',
    title: 'Compromiso',
    text: 'Ofrecer productos desarrollados con dedicación y enfoque en las necesidades del consumidor.',
  },
  {
    icon: 'users',
    title: 'Trabajo en equipo',
    text: 'Integrar conocimientos y habilidades para alcanzar nuestros objetivos.',
  },
]

export const plantAreas = [
  {
    number: '01',
    key: 'reception',
    title: 'Recepción de materias primas',
    text: 'Ingreso y control inicial de los insumos que forman parte de la formulación.',
  },
  {
    number: '02',
    key: 'processing',
    title: 'Área de procesamiento',
    text: 'Preparación, mezcla y conformación del producto bajo un flujo ordenado de operaciones.',
  },
  {
    number: '03',
    key: 'storage',
    title: 'Área de almacenamiento',
    text: 'Resguardo de materias primas y materiales, con espacios organizados por etapa.',
  },
  {
    number: '04',
    key: 'packaging',
    title: 'Área de envasado',
    text: 'Empaque del producto terminado en condiciones adecuadas de higiene y control.',
  },
  {
    number: '05',
    key: 'finished',
    title: 'Producto terminado',
    text: 'Conservación y preparación del producto listo para su distribución.',
  },
]

export const processSteps = [
  'Recepción',
  'Procesamiento',
  'Almacenamiento',
  'Envasado',
  'Producto terminado',
]

export const sustainabilityPoints = [
  {
    icon: 'sprout',
    title: 'Nuevas fuentes',
    text: 'Exploramos proteínas de origen vegetal y de insectos para diversificar las formulaciones.',
  },
  {
    icon: 'flask',
    title: 'Investigación aplicada',
    text: 'Integramos ingredientes alternativos en productos de consumo familiar y cotidiano.',
  },
  {
    icon: 'recycle',
    title: 'Uso responsable',
    text: 'Buscamos propuestas que integren innovación, funcionalidad y responsabilidad en el uso de recursos.',
  },
]

export const valuesIcons = {
  lightbulb: 'Lightbulb',
  'badge-check': 'BadgeCheck',
  'shield-check': 'ShieldCheck',
  leaf: 'Leaf',
  'heart-handshake': 'HeartHandshake',
  users: 'Users',
}

export const packagingOne = {
  image: packagingOneImage,
  label: 'Empaque K’rix · Propuesta',
}

export const packagingTwo = {
  image: packagingTwoImage,
  label: 'Empaque K’rix · Identidad',
}

export const galleryImages = [
  { id: 'logo', src: kaaxGold, label: 'Logotipo K’áax' },
  { id: 'krix', src: heroProduct, label: 'Producto K’rix' },
  { id: 'anuncio', src: heroProduct, label: 'Anuncio publicitario' },
  { id: 'planta', src: plantWide, label: 'Nuestra planta' },
  { id: 'empaque-1', src: packagingLine, label: 'Empaque K’rix · Propuesta' },
  { id: 'empaque-2', src: bottling, label: 'Empaque K’rix · Identidad' },
]
