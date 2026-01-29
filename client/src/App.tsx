import "./App.css";
import { UserProfile } from "./components/UserProfile";
import { trpc } from "./trpc";

function App() {
  const { data } = trpc.hello.useQuery();

  return (
    <div className="app">
      <header>
        <h1>tRPC Demo App</h1>
        <p>{data?.message}</p>
      </header>
      <UserProfile />
    </div>
  );
}

export default App;
