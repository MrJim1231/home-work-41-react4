import { use } from "react";

// Створюємо проміс один раз (поза компонентом)
const messagePromise: Promise<string> = new Promise((resolve) => {
  setTimeout(() => {
    resolve("✅ Це повідомлення отримане з Promise через 2 секунди");
  }, 2000);
});

const MessageComponent = () => {
  // Використання use() для роботи з Promise
  const message: string = use(messagePromise);

  return (
    <div
      style={{ marginTop: "20px", padding: "10px", border: "1px solid gray" }}
    >
      <h2>Message Component</h2>
      <p>{message}</p>
    </div>
  );
};

export default MessageComponent;
