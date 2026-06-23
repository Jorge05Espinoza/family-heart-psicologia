import Home from "./pages/Home";
import ChatbotAdmin from "./components/ChatbotAdmin";

function App() {
  const isAdmin = window.location.pathname === "/admin/chatbot";
  return isAdmin ? <ChatbotAdmin /> : <Home />;
}

export default App;