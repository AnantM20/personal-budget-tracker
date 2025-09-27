// Authentication utilities for Django REST API integration
export interface User {
  id: number
  username: string
  email: string
  first_name: string
  last_name: string
}

export interface AuthResponse {
  access: string
  refresh: string
  user: User
}

export interface LoginCredentials {
  username: string
  password: string
}

// Mock API base URL - replace with your Django backend URL
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api"

export class AuthService {
  static async login(credentials: LoginCredentials): Promise<AuthResponse> {
    // Mock implementation - replace with actual Django API call
    if (credentials.username === "demo" && credentials.password === "demo123") {
      const mockResponse: AuthResponse = {
        access: "mock-access-token",
        refresh: "mock-refresh-token",
        user: {
          id: 1,
          username: "demo",
          email: "demo@example.com",
          first_name: "Demo",
          last_name: "User",
        },
      }
      localStorage.setItem("auth_token", mockResponse.access)
      localStorage.setItem("refresh_token", mockResponse.refresh)
      localStorage.setItem("user", JSON.stringify(mockResponse.user))
      return mockResponse
    }
    throw new Error("Invalid credentials")
  }

  static logout(): void {
    localStorage.removeItem("auth_token")
    localStorage.removeItem("refresh_token")
    localStorage.removeItem("user")
  }

  static getToken(): string | null {
    return localStorage.getItem("auth_token")
  }

  static getUser(): User | null {
    const userStr = localStorage.getItem("user")
    return userStr ? JSON.parse(userStr) : null
  }

  static isAuthenticated(): boolean {
    return !!this.getToken()
  }
}
