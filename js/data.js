/* Массив товаров «МебельДива».
   Структура едина: id, title, category, price, isAvailable, image, description */
const products = [
  {
    id: 1,
    title: 'Диван «Босые ноги»',
    category: 'sofa',
    price: 121989,
    isAvailable: true,
    image: 'images/item-1.jpg',
    description: 'Диван, который так и просится, чтобы вы с него не вставали. Создан для тех, кто ценит комфорт.'
  },
  {
    id: 2,
    title: 'Кресло «Лыжник»',
    category: 'chair',
    price: 95985,
    isAvailable: true,
    image: 'images/item-2.jpg',
    description: 'Красное кресло с подлокотниками-столами на металлических ногах.'
  },
  {
    id: 3,
    title: 'Диван «Хищник»',
    category: 'sofa',
    price: 219999,
    isAvailable: true,
    image: 'images/item-3.jpg',
    description: 'Бархатистый тигр, который притворяется диваном.'
  },
  {
    id: 4,
    title: 'Кресло «Чеддер»',
    category: 'chair',
    price: 45879,
    isAvailable: true,
    image: 'images/item-4.jpg',
    description: 'Аппетитное кресло из цельного куска сыра.'
  },
  {
    id: 5,
    title: 'Кровать «Зигзаг удачи»',
    category: 'sofa',
    price: 154982,
    isAvailable: true,
    image: 'images/item-5.jpg',
    description: 'Спальное место, которое ломает все стереотипы о сне.'
  },
  {
    id: 6,
    title: 'Кресло «Горилла»',
    category: 'chair',
    price: 187674,
    isAvailable: false,
    image: 'images/item-6.jpg',
    description: 'Мягкое и надёжное убежище в объятиях могучей гориллы.'
  },
  {
    id: 7,
    title: 'Тумба «Олень»',
    category: 'table',
    price: 65234,
    isAvailable: true,
    image: 'images/item-7.jpg',
    description: 'Изящная тумба с двумя ящиками и встроенным торшером вместо рогов.'
  },
  {
    id: 8,
    title: 'Столик «Верный пёс»',
    category: 'table',
    price: 38676,
    isAvailable: true,
    image: 'images/item-8.jpg',
    description: 'Синий пёс, готовый держать на своей спине всё, что угодно.'
  }
];

/* Категории для фильтра */
const categories = [
  { value: 'all', label: 'Все' },
  { value: 'sofa', label: 'Диваны' },
  { value: 'chair', label: 'Кресла' },
  { value: 'table', label: 'Столики и тумбы' }
];