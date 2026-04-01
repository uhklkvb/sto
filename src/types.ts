export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  shopId: string;
}

export interface Shop {
  id: string;
  name: string;
  description: string;
  logo: string;
  banner: string;
  ownerId: string;
  category: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'buyer' | 'seller';
  shopId?: string;
}

export interface CartItem extends Product {
  quantity: number;
}
