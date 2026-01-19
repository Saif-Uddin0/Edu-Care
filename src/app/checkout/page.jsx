"use client";

import { useSelector } from "react-redux";
import { motion } from "framer-motion";
import Link from "next/link";

const CheckoutPage = () => {
  const cartItems = useSelector((state) => state.cart?.items || []);

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (cartItems.length === 0) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center text-gray-500 text-lg">
        🛒 No items to checkout
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 lg:grid-cols-2 gap-10">

      {/* Billing Details */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="bg-white border rounded-xl p-8 shadow-sm"
      >
        <h2 className="text-2xl font-bold mb-6">Billing Details</h2>

        <form className="space-y-4">
          <input
            type="text"
            placeholder="Full Name"
            className="w-full border p-3 rounded-lg"
          />
          <input
            type="email"
            placeholder="Email Address"
            className="w-full border p-3 rounded-lg"
          />
          <input
            type="tel"
            placeholder="Phone Number"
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
              placeholder="Country"
              className="border p-3 rounded-lg"
            />
          </div>

          {/* Payment Method */}
          <div className="mt-6">
            <h3 className="font-semibold mb-2">Payment Method</h3>
            <div className="space-y-2">
              <label className="flex items-center gap-2">
                <input type="radio" name="payment" defaultChecked />
                Credit / Debit Card
              </label>
              <label className="flex items-center gap-2">
                <input type="radio" name="payment" />
                Mobile Banking
              </label>
              <label className="flex items-center gap-2">
                <input type="radio" name="payment" />
                Cash on Delivery
              </label>
            </div>
          </div>
        </form>
      </motion.div>

      {/* Order Summary */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="bg-white border rounded-xl p-8 shadow-sm h-fit"
      >
        <h2 className="text-2xl font-bold mb-6">Order Summary</h2>

        <div className="space-y-3">
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="flex justify-between text-sm text-gray-700"
            >
              <span>
                {item.title} × {item.quantity}
              </span>
              <span>${item.price * item.quantity}</span>
            </div>
          ))}
        </div>

        <hr className="my-4" />

        <div className="flex justify-between text-gray-600 mb-2">
          <span>Subtotal</span>
          <span>${total}</span>
        </div>

        <div className="flex justify-between text-gray-600 mb-4">
          <span>Tax</span>
          <span>$0</span>
        </div>

        <div className="flex justify-between text-xl font-bold">
          <span>Total</span>
          <span>${total}</span>
        </div>

        <Link href={'/checkout/paymentSuccessfull'}>
        <button className="w-full mt-6 py-3 bg-teal-500 text-white rounded-xl font-semibold hover:bg-teal-600 transition">
          Place Order
        </button></Link>
      </motion.div>
    </div>
  );
};

export default CheckoutPage;
