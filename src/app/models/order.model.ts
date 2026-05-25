export interface OrderItem {
  productId: number;
  name: string;
  brand: string;
  image_url: string;
  price: number;
  qty: number;
}

export interface Order {
  id: string;
  date: string;
  paymentMethod: 'cash' | 'gcash';
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  total: number;
  status: 'Pending' | 'Shipped' | 'Delivered' | 'Received';
}