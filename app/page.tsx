"use client"
import ContactForm from "@/components/contact-form"
import QuotesSection from "@/components/quotes-section"
import Header from "@/components/header"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Banner Section */}
      <section className="w-full bg-gradient-to-b from-teal-50 to-white dark:from-slate-900 dark:to-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6 text-balance">
                Cancer Awareness & Support
              </h1>
              <p className="text-lg text-slate-600 dark:text-slate-300 mb-4 leading-relaxed">
                Together, we fight. Together, we support. This is a safe space dedicated to raising awareness about
                cancer prevention, treatment options, and emotional support for patients and families.
              </p>
              <p className="text-base text-slate-500 dark:text-slate-400">
                Whether you're seeking information, sharing your story, or offering support, you're in the right place.
                Every voice matters.
              </p>
            </div>
            <div className="w-full h-64 md:h-80 rounded-lg overflow-hidden shadow-lg">
              <img
                src="/cancer-awareness-support-hope-ribbon.jpg"
                alt="Cancer Awareness Banner"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left Column - Information */}
          <div className="lg:col-span-2">
            <div className="space-y-8">
              {/* About Section */}
              <div className="bg-white dark:bg-slate-800 p-8 rounded-lg shadow-md border border-teal-100 dark:border-teal-900">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Why Cancer Awareness Matters</h2>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                  Early detection and awareness save lives. Understanding the signs, symptoms, and risk factors can make
                  a significant difference in outcomes. We believe in empowering individuals with knowledge and
                  connecting them with resources.
                </p>
                <ul className="space-y-3 text-slate-600 dark:text-slate-300">
                  <li className="flex items-start gap-3">
                    <span className="text-teal-600 dark:text-teal-400 font-bold mt-1">✓</span>
                    <span>Access reliable health information and research</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-teal-600 dark:text-teal-400 font-bold mt-1">✓</span>
                    <span>Connect with support communities and resources</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-teal-600 dark:text-teal-400 font-bold mt-1">✓</span>
                    <span>Share experiences and stories with others</span>
                  </li>
                </ul>
              </div>

              {/* Contact Form */}
              <div className="bg-white dark:bg-slate-800 p-8 rounded-lg shadow-md border border-teal-100 dark:border-teal-900">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Get In Touch</h2>
                <p className="text-slate-600 dark:text-slate-300 mb-6">
                  Have questions, want to share your story, or need support? We'd love to hear from you. Fill out the
                  form below and we'll get back to you soon.
                </p>
                <ContactForm />
              </div>
            </div>
          </div>

          {/* Right Column - Quotes */}
          <div className="lg:col-span-1">
            <QuotesSection />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
