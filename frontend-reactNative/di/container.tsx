import { LoginViewModel } from "@/app/(auth)/login/LoginViewModel";
import { RegisterViewModel } from "@/app/(auth)/register/RegisterViewModel";
import { AuthRepositoryImpl } from "@/data/repository/AuthRepositoryImpl";
import { AuthService } from "@/data/sources/remote/service/AuthService";
import { LoginUseCase } from "@/domain/useCases/auth/LoginUseCase";
import { RegisterUseCase } from "@/domain/useCases/auth/RegisterUseCase";
import { asClass, createContainer } from "awilix";

const container = createContainer();

container.register({
  // SERVICES
  authService: asClass(AuthService).singleton(),

  // REPOSITORIES
  authRepository: asClass(AuthRepositoryImpl).singleton(),

  // USE CASES
  loginUseCase: asClass(LoginUseCase).singleton(),
  registerUseCase: asClass(RegisterUseCase).singleton(),

  // VIEW MODELS
  loginViewModel: asClass(LoginViewModel).singleton(),
  registerViewModel: asClass(RegisterViewModel).singleton(),
});

export { container };

