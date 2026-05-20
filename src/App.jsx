export default function SwadeshSoftwareLanding() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Navbar */}
      <header className="fixed top-0 left-0 w-full bg-white/80 backdrop-blur-md border-b border-gray-200 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-blue-600">
              Swadesh Software
            </h1>
          </div>

          <nav className="hidden md:flex gap-8 text-sm font-medium text-gray-700">
            <a href="#services" className="hover:text-blue-600 transition">
              Services
            </a>
            <a href="#products" className="hover:text-blue-600 transition">
              Products
            </a>
            <a href="#about" className="hover:text-blue-600 transition">
              About
            </a>
            <a href="#contact" className="hover:text-blue-600 transition">
              Contact
            </a>
          </nav>

          <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-xl text-sm font-semibold shadow-lg transition">
            Book Demo
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 text-white pt-40 pb-28">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.7),transparent_40%)]"></div>

        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center relative z-10">
          <div>
            <span className="inline-block px-4 py-2 rounded-full bg-blue-500/20 border border-blue-400/30 text-sm mb-6">
              🚀 Modern SaaS & Business Automation Company
            </span>

            <h1 className="text-5xl md:text-7xl font-black leading-tight mb-8">
              Building Powerful Software for Modern Businesses
            </h1>

            <p className="text-lg text-slate-300 leading-8 max-w-2xl mb-10">
              Swadesh Software develops high-performance web applications, SaaS
              platforms, automation systems, and business management software
              for startups, salons, gyms, clinics, and enterprises.
            </p>

            <div className="flex flex-wrap gap-4">
              <button className="bg-blue-600 hover:bg-blue-700 px-7 py-4 rounded-2xl font-semibold shadow-2xl transition">
                Start Your Project
              </button>

              <button className="border border-white/30 hover:bg-white/10 px-7 py-4 rounded-2xl font-semibold transition">
                View Services
              </button>
            </div>

            <div className="grid grid-cols-3 gap-6 mt-14 text-center">
              <div>
                <h3 className="text-3xl font-bold">10+</h3>
                <p className="text-slate-400 text-sm mt-2">
                  Business Solutions
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-bold">24/7</h3>
                <p className="text-slate-400 text-sm mt-2">Support</p>
              </div>

              <div>
                <h3 className="text-3xl font-bold">100%</h3>
                <p className="text-slate-400 text-sm mt-2">Customizable</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1600&auto=format&fit=crop"
              alt="Software Team"
              className="rounded-3xl shadow-2xl border border-white/10"
            />

            <div className="absolute -bottom-6 -left-6 bg-white text-black rounded-2xl p-5 shadow-2xl w-64">
              <p className="text-sm text-gray-500 mb-2">
                Live Business Dashboard
              </p>
              <h3 className="font-bold text-lg">Real-Time Analytics 📊</h3>
              <div className="h-2 bg-gray-200 rounded-full mt-4 overflow-hidden">
                <div className="h-full bg-blue-600 w-4/5"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-28 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-5xl font-black mb-6">Services We Provide</h2>

            <p className="text-lg text-gray-600 leading-8">
              Enterprise-grade software solutions engineered for scalability,
              automation, and growth.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Custom Web Development",
                icon: "💻",
                desc: "High-performance business websites and enterprise applications.",
              },
              {
                title: "SaaS Product Development",
                icon: "☁️",
                desc: "Scalable cloud-native SaaS platforms with secure architecture.",
              },
              {
                title: "Business Automation",
                icon: "⚡",
                desc: "Workflow automation systems to reduce manual operations.",
              },
              {
                title: "WhatsApp & SMS Integration",
                icon: "📲",
                desc: "Customer communication systems with API integrations.",
              },
              {
                title: "Cloud Deployment",
                icon: "🌍",
                desc: "AWS and cloud deployment with scalable infrastructure.",
              },
              {
                title: "CRM & Management Systems",
                icon: "📈",
                desc: "Gym, salon, clinic, and business management software.",
              },
            ].map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition duration-300 border border-gray-100"
              >
                <div className="text-5xl mb-6">{service.icon}</div>
                <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                <p className="text-gray-600 leading-7">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section id="products" className="py-28 bg-slate-950 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-black mb-6">
              Products We Are Building
            </h2>
            <p className="text-slate-400 text-lg max-w-3xl mx-auto leading-8">
              Future-ready business products focused on automation and digital
              transformation.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {[
              {
                title: "Salon Management System",
                image:
                  "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?q=80&w=1200&auto=format&fit=crop",
              },
              {
                title: "Gym Management Platform",
                image:
                  "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1200&auto=format&fit=crop",
              },
              {
                title: "Student Career Toolkit",
                image:
                  "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop",
              },
            ].map((product, index) => (
              <div
                key={index}
                className="bg-slate-900 rounded-3xl overflow-hidden border border-white/10 hover:scale-[1.02] transition"
              >
                <img
                  src={product.image}
                  alt={product.title}
                  className="h-72 w-full object-cover"
                />

                <div className="p-8">
                  <h3 className="text-2xl font-bold mb-4">{product.title}</h3>
                  <button className="bg-blue-600 hover:bg-blue-700 px-5 py-3 rounded-xl font-semibold transition">
                    Explore Product
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <img
              src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=1600&auto=format&fit=crop"
              alt="Office"
              className="rounded-3xl shadow-2xl"
            />
          </div>

          <div>
            <span className="text-blue-600 font-bold uppercase tracking-widest">
              About Swadesh Software
            </span>

            <h2 className="text-5xl font-black mt-4 mb-8 leading-tight">
              Transforming Businesses Through Technology
            </h2>

            <p className="text-gray-600 leading-8 text-lg mb-6">
              We focus on building modern digital solutions that help businesses
              automate operations, increase productivity, and scale efficiently.
            </p>

            <p className="text-gray-600 leading-8 text-lg mb-10">
              Our mission is to provide powerful yet affordable software
              solutions for startups, local businesses, and enterprises across
              India.
            </p>

            <div className="grid grid-cols-2 gap-6">
              <div className="bg-gray-100 rounded-2xl p-6">
                <h3 className="text-3xl font-bold text-blue-600 mb-2">Fast</h3>
                <p className="text-gray-600">
                  Rapid development & deployment process.
                </p>
              </div>

              <div className="bg-gray-100 rounded-2xl p-6">
                <h3 className="text-3xl font-bold text-blue-600 mb-2">
                  Secure
                </h3>
                <p className="text-gray-600">
                  Enterprise-grade architecture & security.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-r from-blue-600 to-indigo-700 text-white text-center px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-5xl font-black leading-tight mb-8">
            Ready to Build Your Next Software Product?
          </h2>

          <p className="text-xl text-blue-100 leading-8 mb-10">
            Let's create scalable and modern software solutions together.
          </p>

          <button className="bg-white text-blue-700 hover:bg-gray-100 px-8 py-4 rounded-2xl text-lg font-bold shadow-2xl transition">
            Contact Swadesh Software
          </button>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 bg-slate-950 text-white">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-5xl font-black mb-8">Let's Talk 🚀</h2>

            <p className="text-slate-400 text-lg leading-8 mb-10">
              Have a project idea, startup plan, or business automation
              requirement? Contact us today.
            </p>

            <div className="space-y-6 text-lg">
              <div>
                <p className="text-slate-500">Email</p>
                <h3 className="font-semibold">contact@swadeshsoftware.com</h3>
              </div>

              <div>
                <p className="text-slate-500">Website</p>
                <h3 className="font-semibold">www.swadeshsoftware.com</h3>
              </div>

              <div>
                <p className="text-slate-500">Location</p>
                <h3 className="font-semibold">India</h3>
              </div>
            </div>
          </div>

          <div className="bg-white text-black rounded-3xl p-10 shadow-2xl">
            <h3 className="text-3xl font-bold mb-8">Send Inquiry</h3>

            <div className="space-y-5">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full border border-gray-300 rounded-xl px-5 py-4 outline-none focus:border-blue-600"
              />

              <input
                type="email"
                placeholder="Your Email"
                className="w-full border border-gray-300 rounded-xl px-5 py-4 outline-none focus:border-blue-600"
              />

              <textarea
                rows="5"
                placeholder="Tell us about your project"
                className="w-full border border-gray-300 rounded-xl px-5 py-4 outline-none focus:border-blue-600"
              ></textarea>

              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-bold text-lg transition">
                Submit Inquiry
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-slate-400 text-center py-8 border-t border-white/10">
        <p>
          © 2026 Swadesh Software. Building Digital Solutions for Modern
          Businesses.
        </p>
      </footer>
    </div>
  );
}
