export type Product = {
  id: number;
  title: string;
  photo: string;
  price: number;
  rating: number;
  group: 'new' | 'top';
  oldPrice?: number;
  discount?: number;
};

export const products: Product[] = [
  {
    id: 1,
    title: 'T-shirt with Tape Details',
    photo: '/images/product-card/tshirt-tape.png',
    price: 120,
    rating: 4.5,
    group: 'new',
  },
  {
    id: 2,
    title: 'Skinny Fit Jeans',
    photo: '/images/product-card/jeans.png',
    price: 240,
    rating: 3.5,
    oldPrice: 260,
    discount: 20,
    group: 'new',
  },
  {
    id: 3,
    title: 'Checkered Shirt',
    photo: '/images/product-card/checkered-shirt.png',
    price: 180,
    rating: 4.5,
    group: 'new',
  },
  {
    id: 4,
    title: 'Sleeve Striped T-shirt',
    photo: '/images/product-card/sleeve-striped-tshirt.png',
    price: 130,
    rating: 4.5,
    oldPrice: 160,
    discount: 30,
    group: 'new',
  },
  {
    id: 5,
    title: 'Vertical Striped Shirt',
    photo: '/images/product-card/vertical-striped-shirt.png',
    price: 212,
    rating: 5,
    oldPrice: 232,
    discount: 20,
    group: 'top',
  },
  {
    id: 6,
    title: 'Courage Graphic T-shirt',
    photo: '/images/product-card/courage-tshirt.png',
    price: 145,
    rating: 4,
    group: 'top',
  },
  {
    id: 7,
    title: 'Loose Fit Bermuda Shorts',
    photo: '/images/product-card/bermuda-shorts.png',
    price: 80,
    rating: 3,
    group: 'top',
  },
  {
    id: 8,
    title: 'Faded Skinny Jeans',
    photo: '/images/product-card/faded-jeans.png',
    price: 210,
    rating: 4.5,
    group: 'top',
  },
];
