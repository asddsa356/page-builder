import type { Locale } from './index';
import type {
  BlockType,
  BlockContent,
  HeroContent,
  FeaturesContent,
  PricingContent,
  TestimonialsContent,
  CTAContent,
  TextContent,
  ImageTextContent,
} from '../types/blocks';

const heroDefaults: Record<Locale, HeroContent> = {
  ru: {
    heading: 'Создай что-то невероятное',
    subheading: 'Собирай красивые лендинги за минуты с помощью drag-and-drop конструктора.',
    buttonText: 'Начать бесплатно',
    backgroundGradient: 'from-indigo-600 to-purple-600',
  },
  en: {
    heading: 'Build Something Amazing',
    subheading: 'Create beautiful landing pages in minutes with our drag-and-drop builder.',
    buttonText: 'Get Started Free',
    backgroundGradient: 'from-indigo-600 to-purple-600',
  },
};

const featuresDefaults: Record<Locale, FeaturesContent> = {
  ru: {
    heading: 'Почему выбирают нас',
    features: [
      { icon: '⚡', title: 'Молниеносная скорость', description: 'Оптимизировано для максимальной производительности из коробки.' },
      { icon: '🎨', title: 'Красивый дизайн', description: 'Профессионально проработанные компоненты, которые выглядят отлично.' },
      { icon: '🔒', title: 'Надёжность и безопасность', description: 'Безопасность корпоративного уровня, которой можно доверять.' },
      { icon: '📱', title: 'Полная адаптивность', description: 'Идеально выглядит на любом устройстве и экране.' },
      { icon: '🔧', title: 'Легко настроить', description: 'Настраивайте каждую деталь под свой бренд.' },
      { icon: '🚀', title: 'Быстрый запуск', description: 'От идеи до готового сайта за считанные минуты.' },
    ],
  },
  en: {
    heading: 'Why Choose Us',
    features: [
      { icon: '⚡', title: 'Lightning Fast', description: 'Optimized for speed and performance out of the box.' },
      { icon: '🎨', title: 'Beautiful Design', description: 'Professionally crafted components that look great.' },
      { icon: '🔒', title: 'Secure & Reliable', description: 'Enterprise-grade security you can trust.' },
      { icon: '📱', title: 'Fully Responsive', description: 'Looks perfect on every device and screen size.' },
      { icon: '🔧', title: 'Easy to Customize', description: 'Tailor every detail to match your brand.' },
      { icon: '🚀', title: 'Quick Deploy', description: 'Go from idea to live site in minutes.' },
    ],
  },
};

const pricingDefaults: Record<Locale, PricingContent> = {
  ru: {
    heading: 'Простые и прозрачные тарифы',
    tiers: [
      { name: 'Старт', price: '990₽', period: '/мес', features: ['5 страниц', '1 ГБ хранилище', 'Email поддержка', 'Базовая аналитика'], buttonText: 'Попробовать бесплатно', highlighted: false },
      { name: 'Про', price: '2 990₽', period: '/мес', features: ['Безлимит страниц', '10 ГБ хранилище', 'Приоритетная поддержка', 'Расширенная аналитика', 'Свой домен', 'A/B тестирование'], buttonText: 'Подключить', highlighted: true },
      { name: 'Бизнес', price: '9 990₽', period: '/мес', features: ['Всё из тарифа Про', '100 ГБ хранилище', 'Персональный менеджер', 'SSO & SAML', 'SLA гарантия', 'Кастомные интеграции'], buttonText: 'Связаться с нами', highlighted: false },
    ],
  },
  en: {
    heading: 'Simple, Transparent Pricing',
    tiers: [
      { name: 'Starter', price: '$9', period: '/month', features: ['5 Pages', '1 GB Storage', 'Email Support', 'Basic Analytics'], buttonText: 'Start Free Trial', highlighted: false },
      { name: 'Pro', price: '$29', period: '/month', features: ['Unlimited Pages', '10 GB Storage', 'Priority Support', 'Advanced Analytics', 'Custom Domain', 'A/B Testing'], buttonText: 'Get Started', highlighted: true },
      { name: 'Enterprise', price: '$99', period: '/month', features: ['Everything in Pro', '100 GB Storage', 'Dedicated Support', 'SSO & SAML', 'SLA Guarantee', 'Custom Integrations'], buttonText: 'Contact Sales', highlighted: false },
    ],
  },
};

const testimonialsDefaults: Record<Locale, TestimonialsContent> = {
  ru: {
    heading: 'Что говорят наши клиенты',
    testimonials: [
      { quote: 'Этот инструмент полностью изменил то, как мы создаём лендинги. Невероятно!', author: 'Анна Петрова', role: 'CEO, TechFlow', avatar: '👩‍💼' },
      { quote: 'Drag-and-drop конструктор сэкономил нам сотни часов. Горячо рекомендую.', author: 'Максим Иванов', role: 'Маркетинг-лид, GrowthCo', avatar: '👨‍💻' },
      { quote: 'Лучший конструктор страниц. Экспорт в HTML — это просто бомба.', author: 'Елена Смирнова', role: 'Фриланс-дизайнер', avatar: '👩‍🎨' },
    ],
  },
  en: {
    heading: 'What Our Customers Say',
    testimonials: [
      { quote: 'This tool completely transformed how we build landing pages. Incredible!', author: 'Sarah Chen', role: 'CEO at TechFlow', avatar: '👩‍💼' },
      { quote: 'The drag-and-drop builder saved us hundreds of hours. Highly recommend.', author: 'Marcus Johnson', role: 'Marketing Lead at GrowthCo', avatar: '👨‍💻' },
      { quote: 'Best page builder I have ever used. The export feature is a game changer.', author: 'Emily Park', role: 'Freelance Designer', avatar: '👩‍🎨' },
    ],
  },
};

const ctaDefaults: Record<Locale, CTAContent> = {
  ru: {
    heading: 'Готовы начать?',
    description: 'Присоединяйтесь к тысячам создателей, которые уже строят красивые страницы.',
    buttonText: 'Начать прямо сейчас',
    backgroundColor: 'bg-indigo-600',
  },
  en: {
    heading: 'Ready to Get Started?',
    description: 'Join thousands of creators building beautiful pages today.',
    buttonText: 'Start Building Now',
    backgroundColor: 'bg-indigo-600',
  },
};

const textDefaults: Record<Locale, TextContent> = {
  ru: {
    heading: 'О нас',
    body: 'Мы — команда увлечённых разработчиков, которые делают веб-разработку доступной каждому. Наша миссия — дать создателям мощные и интуитивные инструменты, чтобы воплощать идеи в жизнь без единой строчки кода.',
  },
  en: {
    heading: 'About Us',
    body: 'We are a team of passionate builders dedicated to making web development accessible to everyone. Our mission is to empower creators with powerful, intuitive tools that bring their ideas to life without writing a single line of code.',
  },
};

const imageTextDefaults: Record<Locale, ImageTextContent> = {
  ru: {
    heading: 'Создано для креаторов',
    body: 'Интуитивный интерфейс позволяет сосредоточиться на главном — вашем контенте. Перетаскивайте, настраивайте и создавайте идеальные страницы, которые превращают посетителей в клиентов.',
    imageUrl: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&h=400&fit=crop',
    imageAlt: 'Человек работает за ноутбуком',
    imagePosition: 'right',
  },
  en: {
    heading: 'Designed for Creators',
    body: 'Our intuitive interface lets you focus on what matters — your content. Drag, drop, and customize to create pixel-perfect pages that convert visitors into customers.',
    imageUrl: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&h=400&fit=crop',
    imageAlt: 'Person working on laptop',
    imagePosition: 'right',
  },
};

const allDefaults: Record<Locale, Record<BlockType, BlockContent>> = {
  ru: {
    hero: heroDefaults.ru,
    features: featuresDefaults.ru,
    pricing: pricingDefaults.ru,
    testimonials: testimonialsDefaults.ru,
    cta: ctaDefaults.ru,
    text: textDefaults.ru,
    'image-text': imageTextDefaults.ru,
  },
  en: {
    hero: heroDefaults.en,
    features: featuresDefaults.en,
    pricing: pricingDefaults.en,
    testimonials: testimonialsDefaults.en,
    cta: ctaDefaults.en,
    text: textDefaults.en,
    'image-text': imageTextDefaults.en,
  },
};

export function getLocalizedDefault(locale: Locale, type: BlockType): BlockContent {
  return structuredClone(allDefaults[locale][type]);
}
