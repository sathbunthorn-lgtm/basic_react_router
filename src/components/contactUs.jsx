import React from 'react'

const ContactContent = () => {
  return (
    <section className="min-h-screen bg-zinc-950 flex items-center justify-center px-6">
      <div className="max-w-xl w-full">

        <span className="text-xs font-semibold tracking-widest text-emerald-400 uppercase mb-6 block">
          Contact Us
        </span>

        <h1 className="text-5xl font-bold text-white leading-tight mb-4">
          Let's work <br />
          <span className="text-emerald-400">together.</span>
        </h1>

        <div className="w-12 h-px bg-emerald-400 mb-6" />

        <p className="text-zinc-400 text-base leading-relaxed mb-8">
          Have a project in mind? We'd love to hear from you.
          Send us a message and we'll get back to you shortly.
        </p>

        <div className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Your Name"
            className="bg-zinc-900 border border-zinc-800 text-white placeholder-zinc-500 rounded-xl px-4 py-3 outline-none focus:border-emerald-400"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="bg-zinc-900 border border-zinc-800 text-white placeholder-zinc-500 rounded-xl px-4 py-3 outline-none focus:border-emerald-400"
          />
          <textarea
            rows="4"
            placeholder="Your Message"
            className="bg-zinc-900 border border-zinc-800 text-white placeholder-zinc-500 rounded-xl px-4 py-3 outline-none focus:border-emerald-400 resize-none"
          />
          <button className="px-6 py-3 bg-emerald-400 text-zinc-950 text-sm font-semibold rounded-full hover:bg-emerald-300 transition-colors duration-200">
            Send Message →
          </button>
        </div>

      </div>
    </section>
  );
};

export default ContactContent;