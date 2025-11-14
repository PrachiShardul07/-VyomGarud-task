import React from "react";

type Props = {
  title: string;
  desc: string;
  bullets?: string[];
};

export default function ProductCard({ title, desc, bullets = [] }: Props){
  return (
    <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
      <h3 className="font-semibold text-lg">{title}</h3>
      <p className="mt-2 text-slate-300">{desc}</p>
      <ul className="mt-4 space-y-2 text-slate-400">
        {bullets.map((b,i)=> <li key={i} className="text-sm">• {b}</li>)}
      </ul>
    </div>
  );
}
