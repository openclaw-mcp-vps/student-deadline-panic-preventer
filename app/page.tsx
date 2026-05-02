export default function Home() {
  const faqs = [
    {
      q: "How does the panic-level alert system work?",
      a: "We analyze your assignment deadlines and daily task completion rate. If you fall behind, alerts escalate from yellow to red so you always know when to hustle.",
    },
    {
      q: "Can I use this for multiple classes at once?",
      a: "Yes. Add unlimited assignments across all your courses. The algorithm distributes micro-tasks across available days so nothing collides.",
    },
    {
      q: "What happens after I subscribe?",
      a: "You get instant access to the full dashboard — add assignments, view your daily task list, and receive email panic alerts when deadlines are at risk.",
    },
  ];

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-6">
          For College Students
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-5">
          Stop the Last-Minute<br />
          <span className="text-[#58a6ff]">Assignment Panic</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Deadline Panic Preventer breaks every assignment into bite-sized daily micro-tasks and fires escalating alerts before you hit crisis mode.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold text-base px-8 py-3 rounded-lg transition-colors"
        >
          Get Started — $5/mo
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">Cancel anytime. No cramming required.</p>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <div className="border border-[#30363d] rounded-2xl p-8 text-center bg-[#161b22]">
          <p className="text-sm text-[#58a6ff] font-semibold uppercase tracking-widest mb-2">Pro Plan</p>
          <p className="text-5xl font-extrabold text-white mb-1">$5</p>
          <p className="text-[#8b949e] text-sm mb-6">per month</p>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              "Unlimited assignments & courses",
              "AI micro-task breakdown",
              "Panic-level email alerts",
              "Daily progress dashboard",
              "Works on any device",
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors text-center"
          >
            Subscribe Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-10">Frequently Asked Questions</h2>
        <div className="space-y-6">
          {faqs.map(({ q, a }) => (
            <div key={q} className="border border-[#30363d] rounded-xl p-6 bg-[#161b22]">
              <p className="font-semibold text-white mb-2">{q}</p>
              <p className="text-[#8b949e] text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-xs text-[#484f58] pb-8">
        © {new Date().getFullYear()} Deadline Panic Preventer. All rights reserved.
      </footer>
    </main>
  );
}
