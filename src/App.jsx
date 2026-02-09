import { useState } from "react";
import Login from "./components/Login";
import ItemList from "./components/ItemList";

export default function App() {
  const [token, setToken] = useState(localStorage.getItem("token"));

  return (
    <div>
      {token ? (
        <ItemList token={token} setToken={setToken} />
      ) : (
        <Login setToken={setToken} />
      )}
    </div>
  );
}