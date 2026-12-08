import React from "react";
import { certificates } from "./lib/data";

const Certificates = () => {
  return (
    <section id="certificates" className="w-full py-16 px-4 sm:px-6 lg:px-0">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl text-white mb-8 text-left font-bold">
          Certificates
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {certificates.map((cert, idx) => (
            <div
              key={idx}
              className="group bg-zinc-900 border border-white/20 rounded-xl p-6 flex flex-col justify-between hover:border-white/40 transition-all duration-200 min-h-[440px]"
            >
              <div className="flex flex-col h-full justify-between">
                <div>
                  {/* Image Placeholder on Top */}
                  <div className="w-full h-56 sm:h-60 bg-zinc-800/80 border border-zinc-700/60 rounded-lg flex flex-col items-center justify-center p-4 mb-5 text-center group-hover:border-zinc-500/80 transition-colors">
                    {cert.img ? (
                      <img
                        src={cert.img}
                        alt={cert.title}
                        className="w-full h-full object-cover rounded-md"
                      />
                    ) : (
                      <div className="flex flex-col items-center gap-3 text-neutral-400">
                        <svg
                          width="44"
                          height="44"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <rect x="3" y="4" width="18" height="16" rx="2" />
                          <path d="M7 8h10" />
                          <path d="M7 12h10" />
                          <path d="M7 16h6" />
                        </svg>
                        <span className="text-xs uppercase tracking-wider font-mono text-neutral-500 font-semibold">
                          Certificate Image Placeholder
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Title */}
                  <h3 className="text-lg sm:text-xl text-neutral-100 font-bold mb-3 leading-snug">
                    {cert.title}
                  </h3>
                </div>

                {/* Description on Bottom */}
                <p className="text-sm sm:text-base text-neutral-400 leading-relaxed mt-2 pt-2 border-t border-zinc-800">
                  {cert.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certificates;
