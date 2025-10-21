import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { decrementQty, incrementQty, removeItem } from "../app/Features/CartSlice";
import { ToastContainer } from "react-toastify";

const BillSection = () => {
  const cartItems = useSelector((state) => state.Cart);
  const dispatch = useDispatch();

  // Calculate total price safely
  const totalPrice = cartItems.reduce((acc, item) => {
    return acc + item.price * item.qty;
  }, 0);

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 w-full max-w-md mx-auto">
      <h2 className="text-2xl font-semibold mb-4 border-b pb-2">Bill Summary</h2>

      {/* Cart Items */}
      <div className="space-y-4">
        {cartItems.length === 0 ? (
          <p className="text-gray-500">Your cart is empty.</p>
        ) : (
          cartItems.map((item) => (
            <div
              key={item.id}
              className="flex justify-between items-center border-b pb-2"
            >
              {/* Product Info */}
              <div>
                <p className="font-medium">{item.name}</p>
                <p className="text-sm text-gray-500">
                  {item.qty} × ${item.price.toFixed(2)}
                </p>
              </div>

              {/* Quantity Controls */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => dispatch(decrementQty({ id: item.id }))}
                  className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
                >
                  –
                </button>
                <span>{item.qty}</span>
                <button
                  onClick={() => dispatch(incrementQty({ id: item.id }))}
                  className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
                >
                  +
                </button>
              </div>

              {/* Remove Button */}
              <button
                onClick={() => dispatch(removeItem({ id: item.id }))}
                className="ml-4 text-red-500 hover:text-red-700 text-sm"
              >
                Remove
              </button>

              {/* Item Total */}
              <p className="font-semibold ml-4">
                ${ (item.qty * item.price).toFixed(2) }
              </p>
            </div>
          ))
        )}
      </div>

      {/* Totals */}
      <div className="mt-6 border-t pt-4 space-y-2">
        <div className="flex justify-between font-semibold text-lg">
          <span>Total</span>
          <span>${totalPrice.toFixed(2)}</span>
        </div>
      </div>

      {/* Checkout Button */}
      <button className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-medium transition-colors">
        Proceed to Checkout
      </button>

      <ToastContainer />
    </div>
  );
};

export default BillSection;
