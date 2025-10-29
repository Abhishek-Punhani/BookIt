import axios from "axios";
import { API_CONFIG } from "@/config";

export interface AuthUser {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  photo?: string;
  role: "user" | "admin";
  balance?: number;
}

export interface AuthResponse {
  status: "success" | "error";
  message: string;
  user?: AuthUser;
  accessToken?: string;
}

class AuthService {
  private static instance: AuthService;
  private accessToken: string | null = null;

  private constructor() {
    // Load token from localStorage on initialization
    if (typeof window !== "undefined") {
      this.accessToken = localStorage.getItem("accessToken");
    }
  }

  public static getInstance(): AuthService {
    if (!AuthService.instance) {
      AuthService.instance = new AuthService();
    }
    return AuthService.instance;
  }

  setToken(token: string) {
    this.accessToken = token;
    if (typeof window !== "undefined") {
      localStorage.setItem("accessToken", token);
    }
  }

  getToken(): string | null {
    return this.accessToken;
  }

  clearToken() {
    this.accessToken = null;
    if (typeof window !== "undefined") {
      localStorage.removeItem("accessToken");
    }
  }

  isAuthenticated(): boolean {
    return !!this.accessToken;
  }

  async register(
    email: string,
    password: string,
    firstName: string,
    lastName: string,
    photo?: string
  ): Promise<AuthResponse> {
    try {
      const response = await axios.post(
        `${API_CONFIG.AUTH_SERVER}/api/auth/register`,
        {
          email,
          password,
          firstName,
          lastName,
          photo,
        }
      );

      if (response.data.accessToken) {
        this.setToken(response.data.accessToken);
      }

      return response.data;
    } catch (error) {
      return {
        status: "error",
        message: error instanceof Error ? error.message : "Registration failed",
      };
    }
  }

  async login(email: string, password: string): Promise<AuthResponse> {
    try {
      const response = await axios.post(
        `${API_CONFIG.AUTH_SERVER}/api/auth/login`,
        {
          email,
          password,
        }
      );

      if (response.data.accessToken) {
        this.setToken(response.data.accessToken);
      }

      return response.data;
    } catch (error) {
      return {
        status: "error",
        message: error instanceof Error ? error.message : "Login failed",
      };
    }
  }

  async logout(): Promise<void> {
    try {
      await axios.post(
        `${API_CONFIG.AUTH_SERVER}/api/auth/logout`,
        {},
        {
          headers: {
            Authorization: `Bearer ${this.accessToken}`,
          },
        }
      );
    } catch (error) {
      console.error(
        "Logout error:",
        error instanceof Error ? error.message : error
      );
    } finally {
      this.clearToken();
    }
  }

  async getUser(): Promise<AuthUser | null> {
    if (!this.accessToken) return null;

    try {
      const response = await axios.get(
        `${API_CONFIG.AUTH_SERVER}/api/auth/user`,
        {
          headers: {
            Authorization: `Bearer ${this.accessToken}`,
          },
        }
      );
      return response.data.user;
    } catch (error) {
      console.error("Get user error:", error);
      return null;
    }
  }

  async refreshToken(): Promise<string | null> {
    try {
      const response = await axios.post(
        `${API_CONFIG.AUTH_SERVER}/api/auth/refresh-token`
      );
      if (response.data.accessToken) {
        this.setToken(response.data.accessToken);
        return response.data.accessToken;
      }
      return null;
    } catch (error) {
      this.clearToken();
      return null;
    }
  }

  async googleLogin(credential: string): Promise<AuthResponse> {
    try {
      const response = await axios.post(
        `${API_CONFIG.AUTH_SERVER}/api/auth/google-login`,
        {
          credential,
        }
      );

      if (response.data.accessToken) {
        this.setToken(response.data.accessToken);
      }

      return response.data;
    } catch (error) {
      return {
        status: "error",
        message: error instanceof Error ? error.message : "Google login failed",
      };
    }
  }
}

export const authService = AuthService.getInstance();
