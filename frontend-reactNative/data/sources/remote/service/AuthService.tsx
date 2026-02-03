import { AuthResponse } from "@/domain/models/authResponse";
import {
  defaulErrorResponse,
  ErrorResponse,
} from "@/domain/models/errorResponse";
import { User } from "@/domain/models/user";
import { ApiRequestHandler } from "../api/apiRequestHandler";

export class AuthService {
  async login(
    email: string,
    password: string,
  ): Promise<AuthResponse | ErrorResponse> {
    try {
      const response = await ApiRequestHandler.post<AuthResponse>(
        "/auth/login",
        {
          email: email,
          password: password,
        },
      );
      return response.data;
    } catch (error: any) {
      if (error.response) {
        const errorData: ErrorResponse = error.response.data;
        if (Array.isArray(errorData.message)) {
          console.error("Multiples errores:", errorData.message.join(", "));
        } else {
          console.error("error unico del servidor:", errorData);
        }
        return errorData;
      } else {
        console.error("Error de red o desconocido:", error.message);
        return defaulErrorResponse;
      }
    }
  }

  async register(user: User): Promise<AuthResponse | ErrorResponse> {
    try {
      const response = await ApiRequestHandler.post<AuthResponse>(
        "/auth/register",
        user,
      );
      return response.data;
    } catch (error: any) {
      if (error.response) {
        const errorData: ErrorResponse = error.response.data;
        if (Array.isArray(errorData.message)) {
          console.error("Multiples errores:", errorData.message.join(", "));
        } else {
          console.error("error unico del servidor:", errorData);
        }
        return errorData;
      } else {
        console.error("Error de red o desconocido:", error.message);
        return defaulErrorResponse;
      }
    }
  }
}
