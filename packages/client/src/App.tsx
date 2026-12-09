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
      console.log(result);
      setMessage(result.message);
    } catch (err) {
      console.log("err======", err);
    }
  };

  return <p>{message}</p>;
}

export default App;
