"use client";
import React from 'react';
import { motion } from "framer-motion";
import { useDispatch, useSelector } from 'react-redux';
import {  Minus, Plus, Trash2 } from 'lucide-react';
import { decreaseQuantity, increaseQuantity, removeFromCart } from '@/Redux/CartSlice';
import Link from 'next/link';

const ShowAddtCart = () => {
    const dispatch = useDispatch();
    const cartItems = useSelector((state) => state.cart?.items || []);

    const subtotal = cartItems.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    if (cartItems.length === 0) {
        return (
            <div className="min-h-[60vh] flex items-center justify-center text-gray-500 text-lg">
                🛒 Your cart is empty
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 lg:grid-cols-3 gap-10">

            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-6">
                <h1 className="text-3xl font-bold mb-6">
                    Shopping Cart ({cartItems.length})
                </h1>

                {cartItems.map((item) => (
                    <motion.div
                        key={item.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex gap-6 bg-white p-5 rounded-xl shadow-sm border"
                    >
                        {/* Image */}
                        <img
                            src={item.image}
                            alt={item.title}
                            className="w-28 h-20 object-cover rounded-lg"
                        />

                        {/* Info */}
                        <div className="flex-1">
                            <h2 className="text-lg font-semibold">{item.title}</h2>
                            <p className="text-sm text-gray-500">
                                Instructor: {item.instructor}
                            </p>

                            {/* Quantity */}
                            <div className="flex items-center gap-3 mt-4">
                                <button onClick={() => dispatch(decreaseQuantity(item.id))} className="p-2 border rounded-md hover:bg-gray-100">
                                    <Minus size={16} />
                                </button>
                                <span className="font-semibold">{item.quantity}</span>
                                <button onClick={() => dispatch(increaseQuantity(item.id))} className="p-2 border rounded-md hover:bg-gray-100">
                                    <Plus size={16} />
                                </button>
                            </div>
                        </div>

                        {/* Price + Remove */}
                        <div className="flex flex-col items-end justify-between">
                            <span className="text-lg font-bold">${item.price}</span>
                            <button onClick={() => dispatch(removeFromCart(item.id))} className="text-red-500 hover:text-red-600 flex items-center gap-1 text-sm">
                                <Trash2 size={16} /> Remove
                            </button>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Summary */}
            <div className="bg-white border rounded-xl p-6 h-fit shadow-sm">
                <h2 className="text-xl font-semibold mb-4">Order Summary</h2>

                <div className="flex justify-between text-gray-600 mb-2">
                    <span>Subtotal</span>
                    <span>${subtotal}</span>
                </div>

                <div className="flex justify-between text-gray-600 mb-4">
                    <span>Tax</span>
                    <span>$0</span>
                </div>

                <hr />

                <div className="flex justify-between text-lg font-bold mt-4">
                    <span>Total</span>
                    <span>${subtotal}</span>
                </div>


                <Link href={'/checkout'}>
                        <button className="btn btn-ghost w-full mt-6 py-3 bg-teal-500 text-white rounded-xl">
                            Proceed to Checkout
                        </button>
                    
                </Link>



            </div>
        </div>
    );
};

export default ShowAddtCart;