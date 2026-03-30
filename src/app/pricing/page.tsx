import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import { PRICING_PLANS } from '@/lib/constants';

export default function PricingPage() {
  return (
    <div className="flex flex-col bg-background-light min-h-screen">
      <Navbar />
      <main className="py-20 px-4 md:px-10 flex flex-col items-center">
        <div className="text-center mb-20 space-y-4">
          <h1 className="text-5xl font-black text-text-main">Simple, Transparent Pricing</h1>
          <p className="text-gray-500 text-xl">Choose the perfect plan for your special day.</p>
        </div>

        <div className="max-w-[1200px] w-full grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {PRICING_PLANS.map(p => (
            <div key={p.name} className={`flex flex-col p-10 rounded-[2.5rem] bg-white border border-gray-200 transition-all ${p.highlight ? 'ring-4 ring-primary shadow-2xl relative scale-105 z-10' : 'hover:shadow-xl hover:scale-[1.02]'}`}>
              {p.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-text-main text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-widest shadow-md">
                  Most Popular
                </div>
              )}
              <h3 className="text-2xl font-black mb-2">{p.name}</h3>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-5xl font-black tracking-tight">${p.price}</span>
                <span className="text-gray-400 font-bold text-lg">{p.period}</span>
              </div>
              <p className="text-gray-500 font-medium mb-10 leading-relaxed">{p.desc}</p>
              
              <Link 
                href="/auth"
                className={`w-full py-4 rounded-2xl font-black text-lg shadow-lg transition-all mb-10 text-center ${p.highlight ? 'bg-primary text-text-main hover:brightness-105' : 'bg-gray-50 text-gray-500 hover:bg-gray-100'}`}
              >
                {p.btn}
              </Link>

              <ul className="space-y-4">
                {p.features.map(f => (
                  <li key={f} className="flex items-center gap-3 text-sm font-bold text-gray-700">
                    <span className="material-symbols-outlined text-green-500">check_circle</span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <section className="mt-40 w-full max-w-4xl space-y-12">
           <div className="text-center space-y-4">
             <h2 className="text-4xl font-black">Frequently Asked Questions</h2>
             <p className="text-gray-500">Everything you need to know about our pricing and plans.</p>
           </div>
           <div className="grid grid-cols-1 gap-4">
              {[
                { q: 'Can I upgrade my plan later?', a: 'Yes, absolutely! You can start with any plan and upgrade at any time. We prorate the difference automatically.' },
                { q: 'What happens after my event is over?', a: 'Your invitation remains online for 3 months after the event date. You can always download your data before it archives.' },
                { q: 'Do I need technical skills?', a: 'None at all. Our drag-and-drop editor is built for everyone. If you can use a smartphone, you can build a stunning invite.' }
              ].map((faq, i) => (
                <div key={i} className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-4 group cursor-pointer hover:shadow-md transition-all">
                  <div className="flex justify-between items-center">
                    <h4 className="text-lg font-bold">{faq.q}</h4>
                    <span className="material-symbols-outlined text-gray-400 group-hover:text-primary transition-colors">expand_more</span>
                  </div>
                  <p className="text-gray-500 leading-relaxed">{faq.a}</p>
                </div>
              ))}
           </div>
        </section>
      </main>
    </div>
  );
}
