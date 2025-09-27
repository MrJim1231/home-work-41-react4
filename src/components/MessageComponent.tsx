import { use } from "react";

interface MessageComponentProps {
  promise: Promise<string>;
}

const MessageComponent: React.FC<MessageComponentProps> = ({ promise }) => {
  // Використання use() для роботи з Promise
  const message: string = use(promise);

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
