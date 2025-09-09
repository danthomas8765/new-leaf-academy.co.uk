// This script is designed to be deployed as a Cloudflare Worker.
// It intercepts incoming requests and serves the static HTML content for the New Leaf Academy website.

addEventListener('fetch', event => {
    event.respondWith(handleRequest(event.request));
});

/**
 * Main function to handle the incoming request.
 * @param {Request} request The incoming request.
 */
async function handleRequest(request) {
    // The HTML content for the website is stored as a constant string.
    const htmlContent = `
<!DOCTYPE html>
<html lang="en" class="scroll-smooth">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>New Leaf Academy - Start Fresh, Grow Smart</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
    <script src="https://cdn.tailwindcss.com"></script>
    <style>
        body {
            font-family: 'Inter', sans-serif;
            @apply bg-gray-50 text-gray-800;
        }
        .section-padding {
            @apply py-16 md:py-24;
        }
        .container-px {
            @apply max-w-7xl mx-auto px-4 sm:px-6 lg:px-8;
        }
    </style>
</head>
<body>

    <!-- Header -->
    <header class="sticky top-0 z-50 bg-white shadow-sm">
        <div class="container-px flex items-center justify-between h-16">
            <a href="#hero" class="h-10">
                <img src="https://placehold.co/200x50/065f46/d1d5db?text=New+Leaf+Academy" alt="New Leaf Academy Logo" class="h-full object-contain">
            </a>
            <div class="hidden md:flex space-x-8 text-gray-600 font-medium">
                <a href="#about" class="hover:text-emerald-600 transition duration-300">About Us</a>
                <a href="#services" class="hover:text-emerald-600 transition duration-300">Services</a>
                <a href="#contact" class="hover:text-emerald-600 transition duration-300">Contact</a>
            </div>
            <a href="#contact"
                class="bg-emerald-600 text-white font-semibold py-2 px-4 rounded-lg shadow-md hover:bg-emerald-700 transition duration-300">
                Book a Taster
            </a>
        </div>
    </header>

    <!-- Hero Section -->
    <section id="hero" class="section-padding bg-emerald-600 text-white text-center">
        <div class="container-px">
            <h1 class="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-4">
                Start fresh, grow smart.
            </h1>
            <p class="text-lg md:text-xl max-w-3xl mx-auto mb-8">
                Unlock your full potential with personalised online tutoring. We're here to boost your confidence and
                level up your skills.
            </p>
            <a href="#contact"
                class="bg-white text-emerald-600 font-bold py-3 px-8 rounded-full shadow-lg hover:bg-gray-100 transition duration-300 transform hover:scale-105 inline-flex items-center space-x-2">
                <span>Book a Free Taster Session</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                    class="lucide lucide-arrow-right">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                </svg>
            </a>
        </div>
    </section>

    <!-- About Section -->
    <section id="about" class="section-padding">
        <div class="container-px text-center">
            <h2 class="text-3xl font-bold mb-4">Why Choose Us?</h2>
            <p class="text-lg text-gray-600 max-w-4xl mx-auto mb-12">
                At New Leaf Academy, we're not just about improving grades; we're about building a strong foundation
                for future success. We're passionate about helping students feel empowered and confident in their
                abilities.
            </p>
            <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                <div class="p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                    <div class="mb-4 text-emerald-600">
                        <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none"
                            stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                            class="lucide lucide-leaf mx-auto">
                            <path
                                d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17.5 8 22 11.8A11.93 11.93 0 0 0 16.5 20h-5.5Z" />
                            <path d="M2 13.15a6 6 0 0 1 4.5 4.35C9.65 18.33 12 21.8 15.5 17.5 15.5 19 14 21.5 12 22c-7.3-2.5-9.4-7.8-9-8.8Z" />
                        </svg>
                    </div>
                    <h3 class="text-xl font-semibold mb-2">Personalised Sessions</h3>
                    <p class="text-gray-600">
                        We tailor every session to the student's unique learning style and needs. It's about their
                        goals, at their pace.
                    </p>
                </div>
                <div class="p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                    <div class="mb-4 text-emerald-600">
                        <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none"
                            stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                            class="lucide lucide-users-2 mx-auto">
                            <path d="M14 19a6 6 0 0 0-12 0" />
                            <circle cx="8" cy="9" r="4" />
                            <path d="M22 19a6 6 0 0 0-6-6 4 4 0 1 0 0-8" />
                        </svg>
                    </div>
                    <h3 class="text-xl font-semibold mb-2">Expert Tutors</h3>
                    <p class="text-gray-600">
                        Our experienced tutors have a track record of improving grades and supporting students through
                        exams and on to university.
                    </p>
                </div>
                <div class="p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                    <div class="mb-4 text-emerald-600">
                        <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none"
                            stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                            class="lucide lucide-trophy mx-auto">
                            <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
                            <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
                            <path d="M4.5 22h15" />
                            <path d="M12 17v5" />
                            <path d="M12 17a8 8 0 0 1-8-8 8.5 8.5 0 1 1 16 0A8 8 0 0 1 12 17Z" />
                        </svg>
                    </div>
                    <h3 class="text-xl font-semibold mb-2">Proven Results</h3>
                    <p class="text-gray-600">
                        We are dedicated to helping students boost their confidence, which leads to better skills and
                        improved grades.
                    </p>
                </div>
            </div>
        </div>
    </section>

    <!-- Services Section -->
    <section id="services" class="section-padding bg-white">
        <div class="container-px text-center">
            <h2 class="text-3xl font-bold mb-4">Our Subjects</h2>
            <p class="text-lg text-gray-600 max-w-4xl mx-auto mb-12">
                We offer expert-led online tutoring for GCSE and A-level students in the following core subjects.
            </p>
            <div class="grid md:grid-cols-3 gap-8">
                <div class="p-8 bg-gray-50 rounded-xl shadow-lg">
                    <h3 class="text-2xl font-bold text-gray-900 mb-2">English</h3>
                    <p class="text-gray-600">
                        From dissecting Shakespeare to crafting compelling essays, we help students master the art of
                        language and literature.
                    </p>
                </div>
                <div class="p-8 bg-gray-50 rounded-xl shadow-lg">
                    <h3 class="text-2xl font-bold text-gray-900 mb-2">Maths</h3>
                    <p class="text-gray-600">
                        Building a solid foundation in numeracy and problem-solving, our tutors make complex concepts
                        simple and accessible.
                    </p>
                </div>
                <div class="p-8 bg-gray-50 rounded-xl shadow-lg">
                    <h3 class="text-2xl font-bold text-gray-900 mb-2">Science</h3>
                    <p class="text-gray-600">
                        We cover Biology, Chemistry, and Physics, helping students understand the principles of the
                        natural world and excel in their exams.
                    </p>
                </div>
            </div>
        </div>
    </section>

    <!-- Contact Section -->
    <section id="contact" class="section-padding">
        <div class="container-px">
            <div class="text-center max-w-2xl mx-auto mb-12">
                <h2 class="text-3xl font-bold mb-4">Ready to Start Your Journey?</h2>
                <p class="text-lg text-gray-600">
                    Book your **free taster session** today to experience our personalised approach.
                </p>
            </div>
            <div class="flex flex-col md:flex-row items-center md:items-start justify-center gap-12">
                <div class="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
                    <h3 class="text-2xl font-semibold mb-4 text-center">Get in Touch</h3>
                    <div class="space-y-6">
                        <div class="flex items-center space-x-4">
                            <div class="p-3 bg-emerald-100 rounded-full text-emerald-600">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                                    fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
                                    stroke-linejoin="round" class="lucide lucide-mail">
                                    <rect width="20" height="16" x="2" y="4" rx="2" />
                                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                                </svg>
                            </div>
                            <a href="mailto:d.thomas@new-leaf-academy.co.uk" class="text-gray-600 hover:text-emerald-600 transition-colors">
                                d.thomas@new-leaf-academy.co.uk
                            </a>
                        </div>
                        <div class="flex items-center space-x-4">
                            <div class="p-3 bg-emerald-100 rounded-full text-emerald-600">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                                    fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
                                    stroke-linejoin="round" class="lucide lucide-phone">
                                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                                </svg>
                            </div>
                            <a href="tel:07599511507" class="text-gray-600 hover:text-emerald-600 transition-colors">
                                07599511507
                            </a>
                        </div>
                        <div class="flex items-center space-x-4">
                            <div class="p-3 bg-green-500 rounded-full text-white">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M12.04 2.87c-4.99 0-9.04 4.05-9.04 9.04 0 1.5.4 2.9.95 4.17l-1.35 4.97 5.15-1.35c1.23.6 2.58.95 4.04.95 5 0 9.04-4.04 9.04-9.04.03-5-4.01-9.04-9.03-9.04zm.01 16.96c-1.3 0-2.58-.35-3.6-1l-.26-.15-2.65.7.7-2.65-.15-.26c-.65-1-.95-2.2-1-3.48 0-4.14 3.36-7.5 7.5-7.5 2.05 0 3.96.8 5.39 2.2 1.44 1.44 2.2 3.35 2.2 5.39-.01 4.14-3.36 7.5-7.5 7.5zm4.82-5.38c-.26-.13-.9-.45-1.04-.5-.13-.07-.26-.07-.38.07-.13.13-.5.6-.62.72-.13.13-.26.15-.5.05s-1.04-.38-1.98-1.22c-.75-.65-1.25-1.45-1.4-1.7-.13-.26 0-.38.07-.5.06-.13.13-.26.2-.38.06-.13.04-.26-.03-.38s-.38-.9-.5-1.22c-.13-.32-.26-.26-.38-.26-.13-.03-.26-.03-.38-.03s-.32.02-.5.2-.6.7-.6 1.7c0 1.05.62 2.07.72 2.2.13.13 1.25 2 3.03 2.75 1.78.75 1.78.5 2.1 1.25.32.13.26.15.5.15.26 0 .9-.32 1.04-.6.13-.26.13-.5.1-.65z" />
                                </svg>
                            </div>
                            <a href="https://wa.me/447599511507" class="text-gray-600 hover:text-emerald-600 transition-colors" target="_blank">
                                07599511507
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Footer -->
    <footer class="bg-gray-800 text-white py-8">
        <div class="container-px text-center text-sm">
            <p>&copy; 2024 New Leaf Academy. All rights reserved.</p>
        </div>
    </footer>

</body>
</html>`;

    // A response is created using the HTML string.
    // The Content-Type header is set to 'text/html' so the browser knows how to render the content.
    return new Response(htmlContent, {
        headers: {
            'Content-Type': 'text/html'
        }
    });
}
