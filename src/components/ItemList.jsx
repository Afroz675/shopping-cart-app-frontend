import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "./Navbar"; 


export default function ItemList({ token }) {
  const [items, setItems] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/items").then((res) => {
      setItems(res.data);
    });
  }, []);

  const addToCart = async (itemId) => {
    await axios.post(
      "http://localhost:5000/carts",
      { itemId },
      { headers: { Authorization: token } }
    );
    alert("Item added to cart");
  };

  const viewCart = async () => {
    const res = await axios.get("http://localhost:5000/carts", {
      headers: { Authorization: token },
    });
    alert(JSON.stringify(res.data));
  };

  const viewOrders = async () => {
    const res = await axios.get("http://localhost:5000/orders", {
      headers: { Authorization: token },
    });
    alert(JSON.stringify(res.data));
  };

  const checkout = async () => {
    await axios.post(
      "http://localhost:5000/orders",
      {},
      { headers: { Authorization: token } }
    );
    alert("Order successful");
  };

  return (
    <div>
      <Navbar onCart={viewCart} onOrders={viewOrders} onCheckout={checkout} />

      <div className="grid grid-cols-3 gap-6 p-6">
        {items.map((item) => (
          <div
            key={item._id}
            className="border p-4 rounded shadow hover:bg-gray-100 cursor-pointer"
            onClick={() => addToCart(item._id)}
          >
            <h2 className="font-bold">{item.name}</h2>
            <p>₹{item.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}