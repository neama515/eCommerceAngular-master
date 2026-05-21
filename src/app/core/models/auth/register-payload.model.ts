import { LoginPayload } from './login-payload.model';

export interface RegisterPayload extends LoginPayload {
  name: string;
  email?: string;
  gender?: 'male' | 'female' | 'other';
  role?: 'user' | 'admin';
}
