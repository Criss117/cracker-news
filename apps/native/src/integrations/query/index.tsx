import { CONFIG } from "@/lib/config";
import {
  QueryCache,
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";
import { DevToolsBubble } from "react-native-react-query-devtools";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 10, // 10 min antes de considerar datos "viejos"
      gcTime: 1000 * 60 * 10, // 10 min en caché antes de limpiar
      retry: 2, // reintentos en caso de error
      retryDelay: (attempt) => Math.min(1000 * 2 ** attempt, 30_000),

      // En mobile es común perder y recuperar conexión
      refetchOnWindowFocus: false, // no aplica en mobile, mejor apagarlo
      refetchOnReconnect: true, // sí refetch al volver a conectarse
      refetchOnMount: true,

      // Evitar waterfalls en listas largas (ej: top 500 stories)
      networkMode: "offlineFirst", // usa caché aunque haya conexión disponible,
    },
    mutations: {
      retry: 1,
      networkMode: "offlineFirst",
    },
  },
  // queryCache: new QueryCache({
  //   onError: (error) => {
  //     console.log(error);
  //   },
  // }),
});

const onCopy = async (text: string) => {
  return true;
};

export function QueryProvider({ children }: { children: React.ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      {children}
      {CONFIG.NODE_ENV === "development" && (
        <DevToolsBubble onCopy={onCopy} queryClient={queryClient} />
      )}
    </QueryClientProvider>
  );
}
