export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image_url: string;
  category: string;
  available: boolean;
  created_at: string;
  updated_at: string;
}

export interface CartItem extends MenuItem {
  quantity: number;
}
