import { UserProvider } from "./contexts/UserContext";
import Router from "./routers/router";

export default function App() {
  return (
    <UserProvider>
      <Router />
    </UserProvider>
  );
}
