import { Navbar } from "./components/NavBar";
import HomePage from "./pages/HomePage";

function App() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <HomePage />
    </div>
  );
}

export default App;