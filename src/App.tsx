import { Suspense } from "react";
import MessageComponent from "./components/MessageComponent";
import ErrorBoundary from "./components/ErrorBoundary";

// Створюємо проміс (імітація асинхронного запиту)
const messagePromise = new Promise<string>((resolve, reject) => {
  setTimeout(() => {
    // resolve("✅ Повідомлення отримано"); // успішний варіант
    resolve("✅ Це повідомлення отримане з Promise через 2 секунди");
    // reject(new Error("Не вдалося завантажити повідомлення")); // для тесту помилки
  }, 2000);
});

const App = () => {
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
