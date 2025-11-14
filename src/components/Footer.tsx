"use client";
export default function Footer(){
  return (
    <footer id="contact" className="py-12 border-t border-slate-800 mt-12">
      <div className="container mx-auto px-6 lg:px-20">
        <div className="grid lg:grid-cols-2 gap-6">
          <div>
            <h5 className="font-semibold text-lg">Contact</h5>
            <p className="text-slate-400 mt-2">Email: <a href="mailto:contact@vyomgarud.example" className="text-brand">contact@vyomgarud.example</a></p>
            <p className="text-slate-400">Phone: +91 8881444693</p>
          </div>

          <form className="space-y-4" onSubmit={(e)=>{ e.preventDefault(); alert('Form submit disabled in demo — replace with real integration') }}>
            <input className="w-full p-3 rounded bg-slate-800 border border-slate-700" placeholder="Your name" />
            <input className="w-full p-3 rounded bg-slate-800 border border-slate-700" placeholder="Email" />
            <textarea className="w-full p-3 rounded bg-slate-800 border border-slate-700" placeholder="Message" rows={4}></textarea>
            <button className="px-6 py-3 rounded bg-brand font-semibold">Send</button>
          </form>
        </div>

        <p className="mt-8 text-sm text-slate-500">© {new Date().getFullYear()} VyomGarud — Built for mission-critical systems.</p>
      </div>
    </footer>
  );
}
