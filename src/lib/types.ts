export type Service = {
  id: string;
  name: string;
  category: 'booking' | 'maintenance' | 'training' | 'calibration';
  description: string;
  price: number;
  unit: string;
  duration_hours: number | null;
  image_url: string | null;
};

export type CartItem = {
  id: string;
  service_id: string;
  quantity: number;
  services: Service | Service[];
};

export type OrderItem = {
  id: string;
  order_id: string;
  service_name: string;
  unit_price: number;
  quantity: number;
};

export type Order = {
  id: string;
  total: number;
  receipt_number: string;
  created_at: string;
  order_items: OrderItem[];
};
