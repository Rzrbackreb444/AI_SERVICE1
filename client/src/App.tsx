import { Route, Switch } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import ComprehensiveLaundromatPlatform from "@/pages/comprehensive-laundromat-platform";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      retry: (failureCount, error: any) => {
        if (error?.status === 404) return false;
        return failureCount < 3;
      },
    },
  },
});

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen">
        <Switch>
          <Route path="/" component={ComprehensiveLaundromatPlatform} />
          <Route path="/platform" component={ComprehensiveLaundromatPlatform} />
          <Route>
            <div className="min-h-screen flex items-center justify-center">
              <div className="text-center">
                <h1 className="text-2xl font-bold mb-4">LaundryIQ Platform</h1>
                <p className="text-gray-600 mb-4">Comprehensive laundromat management solution</p>
                <a href="/" className="text-blue-600 hover:text-blue-800 underline">
                  Go to Platform
                </a>
              </div>
            </div>
          </Route>
        </Switch>
      </div>
      <Toaster />
    </QueryClientProvider>
  );
}