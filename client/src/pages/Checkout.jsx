import React, { useState } from 'react'
import { useLocation } from 'react-router-dom'

const Checkout = () => {
  const [email, setEmail] = useState("");
  const location = useLocation()
  const product = location.state || {
    product: "Mini car Vacuum",
    price: 39
  }
  const handlePayment = async () => {
    if (!email) {
      return alert("Please enter email")
    }
    const res = await fetch("http://localhost:5000/payment/pay", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({
        email,
        amount: product.price
      })
    });

    const data = await res.json();
    if (data.url) {
      window.location.href = data.url;
    }
    
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-6">

      <div className="bg-white rounded-2xl shadow-lg w-full max-w-5xl grid md:grid-cols-2 overflow-hidden">

        <div className="p-8">

          <h2 className="text-2xl font-bold mb-6">Checkout</h2>

          <div className="space-y-4">

            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e)=> setEmail(e.target.value)}
              className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
            />

            <input
              type="text"
              placeholder="Full name"
              className="w-full border p-3 rounded-lg"
            />

            <input
              type="text"
              placeholder="Address"
              className="w-full border p-3 rounded-lg"
            />

            <div className="grid grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="City"
                className="border p-3 rounded-lg"
              />
              <input
                type="text"
                placeholder="Postal Code"
                className="border p-3 rounded-lg"
              />
            </div>

          </div>

          <button onClick={handlePayment} className="mt-6 w-full bg-black text-white py-4 rounded-xl text-lg hover:scale-105 transition">
            Complete Order
          </button>

          <p className="text-sm text-gray-500 mt-4">
            🔒 Secure checkout
          </p>

        </div>


        {/* RIGHT SIDE - ORDER SUMMARY */}
        <div className="bg-gray-50 p-8">

          <h3 className="text-xl font-semibold mb-6">Order Summary</h3>

          <div className="flex items-center gap-4 mb-6">
            <img
              src="https://via.placeholder.com/80"
              className="rounded-lg"
            />

            <div>
              <p className="font-semibold">{product.product}</p>
              <p className="text-gray-500">Qty: 1</p>
            </div>
          </div>

          <div className="space-y-3 text-sm">

            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>${product.price}</span>
            </div>

            <div className="flex justify-between">
              <span>Shipping</span>
              <span>Free</span>
            </div>

            <div className="flex justify-between font-bold text-lg">
              <span>Total</span>
              <span>${product.price}</span>
            </div>

          </div>

        </div>

      </div>

    </div>

  )
}

export default Checkout