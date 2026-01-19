"use client";

import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";
import Link from "next/link";

export default function PaymentSuccess() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="bg-white max-w-md w-full rounded-2xl shadow-lg p-8 text-center"
      >
        {/* Icon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring" }}
          className="flex justify-center"
        >
          <CheckCircle size={80} className="text-green-500" />
        </motion.div>

        {/* Text */}
        <h1 className="text-2xl font-bold mt-4 text-gray-800">
          Payment Successful 🎉
        </h1>
        <p className="text-gray-500 mt-2">
          Thank you for your purchase. Your payment has been processed
          successfully.
        </p>

        {/* Order Info */}
        <div className="bg-gray-100 rounded-xl p-4 mt-6 text-left">
          <div className="flex justify-between text-sm text-gray-600">
            <span>Payment Status</span>
            <span className="text-green-600 font-semibold">Completed</span>
          </div>
          <div className="flex justify-between text-sm text-gray-600 mt-2">
            <span>Transaction ID</span>
            <span className="font-medium">#TXN123456</span>
          </div>
        </div>

        {/* Buttons */}
        <div className="mt-6 space-y-3">
          {/* <Link href="/dashboard">
            <button className="w-full py-3 rounded-xl bg-teal-500 text-white font-semibold hover:bg-teal-600 transition">
              Go to Dashboard
            </button>
          </Link> */}


          <Link href="/">
            <button className="w-full py-3 rounded-xl bg-teal-500 text-white font-semibold hover:bg-teal-600 transition">
              Back to Home
            </button>
          </Link>

          {/* <Link href="/">
            <button className="w-full py-3 rounded-xl border font-semibold text-gray-700 hover:bg-gray-100 transition">
              Back to Home
            </button>
          </Link> */}
        </div>
      </motion.div>
    </div>
  );
}
