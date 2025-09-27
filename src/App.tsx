import { Suspense } from "react";
import MessageComponent from "./components/MessageComponent";

const App = () => {
  return (
    <div style={{ padding: "20px" }}>
      <Suspense fallback={<p>⌛ Завантаження...</p>}>
        <MessageComponent />
      </Suspense>
    </div>
  );
};

export default App;
