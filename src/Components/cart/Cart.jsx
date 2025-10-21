import React, { useState, useEffect } from "react"
import { useSelector, useDispatch } from "react-redux"
import { increment, decrement, clearcart } from "../app/Features/ProductcartSlice"
import { X } from "lucide-react"

const Cart = ({ onClose }) => {
  const dispatch = useDispatch()
  const { items, totalQuantity, totalAmount } = useSelector((state) => state.cart)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setTimeout(() => setIsVisible(true), 50)
  }, [])

  return (
    <>
      {/* Dim Background Overlay */}
      <div
        onClick={onClose}
        className={`fixed inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300 z-40 ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}
      ></div>

      {/* Slide-in Cart Panel */}
      <div
        className={`fixed top-0 right-0 h-full bg-white shadow-2xl border-l border-gray-200 
        transform transition-transform duration-500 ease-in-out
        ${isVisible ? "translate-x-0" : "translate-x-full"} 
        w-full sm:w-[300px] md:w-[350px] z-50 overflow-y-auto`}
      >
        <div className="p-4 relative">
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-3 text-red-600 hover:scale-110 font-extrabold"
          >
            <X className="w-6 h-6 " />
          </button>

          <h2 className="text-2xl font-bold mb-6 text-center text-blue-700">
            🛍 Shopping Cart
          </h2>

          {/* Empty Cart */}
          {items.length === 0 ? (
            <div className="flex flex-col justify-center items-center mt-20">
              <p className="text-xl text-gray-600 font-medium">Your Cart is Empty</p>
            </div>
          ) : (
            <>
              {/* Cart Items */}
              <div className="space-y-4">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col sm:flex-row items-center justify-between bg-white p-3 rounded-lg shadow-sm border border-gray-200"
                  >
                    <div className="flex items-center gap-3 w-full sm:w-1/2">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-16 h-16 object-contain bg-gray-50 rounded-md"
                      />
                      <div>
                        <h3 className="font-semibold text-gray-800 text-sm">{item.title}</h3>
                        <p className="text-blue-600 font-semibold mt-1 text-sm">
                          ${item.price}
                        </p>
                      </div>
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-2 mt-3 sm:mt-0">
                      <button
                        onClick={() => dispatch(decrement(item))}
                        className="bg-gray-200 hover:bg-gray-300 px-2 py-0.5 rounded text-base font-bold"
                      >
                        -
                      </button>
                      <span className="text-base font-semibold">{item.quantity}</span>
                      <button
                        onClick={() => dispatch(increment(item))}
                        className="bg-gray-200 hover:bg-gray-300 px-2 py-0.5 rounded text-base font-bold"
                      >
                        +
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Total Section */}
              <div className="mt-6 text-right bg-blue-50 p-4 rounded-lg shadow-sm">
                <p className="text-base font-semibold">
                  Total Quantity: <span className="text-blue-600">{totalQuantity}</span>
                </p>
                <p className="text-base font-semibold mt-1">
                  Total Amount: <span className="text-blue-600">${totalAmount.toFixed(2)}</span>
                </p>
                <button
                  onClick={() => dispatch(clearcart())}
                  className="mt-3 bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded-lg font-medium transition-all"
                >
                  Clear Cart
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  )
}

export default Cart
