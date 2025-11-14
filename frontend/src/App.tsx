import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import UsersTable from "./pages/UsersTable";
import "./App.css";

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <UsersTable />
    </QueryClientProvider>
  );
}

export default App;
