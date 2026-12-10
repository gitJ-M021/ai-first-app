import { useEffect, useState } from "react";

function App() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    callAPI();
  }, []);

  const callAPI = async () => {
    try {
      const response = await fetch("/api/hello");
      const result = await response.json();
      setMessage(result.message);
    } catch (err) {
      console.log(err);
    }
  };

  return <p className="font-bold p-4 text-3xl">{message}</p>;
}

export default App;
