import { User } from './user.model';

export interface RegisterResponse {
  message: string;
  token: string;
  newUser: User;
}
