import { ChatProvider } from "./context/ChatContext";
import Home from "./pages/Home";

export default function App() {
  return (
    <ChatProvider>
      <Home />
    </ChatProvider>
  );
}
