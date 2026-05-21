import { User } from './user.model';

export interface LoginResponse {
  message: string;
  data: string;
  user?: User;
}
