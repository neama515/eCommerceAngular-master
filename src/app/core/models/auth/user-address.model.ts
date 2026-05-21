export interface UserAddress {
  label: 'home' | 'work' | 'other';
  city?: string;
  street?: string;
  building?: string;
  floor?: string;
  apartment?: string;
  isDefault: boolean;
}
