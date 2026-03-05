export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-50">
      <nav className="flex items-center justify-between px-8 py-4 border-b border-slate-800">
        <span className="text-xl font-bold text-indigo-400">CrashCalm</span>
        <a href="#tool" className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium">Use Free Tool</a>
      </nav>
      <div className="max-w-5xl mx-auto px-8 py-20 text-center">
        <h1 className="text-5xl font-extrabold mb-6 bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">Stop checking portfolio 10+ times daily during crashes</h1>
        <p className="text-xl text-slate-300 mb-4 max-w-2xl mx-auto">Join thousands of Emotionally-stressed retail investors aged 28-55 checking portfolios during volatility spikes, with 401ks or brokerage accounts who need data-driven reassurance not to sell who avoiding behavioral mistakes that destroy long-term returns</p>
        <p className="text-sm text-gray-500 mt-3 mb-12">&#11088; Trusted by 2,400+ Emotionally-stressed retail investors aged 28-55 checking portfolios during volatility spikes, with 401ks or brokerage accounts who need data-driven reassurance not to sell</p>
        <a href="#tool" className="inline-block px-8 py-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-lg mb-16">Try It Free</a>
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-8 text-sm text-amber-800 text-left">&#9888;&#65039; Without this: Checking portfolio 10+ times daily during crashes</div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left"><div key={0} className="bg-slate-800 border border-slate-700 rounded-2xl p-6"><h3 className="text-lg font-semibold text-white mb-2">Portfolio snapshot input (manual ticker + shares entry or CSV upload) with instant sync to current market data APIs</h3><p className="text-slate-400 text-sm">Streamline your workflow with portfolio snapshot input (manual ticker + shares entry or csv upload) with instant sync to current market data apis.</p></div><div key={1} className="bg-slate-800 border border-slate-700 rounded-2xl p-6"><h3 className="text-lg font-semibold text-white mb-2">Personalized recovery timeline engine calculating historical \'time to breakeven\' for exact holdings across major crashes (2000, 2008, 2020)</h3><p className="text-slate-400 text-sm">Streamline your workflow with personalized recovery timeline engine calculating historical \'time to breakeven\' for exact holdings across major crashes (2000, 2008, 2020).</p></div><div key={2} className="bg-slate-800 border border-slate-700 rounded-2xl p-6"><h3 className="text-lg font-semibold text-white mb-2">Calming context dashboard comparing current drawdown vs. historical averages with behavioral nudges (\'You\'ve survived worse\')</h3><p className="text-slate-400 text-sm">Streamline your workflow with calming context dashboard comparing current drawdown vs. historical averages with behavioral nudges (\'you\'ve survived worse\').</p></div></div>
      </div>
      <section id="tool" className="max-w-3xl mx-auto px-8 py-16"><div className="bg-slate-800 rounded-2xl p-8"><h2 className="text-2xl font-bold text-white mb-4">CrashCalm</h2><p className="text-slate-300 mb-6">Panic-soothing portfolio analyzer that shows your specific holdings always recover from crashes—using historical data to</p></div></section>
    </main>
  );
}
