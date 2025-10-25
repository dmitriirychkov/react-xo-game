# 🎮 Крестики-Нолики (Tic-Tac-Toe)

Классическая игра "Крестики-Нолики" с современным интерфейсом, созданная на React с использованием CSS Modules.

## 🌟 Особенности

- ✅ Полнофункциональная игра для двух игроков
- 🎨 Современный дизайн с использованием эмодзи (🤞 vs 🙃)
- 🏆 Определение победителя по всем 8 вариантам (горизонтали, вертикали, диагонали)
- 🤝 Определение ничьей
- 🔄 Кнопка "Начать заново" для перезапуска игры
- 📱 Адаптивный интерфейс
- 🎯 Чистая компонентная архитектура

## 🛠️ Технологии

- **React** - библиотека для создания пользовательских интерфейсов
- **Vite** - быстрый инструмент сборки
- **CSS Modules** - изолированные стили для компонентов
- **JavaScript (ES6+)** - современный синтаксис

## 📂 Структура проекта
```
my-react-app/
├── src/
│   ├── components/
│   │   ├── Game/                 # Корневой компонент с логикой игры
│   │   │   ├── Game.jsx
│   │   │   └── Game.module.css
│   │   ├── GameLayout/           # Шаблон общего макета
│   │   │   ├── GameLayout.jsx
│   │   │   └── GameLayout.module.css
│   │   ├── Information/          # Контейнер информации о статусе
│   │   │   ├── Information.jsx
│   │   │   └── Information.module.css
│   │   ├── InformationLayout/    # Шаблон отображения статуса
│   │   │   ├── InformationLayout.jsx
│   │   │   └── InformationLayout.module.css
│   │   ├── Field/                # Контейнер игрового поля
│   │   │   ├── Field.jsx
│   │   │   └── Field.module.css
│   │   └── FieldLayout/          # Шаблон сетки 3x3
│   │       ├── FieldLayout.jsx
│   │       └── FieldLayout.module.css
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── package.json
└── vite.config.js
```

## 🚀 Установка и запуск

### Предварительные требования

- Node.js (версия 18 или выше)
- npm (поставляется с Node.js)

### Установка

1. Клонируйте репозиторий или скачайте проект:
```bash
git clone <your-repo-url>
cd my-react-app
```

2. Установите зависимости:
```bash
npm install
```

### Запуск в режиме разработки
```bash
npm run dev
```

Приложение откроется по адресу: [http://localhost:5173](http://localhost:5173)

### Сборка для продакшена
```bash
npm run build
```

Готовые файлы будут в папке `dist/`

### Предпросмотр продакшен-сборки
```bash
npm run preview
```

## 🎮 Как играть

1. Игра начинается с хода игрока 🤞
2. Кликните на любую свободную ячейку, чтобы сделать ход
3. Игроки ходят по очереди: 🤞 → 🙃 → 🤞 → ...
4. Цель: выстроить три своих символа в ряд (по горизонтали, вертикали или диагонали)
5. Если все ячейки заполнены и нет победителя - ничья!
6. Нажмите "Начать заново" для новой игры

## 🏗️ Архитектура компонентов

Проект следует паттерну **Container/Presentational Components**:

- **Container компоненты** - управляют логикой и состоянием (Game, Field, Information)
- **Layout компоненты** - отвечают только за отображение (GameLayout, FieldLayout, InformationLayout)

### Состояния игры
```javascript
currentPlayer  // 'X' или '0' - текущий игрок
isGameEnded    // true/false - завершена ли игра
isDraw         // true/false - ничья ли
field          // Array[9] - массив состояния поля
```

### Варианты побед
```javascript
const WIN_PATTERNS = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // Горизонтали
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // Вертикали
  [0, 4, 8], [2, 4, 6]              // Диагонали
];
```

## 🎨 Кастомизация

### Изменить эмодзи

Отредактируйте `src/components/FieldLayout/FieldLayout.jsx`:
```jsx
{cell === 'X' && <span className={styles.cellX}>🤞</span>}
{cell === '0' && <span className={styles.cellO}>🙃</span>}
```

### Изменить цвета

Отредактируйте соответствующие `.module.css` файлы:
```css
/* Цвет заголовка */
.title {
  color: #c434bc;
}

/* Цвет кнопки */
.restartButton {
  background-color: #3b82f6;
}
```

### Изменить размер поля

В `src/components/FieldLayout/FieldLayout.module.css`:
```css
.field {
  width: 320px; /* Измените это значение */
}
```

## 👤 Автор

**Dmitrii Rychkov**

- GitHub: [@dmitriirychkov](https://github.com/dmitriirychkov)

---

**Приятной игры! 🎉**