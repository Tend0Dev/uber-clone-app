import { AuthResponse } from "@/domain/models/authResponse";
import { ErrorResponse } from "@/domain/models/errorResponse";
import { User } from "@/domain/models/user";
import { AuthRepository } from "@/domain/repository/AuthRepository";
import { AuthService } from "../sources/remote/service/AuthService";

export class AuthRepositoryImpl implements AuthRepository {
  private authService: AuthService;
  constructor({ authService }: { authService: AuthService }) {
    this.authService = authService;
  }

  async register(user: User): Promise<AuthResponse | ErrorResponse> {
    return await this.authService.register(user);
  }

  async login(
    email: string,
    password: string,
  ): Promise<AuthResponse | ErrorResponse> {
    return await this.authService.login(email, password);
  }
}
