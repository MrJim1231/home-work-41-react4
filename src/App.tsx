import React, { Suspense } from "react";
import MessageComponent from "./components/MessageComponent";
import ErrorBoundary from "./components/ErrorBoundary";

// Створюємо проміс (імітація асинхронного запиту)
const messagePromise: Promise<string> = new Promise((resolve, reject) => {
  setTimeout(() => {
    if (Math.random() > 0.5) {
      resolve("✅ Це повідомлення отримане з Promise через 2 секунди");
    } else {
      reject(new Error("❌ Не вдалося завантажити повідомлення"));
    }
  }, 2000);
});

const App: React.FC = () => {
  return (
    <div style={{ padding: "20px" }}>
      <ErrorBoundary>
        <Suspense fallback={<p>⌛ Завантаження...</p>}>
          <MessageComponent promise={messagePromise} />
        </Suspense>
      </ErrorBoundary>
    </div>
  );
};

export default App;
