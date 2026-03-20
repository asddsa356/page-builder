# ⚡ PageBuilder — Drag & Drop Landing Page Constructor

![React](https://img.shields.io/badge/React-18+-61DAFB?style=flat-square&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5+-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=flat-square&logo=vite&logoColor=white)
![i18n](https://img.shields.io/badge/i18n-RU%20%7C%20EN-ff69b4?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

**🇬🇧 English** | [🇷🇺 Русский](#-русская-версия)

---

## ✨ Features

- **Drag & Drop** — Reorder blocks with smooth DnD Kit animations
- **7 Block Types** — Hero, Features, Pricing, Testimonials, CTA, Text, Image+Text
- **Inline Editing** — Click any text to edit directly on the canvas
- **Real-time Preview** — Toggle between editor and preview modes
- **Responsive Preview** — Desktop, tablet, and mobile device frames
- **Export to HTML** — Download or copy clean, standalone HTML
- **Dark / Light Theme** — Full dark mode support
- **Undo / Redo** — Full history with keyboard shortcuts (Ctrl+Z / Ctrl+Shift+Z)
- **🌍 Bilingual UI** — Switch between Russian and English in one click

## 🚀 Getting Started

```bash
cd page-builder
npm install
npm run dev        # Development
npm run build      # Production build
npm run preview    # Preview production build
```

## 🏗️ Architecture

```
src/
├── components/
│   ├── Builder/          # Canvas, block renderer, sidebar, toolbar
│   ├── Blocks/           # 7 block components + editable text
│   ├── Preview/          # Preview panel with device frame
│   └── UI/               # Button, Modal, ThemeToggle
├── hooks/
│   ├── useBuilder.ts     # Main builder state & actions
│   ├── useHistory.ts     # Undo/redo with immutable state
│   └── useExport.ts      # HTML export & download
├── i18n/
│   ├── index.ts          # I18n context, translations (RU/EN)
│   └── blockDefaults.ts  # Localized default content for blocks
├── types/
│   ├── blocks.ts         # Block type definitions
│   └── builder.ts        # Builder state types
├── utils/
│   ├── blockDefaults.ts  # Block factory with locale support
│   └── exportHTML.ts     # Clean HTML generation
├── App.tsx               # Root layout, I18n provider
└── main.tsx              # Entry point
```

## 🎯 Key Decisions

| Decision | Rationale |
|----------|-----------|
| **DnD Kit** over react-dnd | Better accessibility, lighter bundle, smoother animations |
| **Custom hooks** for state | Clean separation of concerns, testable logic |
| **Context-based i18n** | Lightweight, no heavy libs — just React Context + dictionary |
| **Tailwind CSS v4** | Utility-first, dark mode via `@custom-variant`, zero runtime |
| **No global state lib** | App complexity doesn't warrant Redux/Zustand; hooks suffice |
| **Structural cloning** | `structuredClone` for deep-copying block defaults — no mutation bugs |

## 📦 Tech Stack

- **React 18** — UI framework
- **TypeScript** — Type safety, zero `any`
- **Tailwind CSS 4** — Styling
- **DnD Kit** — Drag and drop (@dnd-kit/core + @dnd-kit/sortable)
- **Vite** — Build tooling

---

<a id="-русская-версия"></a>

## 🇷🇺 Русская версия

### ✨ Возможности

- **Drag & Drop** — Перемещение блоков с плавными анимациями через DnD Kit
- **7 типов блоков** — Главный экран, Преимущества, Тарифы, Отзывы, CTA, Текст, Картинка+Текст
- **Inline-редактирование** — Клик по любому тексту для редактирования прямо на канвасе
- **Превью в реальном времени** — Переключение между редактором и режимом просмотра
- **Адаптивный превью** — Десктоп, планшет и мобильные устройства
- **Экспорт в HTML** — Скачивание или копирование чистого HTML-кода
- **Тёмная / Светлая тема** — Полная поддержка тёмной темы
- **Отмена / Повтор** — Полная история с горячими клавишами (Ctrl+Z / Ctrl+Shift+Z)
- **🌍 Двуязычный интерфейс** — Переключение между русским и английским в один клик

### 🚀 Быстрый старт

```bash
cd page-builder
npm install
npm run dev        # Режим разработки
npm run build      # Продакшн-сборка
npm run preview    # Предпросмотр сборки
```

### 🏗️ Архитектура

```
src/
├── components/
│   ├── Builder/          # Канвас, рендер блоков, боковая панель, тулбар
│   ├── Blocks/           # 7 компонентов блоков + редактируемый текст
│   ├── Preview/          # Панель предпросмотра с рамкой устройства
│   └── UI/               # Button, Modal, ThemeToggle
├── hooks/
│   ├── useBuilder.ts     # Основное состояние и действия билдера
│   ├── useHistory.ts     # Отмена/повтор с иммутабельным состоянием
│   └── useExport.ts      # Экспорт и скачивание HTML
├── i18n/
│   ├── index.ts          # I18n контекст, переводы (RU/EN)
│   └── blockDefaults.ts  # Локализованный контент блоков по умолчанию
├── types/
│   ├── blocks.ts         # Типы блоков
│   └── builder.ts        # Типы состояния билдера
├── utils/
│   ├── blockDefaults.ts  # Фабрика блоков с поддержкой локали
│   └── exportHTML.ts     # Генерация чистого HTML
├── App.tsx               # Корневой layout, I18n провайдер
└── main.tsx              # Точка входа
```

### 🎯 Ключевые решения

| Решение | Обоснование |
|---------|-------------|
| **DnD Kit** вместо react-dnd | Лучшая доступность, легче бандл, плавнее анимации |
| **Кастомные хуки** для стейта | Чистое разделение ответственности, тестируемая логика |
| **I18n на контексте** | Легковесно, без тяжёлых библиотек — React Context + словарь |
| **Tailwind CSS v4** | Utility-first, тёмная тема через `@custom-variant`, 0 рантайма |
| **Без глобального стейта** | Сложность не требует Redux/Zustand; хуков достаточно |
| **Структурное клонирование** | `structuredClone` для копирования дефолтов — без багов мутации |

---

## 📄 License / Лицензия

MIT
