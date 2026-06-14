'use client';

import { useState } from 'react';

export default function FitnessWebsite() {
  const [count, setCount] = useState(0);
  const [bmi, setBmi] = useState<number | null>(null);
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [trialClicked, setTrialClicked] = useState(false);

  const calculateBMI = () => {
    if (weight && height) {
      const h = parseFloat(height) / 100;
      const result = parseFloat((parseFloat(weight) / (h * h)).toFixed(1));
      setBmi(result);
    }
  };

  const handleFreeTrial = () => {
    setTrialClicked(true);
    setCount(count + 1);
    setTimeout(() => setTrialClicked(false), 3000);
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <main className="bg-black text-white min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-black/95 backdrop-blur-md z-50 border-b border-gray-800">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-5">
          <h1 
            className="text-4xl font-bold tracking-tighter text-red-500 cursor-pointer" 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            FORGE
          </h1>
          
          <div className="hidden md:flex gap-10 text-lg">
            <button onClick={() => scrollToSection('programs')} className="hover:text-red-500 transition">Programs</button>
            <button onClick={() => scrollToSection('tips')} className="hover:text-red-500 transition">Workout Tips</button>
            <button onClick={() => scrollToSection('bmi')} className="hover:text-red-500 transition">BMI Calculator</button>
            <button onClick={() => scrollToSection('pricing')} className="hover:text-red-500 transition">Pricing</button>
            <button onClick={() => scrollToSection('contact')} className="hover:text-red-500 transition">Join Us</button>
          </div>

          <button className="bg-red-600 hover:bg-red-700 px-8 py-3 rounded-full font-semibold transition">
            Join Now
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-red-950 to-black pt-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#ff000020_0%,transparent_70%)]"></div>
        
        <div className="max-w-5xl mx-auto text-center px-6 z-10">
          <h1 className="text-6xl md:text-8xl font-bold mb-6 leading-tight">
            FORGE YOUR<br />
            <span className="text-red-500">STRONGEST SELF</span>
          </h1>
          <p className="text-2xl text-gray-300 mb-10 max-w-2xl mx-auto">
            Transform your body. Build unbreakable discipline.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button 
              onClick={() => setCount(count + 1)}
              className="bg-red-600 hover:bg-red-700 text-xl px-12 py-5 rounded-full font-bold transition hover:scale-110 active:scale-95 shadow-lg hover:shadow-red-500/50"
            >
              START YOUR JOURNEY
            </button>
            <a 
              href="https://www.youtube.com/watch?v=IT94xC35u6k" 
              target="_blank" 
              rel="noopener noreferrer"
              className="border-2 border-white hover:bg-white hover:text-black text-xl px-12 py-5 rounded-full font-bold transition hover:scale-110 inline-block"
            >
              WATCH TRAILER
            </a>
          </div>
          <p className="mt-8 text-gray-400 text-xl">+{count} warriors joined today 🔥</p>
        </div>
      </section>

      {/* Workout Tips */}
      <section id="tips" className="py-24 bg-zinc-950">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-16">Pro Workout Tips</h2>
          <div className="grid md:grid-cols-2 gap-10">
            {[
              { title: "Progressive Overload", desc: "Gradually increase weight or reps every week." },
              { title: "Compound Movements", desc: "Focus on Squats, Deadlifts, Bench Press & Pull-ups." },
              { title: "Rest & Recovery", desc: "Sleep 7-9 hours. Muscles grow during recovery." },
              { title: "Form First", desc: "Perfect technique is more important than heavy weight." }
            ].map((tip, i) => (
              <div key={i} className="bg-zinc-900 p-8 rounded-3xl hover:border-red-600 border border-gray-800 transition">
                <h3 className="text-2xl font-bold mb-4 text-red-500">{tip.title}</h3>
                <p className="text-gray-400">{tip.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BMI Calculator */}
      <section id="bmi" className="py-24 bg-black">
        <div className="max-w-2xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-12">BMI Calculator</h2>
          <div className="bg-zinc-900 p-10 rounded-3xl">
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-sm mb-2">Weight (kg)</label>
                <input 
                  type="number" 
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  className="w-full bg-black border border-gray-700 rounded-xl p-4 text-white"
                  placeholder="70"
                />
              </div>
              <div>
                <label className="block text-sm mb-2">Height (cm)</label>
                <input 
                  type="number" 
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  className="w-full bg-black border border-gray-700 rounded-xl p-4 text-white"
                  placeholder="175"
                />
              </div>
            </div>
            
            <button 
              onClick={calculateBMI}
              className="mt-8 w-full bg-red-600 hover:bg-red-700 py-5 rounded-xl font-bold text-xl transition"
            >
              Calculate BMI
            </button>

            {bmi && (
              <div className="mt-8 text-center p-6 bg-zinc-800 rounded-2xl">
                <p className="text-6xl font-bold text-red-500">{bmi}</p>
                <p className="text-xl mt-2">
                  {bmi < 18.5 ? "Underweight" : bmi < 25 ? "Normal" : bmi < 30 ? "Overweight" : "Obese"}
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 bg-zinc-950">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-16">Pricing Plans</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Basic", price: "29", features: ["3 days/week", "Gym Access", "Basic Guide"] },
              { name: "Pro", price: "59", features: ["Unlimited Access", "Trainer", "Nutrition Plan"], popular: true },
              { name: "Elite", price: "99", features: ["1-on-1 Coaching", "Meal Delivery", "Recovery"] }
            ].map((plan, i) => (
              <div 
                key={i} 
                className={`bg-zinc-900 p-10 rounded-3xl border transition-all ${plan.popular ? 'border-red-600 scale-105' : 'border-gray-800 hover:scale-105'}`}
              >
                {plan.popular && <div className="text-red-500 text-sm font-bold mb-4">MOST POPULAR</div>}
                <h3 className="text-3xl font-bold mb-2">{plan.name}</h3>
                <p className="text-6xl font-bold mb-8">${plan.price}<span className="text-xl">/mo</span></p>
                <ul className="space-y-3 mb-10">
                  {plan.features.map((f, idx) => <li key={idx}>• {f}</li>)}
                </ul>
                <button className="w-full bg-red-600 hover:bg-red-700 py-4 rounded-xl font-bold">Choose Plan</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact / Free Trial */}
      <section id="contact" className="py-24 bg-black">
        <div className="max-w-3xl mx-auto text-center px-6">
          <h2 className="text-5xl font-bold mb-8">Ready to Forge Your Future?</h2>
          <p className="text-2xl text-gray-400 mb-12">Join the strongest community today.</p>
          
          <button 
            onClick={handleFreeTrial}
            className="bg-red-600 hover:bg-red-700 text-xl px-16 py-6 rounded-full font-bold transition hover:scale-110 active:scale-95"
          >
            START YOUR FREE TRIAL
          </button>

          {trialClicked && (
            <div className="mt-6 text-green-500 text-xl font-semibold animate-pulse">
              🎉 Welcome to the Forge Family!
            </div>
          )}

          <p className="mt-10 text-gray-500">📍 Fitness Hub, City • 📞 +91 98765 43210</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black py-16 border-t border-gray-800 text-center">
        <h2 className="text-4xl font-bold mb-4 text-red-500">FORGE</h2>
        
        <a 
          href="https://www.instagram.com/_reverie_5.86/?hl=en" 
          target="_blank" 
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 text-xl hover:text-pink-500 transition mt-4"
        >
          <span className="text-4xl">📸</span>
          <span>Follow us on Instagram: @_reverie_5.86</span>
        </a>

        <p className="text-gray-500 mt-10">Built for Hackathon 2026</p>
      </footer>
    </main>
  );
}