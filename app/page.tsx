export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Visual Regression Testing
        </span>
        <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
          Catch UI Bugs Before{" "}
          <span className="text-[#58a6ff]">Your Users Do</span>
        </h1>
        <p className="text-lg md:text-xl text-[#8b949e] max-w-2xl mx-auto mb-10">
          Submit screenshots from any browser automation tool. VisualDiff compares them against your baselines and alerts you the moment something changes.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-base"
          >
            Start for $29/mo
          </a>
          <a
            href="#faq"
            className="border border-[#30363d] hover:border-[#58a6ff] text-[#c9d1d9] px-8 py-3 rounded-lg transition-colors text-base"
          >
            Learn More
          </a>
        </div>
        <div className="mt-16 bg-[#161b22] border border-[#30363d] rounded-xl p-6 text-left font-mono text-sm">
          <p className="text-[#8b949e] mb-2"># Send a screenshot from your automation script</p>
          <p><span className="text-[#58a6ff]">curl</span> <span className="text-[#a5d6ff]">-X POST</span> https://api.visualdiff.io/v1/screenshot \</p>
          <p className="pl-4"><span className="text-[#a5d6ff]">-H</span> <span className="text-[#79c0ff]">"Authorization: Bearer YOUR_API_KEY"</span> \</p>
          <p className="pl-4"><span className="text-[#a5d6ff]">-F</span> <span className="text-[#79c0ff]">"suite=checkout-flow"</span> \</p>
          <p className="pl-4"><span className="text-[#a5d6ff]">-F</span> <span className="text-[#79c0ff]">"image=@screenshot.png"</span></p>
          <p className="mt-3 text-[#3fb950]">✓ No regression detected (diff: 0.02%)</p>
        </div>
      </section>

      {/* Features strip */}
      <section className="border-y border-[#21262d] bg-[#161b22] py-10">
        <div className="max-w-4xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
          <div>
            <p className="text-2xl font-bold text-white mb-1">Pixel-perfect</p>
            <p className="text-[#8b949e] text-sm">Perceptual diff algorithms ignore anti-aliasing noise</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-white mb-1">Any tool</p>
            <p className="text-[#8b949e] text-sm">Playwright, Puppeteer, Selenium, Cypress — REST API</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-white mb-1">Instant alerts</p>
            <p className="text-[#8b949e] text-sm">Slack, email, or webhook when regressions are found</p>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-4xl mx-auto px-6 py-20 text-center">
        <h2 className="text-3xl font-bold text-white mb-4">Simple Pricing</h2>
        <p className="text-[#8b949e] mb-12">One plan. Everything included. No surprises.</p>
        <div className="max-w-sm mx-auto bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8">
          <p className="text-[#58a6ff] font-semibold uppercase tracking-widest text-xs mb-4">Pro</p>
          <p className="text-5xl font-bold text-white mb-1">$29<span className="text-xl font-normal text-[#8b949e]">/mo</span></p>
          <p className="text-[#8b949e] text-sm mb-8">Billed monthly. Cancel anytime.</p>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              "Unlimited test suites",
              "50,000 screenshots/mo",
              "Pixel-diff & perceptual diff",
              "Slack, email & webhook alerts",
              "Dashboard + API access",
              "30-day screenshot history"
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#3fb950] font-bold">✓</span>
                <span className="text-[#c9d1d9]">{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-3xl font-bold text-white text-center mb-10">FAQ</h2>
        <div className="space-y-6">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">Which automation tools are supported?</h3>
            <p className="text-[#8b949e] text-sm">Any tool that can make an HTTP request. Playwright, Puppeteer, Selenium, Cypress, and custom scripts all work out of the box via our REST API.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">How does the diff algorithm work?</h3>
            <p className="text-[#8b949e] text-sm">We use a perceptual diff that mimics human vision, ignoring sub-pixel rendering differences while catching real layout shifts, color changes, and missing elements.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">Can I update my baseline images?</h3>
            <p className="text-[#8b949e] text-sm">Yes. From the dashboard you can approve any screenshot as the new baseline with one click, or do it programmatically via the API.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#21262d] py-8 text-center text-[#8b949e] text-sm">
        <p>© {new Date().getFullYear()} VisualDiff. All rights reserved.</p>
      </footer>
    </main>
  )
}
