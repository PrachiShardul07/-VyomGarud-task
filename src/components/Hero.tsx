"use client";

import React from "react";
import { motion } from "framer-motion";


export default function Hero(){
  return (
    <section className="min-h-screen flex items-center" aria-label="VyomGarud hero">
      <div className="container mx-auto px-6 lg:px-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl sm:text-5xl font-display font-extrabold leading-tight">
              VyomGarud
            </h1>
            <p className="mt-4 text-lg text-slate-300 max-w-xl">
              Precision UAV systems for mission-critical operations. Military-grade autonomy, reliability, and secure integration.
            </p>
            <div className="mt-8 flex gap-4">
              <a className="inline-block px-6 py-3 rounded-md bg-brand hover:brightness-105 font-semibold" href="#contact">Get in touch</a>
              <a className="inline-block px-6 py-3 rounded-md border border-slate-600 text-slate-300" href="#capabilities">Our Capabilities</a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="relative"
          >
            <div className="rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-tr from-slate-800 to-slate-900 p-6">
              {/* placeholder for the bold visual; replace with real hero image */}
              <div className="h-64 sm:h-80 lg:h-96 bg-gradient-to-br from-slate-700 to-slate-900 rounded-xl flex items-center justify-center">
                <div className="text-slate-400 text-sm text-center">Hero visual / drone render placeholder</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
