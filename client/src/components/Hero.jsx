import React from 'react'
import { useNavigate } from "react-router-dom"
const Hero = () => {
    const navigate = useNavigate()
    return (
        <section class="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-10 items-center">

            <img
                src="https://via.placeholder.com/500"
                class="rounded-2xl shadow-lg"
            />

            <div>

                <h1 class="text-4xl font-bold mb-4">
                    GlowLift™ Neck Massager
                </h1>

                <p class="text-lg mb-6 text-gray-600">
                    Reduce neck pain, wrinkles, and tension in minutes.
                    Used by 50,000+ happy customers.
                </p>

                <div class="flex items-center gap-4 mb-6">
                    <span class="text-3xl font-bold text-green-600">$39.99</span>
                    <span class="line-through text-gray-400">$79.99</span>
                </div>

                <button onClick={() => navigate("/checkout", {
                    state:{
                        product: "Mini Car Vacuum",
                        price: 39.99
                    }
                })} class="bg-black text-white px-8 py-4 rounded-xl text-lg hover:scale-105 transition">
                    Buy Now
                </button>

                <p class="mt-4 text-sm text-gray-500">
                    Free Worldwide Shipping • 30-Day Guarantee
                </p>

            </div>
        </section>
    )
}

export default Hero