import { AuthResponse } from "@/domain/models/authResponse";
import { ErrorResponse } from "@/domain/models/errorResponse";
import { User } from "@/domain/models/user";
import { RegisterUseCase } from "@/domain/useCases/auth/RegisterUseCase";

export class RegisterViewModel {
  private registerUseCase: RegisterUseCase;

  constructor({ registerUseCase }: { registerUseCase: RegisterUseCase }) {
    this.registerUseCase = registerUseCase;
  }

  async register(user: User): Promise<AuthResponse | ErrorResponse> {
    return await this.registerUseCase.execute(user);
  }
}
