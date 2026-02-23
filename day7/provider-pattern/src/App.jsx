import Dashboard from "./components/Dashboard";
import NavBar from "./components/NavBar";
import UserProvider from "./provider/UserProvider";
function App() {
  return (
    <div className="flex flex-col">
      <UserProvider>
        <NavBar />
        <Dashboard />
      </UserProvider>
    </div>
  );
}

export default App;
