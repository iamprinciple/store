import React from 'react'

const Benefit = () => {
    return (
        <div>
            <section class="bg-gray-50 py-16">

                <div class="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-8 text-center">

                    <div>
                        <h3 class="font-bold text-xl mb-2">Instant Pain Relief</h3>
                        <p class="text-gray-600">Relax neck muscles in minutes.</p>
                    </div>

                    <div>
                        <h3 class="font-bold text-xl mb-2">Anti-Aging</h3>
                        <p class="text-gray-600">Reduces wrinkles and tightens skin.</p>
                    </div>

                    <div>
                        <h3 class="font-bold text-xl mb-2">Portable</h3>
                        <p class="text-gray-600">Use at home, office, or travel.</p>
                    </div>

                </div>

            </section>
            <section class="max-w-6xl mx-auto px-6 py-16 text-center">

                <h2 class="text-3xl font-bold mb-8">
                    See It In Action
                </h2>

                {/* <div class="aspect-video bg-gray-200 rounded-xl">
                    <!-- TikTok / product video -->
                </div> */}

            </section>
        </div>
    )
}

export default Benefit