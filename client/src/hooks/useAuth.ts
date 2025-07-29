import { useQuery } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

export function useAuth() {
  // Bypass authentication completely - direct access for owner
  return {
    user: { id: 1, email: "owner@laundryiq.com", name: "Owner" },
    isLoading: false,
    isAuthenticated: true,
    error: null
  };
}