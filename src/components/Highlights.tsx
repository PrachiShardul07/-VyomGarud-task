export default function Highlights(){
  const items = [
    {title: "Military-grade Reliability", desc: "Redundant systems, hardened components."},
    {title: "Autonomous Missions", desc: "Waypoint planning, adaptive re-routing."},
    {title: "Secure Integration", desc: "Encrypted comms & secure APIs."}
  ];
  return (
    <section id="highlights" className="py-12">
      <div className="container mx-auto px-6 lg:px-20">
        <div className="grid sm:grid-cols-3 gap-6">
          {items.map((it, idx)=>(
            <div key={idx} className="bg-slate-900 p-6 rounded-xl border border-slate-700">
              <h4 className="font-semibold">{it.title}</h4>
              <p className="mt-2 text-slate-300 text-sm">{it.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
