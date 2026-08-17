"use client";

import { FormEvent, useEffect, useState } from "react";

const demoPlans = {
  "Fix the bare spots in my grass": {
    time: "About 2 hours",
    steps: ["Measure the bare areas and check sunlight", "Choose seed that matches your grass type", "Loosen soil and spread seed evenly", "Add starter soil and set watering reminders"],
    supplies: "Grass seed, starter soil, hand rake, hose",
  },
  "Cook chicken dinner tonight": {
    time: "45 minutes",
    steps: ["Choose an easy lemon-garlic chicken recipe", "Check your kitchen for the ingredients", "Add missing items to your shopping list", "Start preparing dinner at 5:45 PM"],
    supplies: "Chicken, lemon, garlic, rice, olive oil",
  },
  "Install a fence post": {
    time: "2–3 hours",
    steps: ["Confirm the property line and call before digging", "Measure and mark the post location", "Dig the hole to the recommended depth", "Level the post, add concrete and allow it to set"],
    supplies: "Fence post, concrete, gravel, level, shovel",
  },
};

type DemoTask = keyof typeof demoPlans;

export default function Home() {
  // The selected example changes the plan shown in the interactive demo.
  const [task, setTask] = useState<DemoTask>("Fix the bare spots in my grass");

  // This is only a visual confirmation for now. A later step will save the
  // email address securely after the waitlist requirements are confirmed.
  const [joined, setJoined] = useState(false);
  const plan = demoPlans[task];
  const joinWaitlist = (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); setJoined(true); };

  useEffect(() => {
    // Show each group of cards when it enters the screen. IntersectionObserver
    // keeps the effect light and avoids running work while the user scrolls.
    const cards = document.querySelectorAll<HTMLElement>(".reveal-card");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18 },
    );

    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  return (
    <main>
      <nav className="nav shell" aria-label="Main navigation">
        <a className="brand" href="#top" aria-label="uTaskAI home"><span className="brand-mark"><span>✓</span></span><span>uTask<span className="brand-ai">AI</span></span></a>
        <div className="nav-links"><a href="#how">How it works</a><a href="#examples">Examples</a><a href="#pricing">Pricing</a></div>
        <a className="button button-small" href="#early-access">Join early access</a>
      </nav>

      <section className="hero shell" id="top">
        <div className="hero-copy">
          <div className="eyebrow"><span>✦</span> Your everyday AI helper</div>
          <h1>Don&apos;t just list it.<br/><span>Get it done.</span></h1>
          <p className="hero-lede">Add any everyday task and uTaskAI helps you understand it, plan it, shop for it, and finish it—one clear step at a time.</p>
          <form className="hero-form" onSubmit={joinWaitlist}>
            <label className="sr-only" htmlFor="hero-email">Email address</label><input id="hero-email" type="email" placeholder="Enter your email" required />
            <button className="button" type="submit">{joined ? "You’re on the list ✓" : "Get early access"}</button>
          </form>
          <p className="form-note">Free to try · Plus launches at $4.99/month</p>
        </div>

        <div className="phone-wrap" aria-label="uTaskAI application preview">
          <div className="glow glow-one"/><div className="glow glow-two"/>
          <div className="phone">
            <div className="phone-top"><span>9:41</span><span>● ◔ ▰</span></div>
            <div className="app-head"><div><small>GOOD AFTERNOON</small><h2>What can we finish?</h2></div><span className="avatar">M</span></div>
            <div className="quick-add"><span>＋</span> Add an everyday task</div>
            <div className="today-row"><strong>Today</strong><span>3 tasks</span></div>
            <article className="task-card featured"><div className="task-title"><span className="task-icon yard">🌱</span><div><strong>Fix bare spots in grass</strong><small>Yard · Today</small></div></div><button className="ai-help">✦ Help me do this</button></article>
            <article className="task-card"><div className="task-title"><span className="task-icon food">🍗</span><div><strong>Cook chicken dinner</strong><small>Cooking · 6:00 PM</small></div></div></article>
            <article className="task-card"><div className="task-title"><span className="task-icon home">⌂</span><div><strong>Install a fence post</strong><small>Home · Saturday</small></div></div></article>
            <div className="bottom-nav"><span className="active">⌂<small>Today</small></span><span>☷<small>Tasks</small></span><span className="add">＋</span><span>✦<small>AI Help</small></span><span>●<small>Profile</small></span></div>
          </div>
        </div>
      </section>

      <section className="trust-strip"><div className="shell trust-items"><span>🌱 Yard work</span><span>🍳 Cooking</span><span>⌂ Home projects</span><span>✈ Travel</span><span>▣ Life admin</span></div></section>

      <section className="section shell" id="how">
        <div className="section-heading"><span className="kicker">HOW IT WORKS</span><h2>From “I need to” to “I did it.”</h2><p>uTaskAI turns a simple thought into a practical plan you can actually follow.</p></div>
        <div className="steps-grid">
          <article className="reveal-card"><span className="step-number">01</span><div className="step-icon purple">＋</div><h3>Add your task</h3><p>Type or say anything you need to get done in plain language.</p></article>
          <article className="reveal-card"><span className="step-number">02</span><div className="step-icon blue">✦</div><h3>Get useful help</h3><p>AI creates instructions, subtasks, supply lists, timing and estimated cost.</p></article>
          <article className="reveal-card"><span className="step-number">03</span><div className="step-icon pink">✓</div><h3>Finish with confidence</h3><p>Follow the plan, check off each step and let reminders keep you moving.</p></article>
        </div>
      </section>

      <section className="section demo-section" id="examples"><div className="shell">
        <div className="section-heading left"><span className="kicker">TRY THE IDEA</span><h2>One task becomes a complete plan.</h2><p>Choose an example to see how uTaskAI helps with different parts of everyday life.</p></div>
        <div className="demo-grid">
          <div className="task-picker">{(Object.keys(demoPlans) as DemoTask[]).map((item) => <button key={item} className={`reveal-card${task === item ? " selected" : ""}`} onClick={() => setTask(item)}><span>{item.includes("grass") ? "🌱" : item.includes("chicken") ? "🍗" : "⌂"}</span><div><strong>{item}</strong><small>Tap to create a plan</small></div><b>›</b></button>)}</div>
          <div className="plan-card reveal-card">
            <div className="plan-head"><div><span className="ai-badge">✦ AI PLAN</span><h3>{task}</h3></div><span className="time-pill">◷ {plan.time}</span></div>
            <div className="plan-steps">{plan.steps.map((step, index) => <div key={step}><span>{index + 1}</span><p>{step}</p></div>)}</div>
            <div className="supply-box"><span>🛒</span><div><small>SUPPLY LIST</small><p>{plan.supplies}</p></div><button aria-label="Add supplies">＋</button></div>
            <div className="plan-actions"><button>Save as subtasks</button><button>Set reminders</button></div>
          </div>
        </div>
      </div></section>

      <section className="section shell" id="pricing"><div className="price-card reveal-card">
        <div className="price-copy"><span className="kicker light">FOUNDING PRICE</span><h2>Get more done for less than a cup of coffee.</h2><p>Start free. Upgrade when you want more AI help for your everyday life.</p></div>
        <div className="price-box"><div><span>$</span><strong>4.99</strong><small>/ month</small></div><ul><li>✓ More AI task plans</li><li>✓ Smart subtasks and lists</li><li>✓ Time and cost estimates</li><li>✓ Helpful reminders</li></ul><a className="button white-button" href="#early-access">Join early access</a><small>Early members keep the founding price.</small></div>
      </div></section>

      <section className="cta shell" id="early-access"><div className="cta-orb">✓</div><span className="kicker">COMING TO IOS &amp; ANDROID</span><h2>What do you need to get done?</h2><p>Be among the first to turn everyday tasks into clear, helpful plans.</p><form className="cta-form" onSubmit={joinWaitlist}><label className="sr-only" htmlFor="cta-email">Email address</label><input id="cta-email" type="email" placeholder="you@example.com" required/><button className="button" type="submit">{joined ? "You’re on the list ✓" : "Join the waitlist"}</button></form></section>

      <footer><div className="shell footer-inner"><a className="brand" href="#top"><span className="brand-mark"><span>✓</span></span><span>uTask<span className="brand-ai">AI</span></span></a><p>AI helps complete everyday tasks.</p><div><a href="#how">How it works</a><a href="#pricing">Pricing</a><a href="mailto:hello@utaskai.com">Contact</a></div></div><div className="shell copyright"><span>© 2026 uTaskAI. All rights reserved.</span><span>Privacy · Terms</span></div></footer>
    </main>
  );
}
