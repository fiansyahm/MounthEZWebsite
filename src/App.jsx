import React from 'react'

const partners = [
  {
    name: "Dr. Soetomo General Academic Hospital",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSi3k6uI4hlaTVxODGIp3zYk0pal0jGWPkGyw&s"
  },
  {
    name: "Universitas Airlangga Hospital",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQdboohSrywGKzUtdM2VBbO0_z4Bf-LfLX4kg&s"
  },
  {
    name: "Dental and Oral Hospital, Universitas Airlangga",
    logo: "https://direktori.vokasi.unair.ac.id/wp-content/uploads/2024/07/2.-Rumah-Sakit-Gigi-dan-Mulut-FKG-Universitas-Airlangga.jpg"
  }
];

export default function App() {
  return (
    <>
      {/* Hero Section */}
      <section className="py-16 px-6 text-center">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-6xl md:text-8xl font-bold mb-6">
            Mouth<span className="text-teal-400">EZ</span>
          </h1>
          <p className="text-xl md:text-2xl max-w-4xl mx-auto leading-relaxed mb-10">
            MouthEZ is an application that provides an easy and practical way to detect oral cancer early, 
            helping people in remote areas raise awareness and seek timely medical treatment.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a href="#" className="bg-teal-500 hover:bg-teal-400 text-black font-bold py-4 px-12 rounded-full text-xl transition">
              Download the App
            </a>
            <a href="#demo" className="border-2 border-white hover:bg-white hover:text-teal-900 font-bold py-4 px-12 rounded-full text-xl transition">
              View Demo
            </a>
          </div>
        </div>
      </section>

      {/* Why Important */}
      <section className="py-16 px-6 bg-white/10 backdrop-blur-lg">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-bold text-center mb-12">
            Why is this important?
          </h2>
          <div className="grid md:grid-cols-3 gap-10 text-center">
            <div className="bg-white/20 rounded-3xl p-10 backdrop-blur">
              <div className="text-8xl font-bold text-red-500">15</div>
              <p className="text-2xl mt-4">
                15th leading cause of cancer-related deaths globally
              </p>
              <p className="text-lg opacity-90 mt-2">
                188,438 deaths recorded in 2022<br />
                (West et al., 2023)
              </p>
            </div>
            <div className="bg-white/20 rounded-3xl p-10 backdrop-blur">
              <div className="text-8xl font-bold text-purple-400">27%</div>
              <p className="text-xl mt-4">
                Only 27% of doctors fully understand early detection methods
              </p>
            </div>
            <div className="bg-white/20 rounded-3xl p-10 backdrop-blur">
              <p className="text-xl leading-relaxed">
                Public awareness remains low<br />
                Oral cancer screening is not yet a national priority<br />
                Access is very limited in remote areas
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Advantages */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4 bg-green-500 text-black inline-block px-8 py-3 rounded-full">
            Advantages
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6 mt-12">
            {[
              { icon: "fas fa-brain", text: "CNN Algorithm" },
              { icon: "fas fa-tachometer-alt", text: "High Accuracy" },
              { icon: "fas fa-shield-alt", text: "Guaranteed Validity" },
              { icon: "fas fa-heartbeat", text: "Supporting SDGs" },
              { icon: "fas fa-hand-paper", text: "Minimally Invasive" },
            ].map((item, i) => (
              <div key={i} className="bg-white/20 p-6 rounded-2xl hover:scale-110 transition">
                <i className={`${item.icon} text-5xl text-green-400 mb-3`}></i>
                <p className="text-sm">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What is CNN */}
      <section className="py-16 px-6 bg-white/10 backdrop-blur-lg">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-6 bg-yellow-600 text-black inline-block px-6 py-2 rounded-full">
              What is CNN?
            </h2>
            <p className="text-lg leading-relaxed">
              Convolutional Neural Networks (CNN) are artificial intelligence systems that use layered neural networks to 
              identify, recognize, and classify objects in images. 
              <strong> Hyperband</strong> is an advanced hyperparameter tuning method that quickly eliminates poor configurations 
              to find the best-performing CNN setup.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-6">
              <div className="bg-teal-800/50 p-6 rounded-xl text-center">
                <h3 className="font-bold">INPUT</h3>
                <p className="text-sm mt-2">Mouth Photo</p>
              </div>
              <div className="bg-teal-800/50 p-6 rounded-xl text-center">
                <h3 className="font-bold">OUTPUT</h3>
                <p className="text-sm mt-2">Cancer / Non-Cancer</p>
              </div>
            </div>
          </div>
          <div className="flex justify-center">
            <div className="bg-black/40 p-8 rounded-3xl">
              <img
                src="https://akad.in/storage/images/B2tKqujHViOnqxz41nn3PgcNhznUjZChTKLJdhef.jpg"
                alt="App Demo"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Screening Procedure */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-12 bg-teal-500 text-black inline-block px-8 py-3 rounded-full">
            Application & Screening Procedure
          </h2>
          <div className="bg-teal-900/80 p-10 rounded-3xl">
            <div className="grid md:grid-cols-3 gap-8">
              {[
                "Download MouthEZ",
                "Register / Login",
                "Take a Photo of Your Mouth",
              ].map((step, i) => (
                <div key={i} className="text-center">
                  <div className="w-20 h-20 bg-teal-500 rounded-full flex items-center justify-center mx-auto text-4xl font-bold mb-4">
                    {i + 1}
                  </div>
                  <p className="text-xl font-semibold">{step}</p>
                </div>
              ))}
            </div>
            <p className="mt-10 text-2xl font-bold text-green-400">
              Get Instant Results + Medical Recommendations
            </p>
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="py-16 px-6 bg-white/10 backdrop-blur-lg">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4 bg-green-500 text-black inline-block px-8 py-3 rounded-full">
            Working Partnership
          </h2>
          <p className="text-xl mb-10">
            The development of this application is supported by
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-10 max-w-5xl mx-auto">
            {partners.map((partner) => (
              <div
                key={partner.name}
                className="flex flex-col items-center justify-center bg-white/20 rounded-2xl p-8 hover:bg-white/30 transition-all duration-300 hover:scale-105 shadow-xl"
              >
                <div className="w-32 h-32 mb-5 flex items-center justify-center">
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    className="max-w-full max-h-full object-contain"
                    loading="lazy"
                  />
                </div>
                <p className="text-center font-semibold text-sm md:text-base leading-tight">
                  {partner.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <footer className="py-16 px-6 text-center bg-black/50">
        <h2 className="text-5xl font-bold mb-6">
          Early Detection Saves Lives
        </h2>
        <p className="text-2xl mb-10">
          Download MouthEZ now and start screening today!
        </p>
        <a href="#" className="bg-teal-500 hover:bg-teal-400 text-black font-bold py-5 px-16 rounded-full text-2xl inline-flex items-center gap-4 transition">
          <i className="fab fa-google-play text-4xl"></i>
          Download Now
        </a>
        <p className="mt-12 text-sm opacity-75">
          © 2025 MouthEZ – Made with ❤️ for Indonesia
        </p>
      </footer>
    </>
  )
}
