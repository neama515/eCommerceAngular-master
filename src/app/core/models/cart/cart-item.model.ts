export interface CartItem {
  prodId: string;
  quantity: number;
  price: number;
  name: string;
  slug: string;
  imgUrl?: string;
  stock: number;
  isPriceChanged: boolean;
}
