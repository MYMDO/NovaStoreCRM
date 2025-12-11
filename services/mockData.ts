import { Product, Order } from '../types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Quantum X Phone',
    price: 29999,
    category: 'Електроніка',
    image: 'https://picsum.photos/400/400?random=1',
    description: 'Найсучасніший смартфон з процесором нового покоління та камерою 200Мп.',
    stock: 45
  },
  {
    id: '2',
    name: 'ErgoChair Pro',
    price: 12500,
    category: 'Меблі',
    image: 'https://picsum.photos/400/400?random=2',
    description: 'Ергономічне крісло для максимального комфорту під час роботи.',
    stock: 12
  },
  {
    id: '3',
    name: 'SoundPulse Headphones',
    price: 4500,
    category: 'Аудіо',
    image: 'https://picsum.photos/400/400?random=3',
    description: 'Бездротові навушники з шумозаглушенням та глибоким басом.',
    stock: 88
  },
  {
    id: '4',
    name: 'Urban Runner Sneakers',
    price: 3200,
    category: 'Одяг',
    image: 'https://picsum.photos/400/400?random=4',
    description: 'Стильні кросівки для бігу та повсякденного використання.',
    stock: 30
  },
  {
    id: '5',
    name: 'SmartWatch Series 7',
    price: 8900,
    category: 'Електроніка',
    image: 'https://picsum.photos/400/400?random=5',
    description: 'Розумний годинник, що слідкує за вашим здоров’ям 24/7.',
    stock: 25
  },
   {
    id: '6',
    name: 'Minimalist Lamp',
    price: 1800,
    category: 'Дім',
    image: 'https://picsum.photos/400/400?random=6',
    description: 'Дизайнерська лампа, що додасть затишку вашому інтер’єру.',
    stock: 50
  }
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'ORD-001',
    customerName: 'Олександр Петренко',
    total: 34499,
    status: 'Delivered',
    date: '2023-10-25',
    items: []
  },
  {
    id: 'ORD-002',
    customerName: 'Марія Іванова',
    total: 4500,
    status: 'Processing',
    date: '2023-10-26',
    items: []
  },
  {
    id: 'ORD-003',
    customerName: 'Дмитро Коваль',
    total: 12500,
    status: 'Shipped',
    date: '2023-10-27',
    items: []
  }
];
