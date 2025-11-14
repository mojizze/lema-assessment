import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import UsersTable from "./pages/UsersTable";
import UserPosts from "./pages/UserPosts";
import "./App.css";

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<UsersTable />} />
          <Route path="/users/:userId/posts" element={<UserPosts />} />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
