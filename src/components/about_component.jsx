import React from 'react'

const AboutContent = () => {
  return (
    <section className="min-h-screen bg-zinc-950 flex items-center justify-center px-6">
      <div className="max-w-xl w-full">

        <span className="text-xs font-semibold tracking-widest text-emerald-400 uppercase mb-6 block">
          About Us
        </span>

        <h1 className="text-5xl font-bold text-white leading-tight mb-4">
          We build things <br />
          <span className="text-emerald-400">that matter.</span>
        </h1>

        <div className="w-12 h-px bg-emerald-400 mb-6" />

        <p className="text-zinc-400 text-base leading-relaxed">
          We're a small team of designers and developers passionate about
          crafting clean, fast, and purposeful digital experiences.
        </p>

      </div>
    </section>
  );
};

export default AboutContent;

