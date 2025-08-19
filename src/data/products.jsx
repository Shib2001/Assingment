// data/products.js
export const products = [
  {
    id: '1',
    name: 'Classic T-Shirt',
    description:
      'A comfortable and stylish classic t-shirt made from 100% organic cotton.',
    price: 25.0,
    imageUrl: '/classic t-shirt.jpg',
    variants: [
      { color: 'Red', hex: '#EF4444', sizes: ['S', 'M', 'L'] },
      { color: 'Blue', hex: '#3B82F6', sizes: ['M', 'L', 'XL'] },
      { color: 'Green', hex: '#22C55E', sizes: ['S', 'XL'] },
    ],
  },
  {
    id: '2',
    name: 'Denim Jeans',
    description:
      'Durable and fashionable denim jeans, perfect for everyday wear.',
    price: 65.0,
    imageUrl: '/denim jeans.jpg',
    variants: [
      { color: 'Light Blue', hex: '#BFDBFE', sizes: ['28', '30', '32'] },
      { color: 'Dark Blue', hex: '#1E40AF', sizes: ['30', '32', '34'] },
    ],
  },
  {
    id: '3',
    name: 'Running Shoes',
    description:
      'Lightweight and breathable running shoes designed for optimal performance.',
    price: 90.0,
    imageUrl: '/running shoes.jpg',
    variants: [
      { color: 'Black', hex: '#000000', sizes: ['7', '8', '9', '10'] },
      { color: 'White', hex: '#FFFFFF', sizes: ['8', '9', '10', '11'] },
    ],
  },
  {
    id: '4',
    name: 'Leather Wallet',
    description: 'A sleek and compact leather wallet with multiple card slots.',
    price: 40.0,
    imageUrl: '/leather wallet.jpg',
    variants: [
      { color: 'Brown', hex: '#8B5CF6', sizes: ['One Size'] },
      { color: 'Black', hex: '#000000', sizes: ['One Size'] },
    ],
  },
];

// This function simulates an API call
export const fetchProductById = async (id) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const product = products.find((p) => p.id === id);
      resolve(product);
    }, 500); // Simulate network delay
  });
};
