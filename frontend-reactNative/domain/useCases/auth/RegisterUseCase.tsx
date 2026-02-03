import { AuthResponse } from "@/domain/models/authResponse";
import { ErrorResponse } from "@/domain/models/errorResponse";
import { User } from "@/domain/models/user";
import { AuthRepository } from "@/domain/repository/AuthRepository";

export class RegisterUseCase {
  private authRepository: AuthRepository;
  constructor({ authRepository }: { authRepository: AuthRepository }) {
    this.authRepository = authRepository;
  }

  async execute(user: User): Promise<AuthResponse | ErrorResponse> {
    return await this.authRepository.register(user);
  }
}
