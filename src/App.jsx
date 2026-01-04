import React, { useState, useEffect } from "react";
import logoImage from "./assets/Logo.png";
import mockupImage from "./assets/Mockup.png";
import cnnImage from "./assets/Image.png";

export default function App() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
    return () => {
      document.documentElement.style.scrollBehavior = "auto";
    };
  }, []);

  return (
    <div className="bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-xl border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center">
            <img src={logoImage} alt="MouthEZ Logo" className="h-10 w-auto" />
          </div>
          <div className="hidden md:flex items-center gap-10">
            <a
              href="#about"
              className="text-gray-600 hover:text-gray-900 font-medium"
            >
              About
            </a>
            <a
              href="#technology"
              className="text-gray-600 hover:text-gray-900 font-medium"
            >
              Technology
            </a>
            <a
              href="#partners"
              className="text-gray-600 hover:text-gray-900 font-medium"
            >
              Partners
            </a>
            <a
              href="https://drive.google.com/drive/folders/1yLUdjnoBJ2lE3w_6_kLQdHTlNOAFI2TO"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2.5 bg-teal-600 text-white rounded-lg font-medium hover:bg-teal-700 transition"
            >
              Get Started
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-teal-50 via-cyan-50 to-blue-50"></div>
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-10 w-72 h-72 bg-teal-300 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
          <div
            className="absolute top-40 right-10 w-72 h-72 bg-cyan-300 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"
            style={{ animationDelay: "2s" }}
          ></div>
          <div
            className="absolute bottom-20 left-1/2 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"
            style={{ animationDelay: "4s" }}
          ></div>
        </div>
        <div className="max-w-6xl mx-auto relative">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Detect Oral Cancer Early, Right from Your Phone
              </h1>

              <p className="text-xl text-gray-600 leading-relaxed">
                MouthEZ makes oral cancer screening accessible to everyone.
                Simple, fast, and accurate detection using advanced AI
                technology.
              </p>

              <div className="flex flex-wrap gap-4">
                <a
                  href="https://drive.google.com/drive/folders/1yLUdjnoBJ2lE3w_6_kLQdHTlNOAFI2TO"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-4 bg-teal-600 text-white rounded-xl font-semibold hover:bg-teal-700 transition shadow-lg shadow-teal-600/20"
                >
                  Try Free Demo
                </a>
                <a
                  href="https://youtu.be/EPGgTsUDbGY?si=71WQjbQBW-evJKog"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-4 border-2 border-gray-200 text-gray-700 rounded-xl font-semibold hover:border-gray-300 transition"
                >
                  Watch Video →
                </a>
              </div>

              <div className="flex items-center gap-8 pt-4">
                <div>
                  <div className="text-3xl font-bold text-gray-900">3,000+</div>
                  <div className="text-sm text-gray-600">Scans completed</div>
                </div>
                <div className="w-px h-12 bg-gray-200"></div>
                <div>
                  <div className="text-3xl font-bold text-gray-900">80%</div>
                  <div className="text-sm text-gray-600">Accuracy rate</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-teal-400 to-purple-400 rounded-3xl blur-2xl opacity-20"></div>
              <div className="relative">
                <img
                  src={mockupImage}
                  alt="MouthEZ App Interface"
                  className="w-full drop-shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Statement */}
      <section
        id="about"
        className="min-h-screen py-24 px-6 relative overflow-hidden flex items-center scroll-mt-20"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-teal-50/30 to-purple-50/30"></div>
        <div className="absolute inset-0 opacity-20">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-gradient-to-br from-teal-400 to-cyan-400 rounded-full filter blur-3xl"></div>
          <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full filter blur-3xl"></div>
        </div>
        <div className="max-w-6xl mx-auto relative">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Why Early Screening Matters?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Oral Cancer: The Silent Threat You Shouldn't Ignore
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <div className="w-14 h-14 bg-red-100 rounded-xl flex items-center justify-center mb-6">
                <svg
                  className="w-7 h-7 text-red-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                  />
                </svg>
              </div>
              <div className="text-4xl font-bold text-gray-900 mb-2">188K+</div>
              <div className="text-gray-600 font-medium mb-2">
                Deaths in 2022
              </div>
              <div className="text-sm text-gray-500">
                15th leading cause of cancer deaths globally
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <div className="w-14 h-14 bg-purple-100 rounded-xl flex items-center justify-center mb-6">
                <svg
                  className="w-7 h-7 text-purple-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <div className="text-4xl font-bold text-gray-900 mb-2">27%</div>
              <div className="text-gray-600 font-medium mb-2">
                Doctor awareness
              </div>
              <div className="text-sm text-gray-500">
                Only 27% fully understand early detection methods
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <div className="w-14 h-14 bg-amber-100 rounded-xl flex items-center justify-center mb-6">
                <svg
                  className="w-7 h-7 text-amber-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              </div>
              <div className="text-4xl font-bold text-gray-900 mb-2">
                Limited
              </div>
              <div className="text-gray-600 font-medium mb-2">
                Access in rural areas
              </div>
              <div className="text-sm text-gray-500">
                Screening not available in remote communities
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technology */}
      <section
        id="technology"
        className="min-h-screen py-24 px-6 bg-gradient-to-br from-slate-900 via-gray-900 to-slate-800 text-white relative overflow-hidden flex items-center scroll-mt-20"
      >
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-teal-500 rounded-full filter blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-500 rounded-full filter blur-3xl"></div>
        </div>
        <div className="max-w-6xl mx-auto relative">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="mb-8">
                <h2 className="text-4xl lg:text-5xl font-bold mb-6">
                  Powered by advanced neural networks
                </h2>
                <p className="text-xl text-gray-300">
                  We use state-of-the-art Convolutional Neural Networks that can
                  learn and recognize visual patterns that may indicate
                  potential signs of oral cancer
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex gap-4 items-start">
                  <div className="w-12 h-12 bg-teal-500/10 rounded-xl flex items-center justify-center flex-shrink-0 border border-teal-500/20">
                    <svg
                      className="w-6 h-6 text-teal-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                      />
                    </svg>
                  </div>
                  <div>
                    <div className="font-semibold text-lg mb-1">
                      Deep Learning Architecture
                    </div>
                    <div className="text-gray-400">
                      Multi-layered neural network trained on diverse clinical
                      datasets
                    </div>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="w-12 h-12 bg-teal-500/10 rounded-xl flex items-center justify-center flex-shrink-0 border border-teal-500/20">
                    <svg
                      className="w-6 h-6 text-teal-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 10V3L4 14h7v7l9-11h-7z"
                      />
                    </svg>
                  </div>
                  <div>
                    <div className="font-semibold text-lg mb-1">
                      Optimized Performance
                    </div>
                    <div className="text-gray-400">
                      Hyperband tuning ensures maximum accuracy and speed
                    </div>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="w-12 h-12 bg-teal-500/10 rounded-xl flex items-center justify-center flex-shrink-0 border border-teal-500/20">
                    <svg
                      className="w-6 h-6 text-teal-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                      />
                    </svg>
                  </div>
                  <div>
                    <div className="font-semibold text-lg mb-1">
                      Clinically Validated
                    </div>
                    <div className="text-gray-400">
                      Reviewed and approved by dental health professionals
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <img src={cnnImage} alt="CNN Technology Visualization" />
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Built for everyone
            </h2>
            <p className="text-xl text-gray-600">
              Healthcare screening shouldn't be complicated or expensive
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-2xl p-8 border border-teal-100">
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-6 shadow-sm">
                <svg
                  className="w-6 h-6 text-teal-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Medical-grade accuracy
              </h3>
              <p className="text-gray-600">
                AI detection comparable to clinical screenings performed by
                specialists
              </p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8 border border-purple-100">
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-6 shadow-sm">
                <svg
                  className="w-6 h-6 text-purple-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Results in seconds
              </h3>
              <p className="text-gray-600">
                Instant AI analysis means you don't have to wait days for
                screening results
              </p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 border border-blue-100">
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-6 shadow-sm">
                <svg
                  className="w-6 h-6 text-blue-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Privacy protected
              </h3>
              <p className="text-gray-600">
                Your health data is encrypted and never shared without your
                consent
              </p>
            </div>

            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-8 border border-amber-100">
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-6 shadow-sm">
                <svg
                  className="w-6 h-6 text-amber-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Affordable screening
              </h3>
              <p className="text-gray-600">
                Costs a fraction of traditional screenings, making prevention
                accessible to all
              </p>
            </div>

            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-8 border border-emerald-100">
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-6 shadow-sm">
                <svg
                  className="w-6 h-6 text-emerald-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Available everywhere
              </h3>
              <p className="text-gray-600">
                Reach underserved communities and remote areas without clinical
                infrastructure
              </p>
            </div>

            <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-2xl p-8 border border-rose-100">
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-6 shadow-sm">
                <svg
                  className="w-6 h-6 text-rose-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Simple & painless
              </h3>
              <p className="text-gray-600">
                No invasive procedures - just take a photo and let AI do the
                rest
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Partners */}
      <section
        id="partners"
        className="min-h-screen py-24 px-6 relative overflow-hidden flex items-center scroll-mt-20"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-teal-50/50 to-cyan-50/50"></div>
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-1/3 left-1/4 w-72 h-72 bg-teal-300/50 rounded-full filter blur-3xl"></div>
          <div className="absolute bottom-1/3 right-1/4 w-72 h-72 bg-cyan-300/50 rounded-full filter blur-3xl"></div>
        </div>
        <div className="max-w-6xl mx-auto text-center relative">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Trusted by leading institutions
          </h2>
          <p className="text-xl text-gray-600 mb-16">
            Developed in partnership with top medical facilities in Indonesia
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Dr. Soetomo General Academic Hospital",
                logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSi3k6uI4hlaTVxODGIp3zYk0pal0jGWPkGyw&s",
              },
              {
                name: "Universitas Airlangga Hospital",
                logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQdboohSrywGKzUtdM2VBbO0_z4Bf-LfLX4kg&s",
              },
              {
                name: "Dental and Oral Hospital, Universitas Airlangga",
                logo: "https://direktori.vokasi.unair.ac.id/wp-content/uploads/2024/07/2.-Rumah-Sakit-Gigi-dan-Mulut-FKG-Universitas-Airlangga.jpg",
              },
            ].map((partner, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-md transition"
              >
                <div className="h-32 flex items-center justify-center mb-6">
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
                <p className="text-sm font-medium text-gray-700">
                  {partner.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-teal-600 via-cyan-600 to-blue-600"></div>
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-white rounded-full filter blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-300 rounded-full filter blur-3xl"></div>
        </div>
        <div className="max-w-4xl mx-auto text-center relative">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Early detection saves lives
          </h2>
          <p className="text-xl text-teal-50 mb-10">
            Join thousands of people taking control of their oral health today
          </p>
          <a
            href="https://drive.google.com/drive/folders/1yLUdjnoBJ2lE3w_6_kLQdHTlNOAFI2TO"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-10 py-5 bg-white text-teal-600 rounded-xl font-semibold text-lg hover:bg-teal-50 transition shadow-xl"
          >
            Start Your Free Screening
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 py-12 px-6 bg-gradient-to-br from-white to-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex gap-8 text-sm text-gray-600">
              <a href="#" className="hover:text-gray-900">
                Privacy
              </a>
              <a href="#" className="hover:text-gray-900">
                Terms
              </a>
              <a href="#" className="hover:text-gray-900">
                Contact
              </a>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-100 text-center text-sm text-gray-500">
            © 2025 MouthEZ. Advancing healthcare accessibility in Indonesia.
          </div>
        </div>
      </footer>
    </div>
  );
}
