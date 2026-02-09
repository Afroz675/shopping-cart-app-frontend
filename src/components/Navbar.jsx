import { ShoppingCart, History, LogOut } from "lucide-react";
export default function Navbar({ onCart, onOrders, onCheckout}) {
  return (
    <div className="flex justify-between bg-gray-900 text-white p-4">
      <h1 className="text-xl font-bold">Shopping Cart</h1>
      <div className="space-x-3">
        <button onClick={onCart} className="bg-blue-500 px-3 py-1 rounded">

          <ShoppingCart size={18}/>Cart
        </button>
        <button onClick={onOrders} className="bg-green-500 px-3 py-1 rounded"> 
            <History size={18}/>
          Order History
        </button>
        <button onClick={onCheckout} className="bg-red-500 px-3 py-1 rounded">
            < onCheckout size={18}/>
          Checkout
        </button>
      </div>
    </div>
  );
}