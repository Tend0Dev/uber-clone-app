import { AuthResponse } from "../models/authResponse";
import { ErrorResponse } from "../models/errorResponse";
import { User } from "../models/user";

export interface AuthRepository {
  login(email: string, password: string): Promise<AuthResponse | ErrorResponse>;
  register(user: User): Promise<AuthResponse | ErrorResponse>;
}
