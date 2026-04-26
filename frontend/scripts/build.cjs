const fs = require('fs');
const path = require('path');
const out = path.join(__dirname, '../src/index.css');

const sections = [];

// 1. Font
sections.push("@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');");

// 2. Tokens
sections.push(`
:root {
  --primary: #6366f1;
  --primary-hover: #4f46e5;
  --primary-light: rgba(99,102,241,0.1);
  --secondary: #10b981;
  --accent: #f43f5e;
  --gold: #f59e0b;
  --bg-color: #f8fafc;
  --bg-card: rgba(255,255,255,0.85);
  --text-main: #0f172a;
  --text-muted: #64748b;
  --border-color: rgba(226,232,240,0.9);
  --radius-sm: 0.375rem;
  --radius-md: 0.75rem;
  --radius-lg: 1.25rem;
  --radius-xl: 1.75rem;
  --radius-2xl: 2.5rem;
  --shadow-sm: 0 1px 3px rgba(0,0,0,0.06);
  --shadow-md: 0 4px 12px rgba(0,0,0,0.08);
  --shadow-lg: 0 12px 28px rgba(0,0,0,0.10);
  --shadow-xl: 0 24px 48px rgba(0,0,0,0.12);
  --shadow-glow: 0 0 0 3px rgba(99,102,241,0.25);
  --shadow-glass: 0 8px 32px rgba(31,38,135,0.08);
}`);

// 3. Reset
sections.push(`
*,*::before,*::after { box-sizing: border-box; margin: 0; padding: 0; }
html { scroll-behavior: smooth; }
body {
  font-family: Inter, system-ui, -apple-system, sans-serif;
  background: var(--bg-color);
  color: var(--text-main);
  line-height: 1.6;
  min-height: 100vh;
  -webkit-font-smoothing: antialiased;
  overflow-x: hidden;
}
a { text-decoration: none; color: inherit; }
button { font-family: inherit; cursor: pointer; }
img { display: block; max-width: 100%; }`);

// 4. Scrollbar
sections.push(`
::-webkit-scrollbar { width: 5px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: rgba(99,102,241,0.3); border-radius: 99px; }
::-webkit-scrollbar-thumb:hover { background: var(--primary); }`);

// 5. Layout
sections.push(`
.container { width: 100%; max-width: 1300px; margin: 0 auto; padding: 0 2rem; }
.page-container { padding-top: 5rem; }`);

// 6. Glass
sections.push(`
.glass {
  background: rgba(255,255,255,0.72);
  backdrop-filter: blur(20px) saturate(180%);
  -webkit-backdrop-filter: blur(20px) saturate(180%);
  border: 1px solid rgba(255,255,255,0.45);
  box-shadow: var(--shadow-glass);
}
.glass-dark {
  background: rgba(15,23,42,0.75);
  backdrop-filter: blur(20px) saturate(180%);
  -webkit-backdrop-filter: blur(20px) saturate(180%);
  border: 1px solid rgba(255,255,255,0.08);
  box-shadow: 0 8px 32px rgba(0,0,0,0.25);
}`);

// 7. Inputs
sections.push(`
.input-base {
  width: 100%;
  padding: 0.85rem 1.1rem;
  border-radius: var(--radius-md);
  border: 1.5px solid var(--border-color);
  background: #fff;
  outline: none;
  font-size: 0.95rem;
  font-family: inherit;
  color: var(--text-main);
  transition: border-color 0.2s, box-shadow 0.2s, background 0.2s;
}
.input-base:hover { border-color: rgba(99,102,241,0.4); }
.input-base:focus { border-color: var(--primary); box-shadow: var(--shadow-glow); background: #fafbff; }
.input-base::placeholder { color: #94a3b8; }`);

// 8. Buttons
sections.push(`
.btn-primary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  background: linear-gradient(135deg, var(--primary) 0%, var(--primary-hover) 100%);
  color: #fff;
  border: none;
  padding: 0.8rem 1.75rem;
  border-radius: var(--radius-md);
  font-weight: 700;
  font-size: 0.95rem;
  letter-spacing: 0.01em;
  box-shadow: 0 4px 14px rgba(99,102,241,0.35);
  transition: transform 0.2s, box-shadow 0.2s, filter 0.2s;
  position: relative;
  overflow: hidden;
}
.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(99,102,241,0.45);
  filter: brightness(1.05);
}
.btn-primary:active { transform: translateY(0); }
.btn-primary:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }
.btn-secondary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  background: transparent;
  color: var(--text-main);
  border: 1.5px solid var(--border-color);
  padding: 0.75rem 1.5rem;
  border-radius: var(--radius-md);
  font-weight: 600;
  font-size: 0.95rem;
  transition: all 0.2s;
}
.btn-secondary:hover {
  background: var(--primary-light);
  border-color: var(--primary);
  color: var(--primary);
  transform: translateY(-1px);
}`);

// 9. Navbar
sections.push(`
.sticky-nav {
  position: sticky;
  top: 0;
  z-index: 1000;
  background: rgba(255,255,255,0.82);
  backdrop-filter: blur(20px) saturate(200%);
  -webkit-backdrop-filter: blur(20px) saturate(200%);
  border-bottom: 1px solid rgba(226,232,240,0.6);
  transition: all 0.25s;
}
.nav-link {
  color: var(--text-muted);
  font-weight: 500;
  font-size: 0.9rem;
  position: relative;
  padding: 0.3rem 0;
  transition: color 0.2s;
}
.nav-link::after {
  content: '';
  position: absolute;
  bottom: -2px; left: 0;
  width: 0; height: 2px;
  background: linear-gradient(90deg, var(--primary), var(--secondary));
  border-radius: 99px;
  transition: width 0.4s cubic-bezier(0.16,1,0.3,1);
}
.nav-link:hover { color: var(--primary); }
.nav-link:hover::after { width: 100%; }`);

// 10. Badges
sections.push(`
.badge {
  display: inline-flex;
  align-items: center;
  padding: 0.3rem 0.85rem;
  border-radius: 99px;
  font-size: 0.7rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}
.badge-sale {
  background: linear-gradient(135deg, var(--primary), #818cf8);
  color: #fff;
  box-shadow: 0 2px 8px rgba(99,102,241,0.35);
}
.badge-rent {
  background: linear-gradient(135deg, var(--secondary), #34d399);
  color: #fff;
  box-shadow: 0 2px 8px rgba(16,185,129,0.35);
}`);

// 11. Property cards
sections.push(`
.property-card {
  background: #fff;
  border-radius: var(--radius-xl);
  overflow: hidden;
  border: 1px solid var(--border-color);
  transition: transform 0.5s cubic-bezier(0.16,1,0.3,1), box-shadow 0.5s cubic-bezier(0.16,1,0.3,1), border-color 0.2s;
  display: flex;
  flex-direction: column;
  position: relative;
}
.property-card:hover {
  transform: translateY(-10px) scale(1.01);
  box-shadow: var(--shadow-xl);
  border-color: rgba(99,102,241,0.3);
}
.property-card-image-wrapper { overflow: hidden; position: relative; }
.property-card-image-wrapper img { transition: transform 0.7s cubic-bezier(0.4,0,0.2,1); }
.property-card:hover .property-card-image-wrapper img { transform: scale(1.08); }`);

// 12. Filter bar
sections.push(`
.filter-bar {
  display: flex;
  align-items: center;
  gap: 1rem;
  background: #fff;
  padding: 1rem 1.5rem;
  border-radius: var(--radius-xl);
  border: 1px solid var(--border-color);
  box-shadow: var(--shadow-md);
  margin-bottom: 2rem;
  transition: box-shadow 0.2s;
}
.filter-bar:focus-within { box-shadow: var(--shadow-lg), 0 0 0 3px rgba(99,102,241,0.08); }
.view-toggle { display: flex; background: #f1f5f9; padding: 0.25rem; border-radius: var(--radius-md); gap: 0.2rem; }
.view-toggle-btn { padding: 0.5rem 1rem; border: none; border-radius: var(--radius-sm); font-weight: 600; font-size: 0.8rem; transition: all 0.2s; color: var(--text-muted); background: transparent; }
.view-toggle-btn.active { background: #fff; color: var(--primary); box-shadow: var(--shadow-sm); }`);

// 13. Skeleton shimmer
sections.push(`
.skeleton {
  background: linear-gradient(90deg, #f1f5f9 25%, #e2e8f0 50%, #f1f5f9 75%);
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
  border-radius: var(--radius-md);
}
@keyframes shimmer {
  0%   { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}`);

// 14. Animations
sections.push(`
@keyframes fadeInUp    { from{opacity:0;transform:translateY(32px)} to{opacity:1;transform:translateY(0)} }
@keyframes fadeInDown  { from{opacity:0;transform:translateY(-24px)} to{opacity:1;transform:translateY(0)} }
@keyframes fadeInLeft  { from{opacity:0;transform:translateX(-32px)} to{opacity:1;transform:translateX(0)} }
@keyframes fadeInRight { from{opacity:0;transform:translateX(32px)} to{opacity:1;transform:translateX(0)} }
@keyframes fadeInScale { from{opacity:0;transform:scale(0.92)} to{opacity:1;transform:scale(1)} }
@keyframes fadeIn      { from{opacity:0} to{opacity:1} }
@keyframes slideInLeft { from{opacity:0;transform:translateX(-30px)} to{opacity:1;transform:translateX(0)} }
@keyframes pulse       { 0%,100%{transform:scale(1);opacity:1} 50%{transform:scale(1.05);opacity:0.8} }
@keyframes float       { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-10px)} }
@keyframes spin        { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
@keyframes gradientShift { 0%{background-position:0% 50%} 50%{background-position:100% 50%} 100%{background-position:0% 50%} }
@keyframes borderGlow  { 0%,100%{box-shadow:0 0 0 0 rgba(99,102,241,0)} 50%{box-shadow:0 0 0 6px rgba(99,102,241,0.2)} }
@keyframes countUp     { from{opacity:0;transform:translateY(10px)} to{opacity:1;transform:translateY(0)} }

.animate-fade-in-up    { animation: fadeInUp    0.7s cubic-bezier(0.16,1,0.3,1) forwards; opacity:0; }
.animate-fade-in-down  { animation: fadeInDown  0.7s cubic-bezier(0.16,1,0.3,1) forwards; opacity:0; }
.animate-fade-in-left  { animation: fadeInLeft  0.7s cubic-bezier(0.16,1,0.3,1) forwards; opacity:0; }
.animate-fade-in-right { animation: fadeInRight 0.7s cubic-bezier(0.16,1,0.3,1) forwards; opacity:0; }
.animate-fade-in-scale { animation: fadeInScale 0.7s cubic-bezier(0.16,1,0.3,1) forwards; opacity:0; }
.animate-fade-in       { animation: fadeIn      0.5s ease forwards; opacity:0; }
.animate-slide-in-left { animation: slideInLeft 0.7s cubic-bezier(0.16,1,0.3,1) forwards; opacity:0; }
.animate-float         { animation: float 3s ease-in-out infinite; }
.animate-pulse         { animation: pulse 2s ease-in-out infinite; }
.animate-spin          { animation: spin 1s linear infinite; }
.animate-border-glow   { animation: borderGlow 2s ease-in-out infinite; }

.delay-50  { animation-delay: 50ms; }
.delay-100 { animation-delay: 100ms; }
.delay-150 { animation-delay: 150ms; }
.delay-200 { animation-delay: 200ms; }
.delay-300 { animation-delay: 300ms; }
.delay-400 { animation-delay: 400ms; }
.delay-500 { animation-delay: 500ms; }
.delay-600 { animation-delay: 600ms; }
.delay-700 { animation-delay: 700ms; }
.delay-800 { animation-delay: 800ms; }`);

// 15. Hover utilities
sections.push(`
.hover-lift { transition: transform 0.3s cubic-bezier(0.16,1,0.3,1), box-shadow 0.3s; }
.hover-lift:hover { transform: translateY(-6px); box-shadow: var(--shadow-lg); }
.hover-scale { transition: transform 0.3s cubic-bezier(0.16,1,0.3,1); }
.hover-scale:hover { transform: scale(1.03); }
.hover-glow:hover { box-shadow: 0 0 20px rgba(99,102,241,0.3); }
.text-gradient {
  background: linear-gradient(135deg, var(--primary), #818cf8, var(--secondary));
  background-size: 200% 200%;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: gradientShift 4s ease infinite;
}
.bg-gradient-primary {
  background: linear-gradient(135deg, var(--primary) 0%, var(--primary-hover) 100%);
}
.bg-gradient-hero {
  background: linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #0f172a 100%);
  background-size: 200% 200%;
  animation: gradientShift 8s ease infinite;
}
.section-label {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: var(--primary);
  background: var(--primary-light);
  padding: 0.4rem 1rem;
  border-radius: 99px;
  margin-bottom: 1rem;
}
.divider {
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--border-color), transparent);
  margin: 2rem 0;
}
.card-hover {
  transition: transform 0.4s cubic-bezier(0.16,1,0.3,1), box-shadow 0.4s;
}
.card-hover:hover {
  transform: translateY(-6px);
  box-shadow: var(--shadow-xl);
}
.tag {
  display: inline-flex;
  align-items: center;
  padding: 0.25rem 0.75rem;
  border-radius: 99px;
  font-size: 0.75rem;
  font-weight: 600;
  background: #f1f5f9;
  color: var(--text-muted);
  border: 1px solid var(--border-color);
  transition: all 0.2s;
}
.tag:hover { background: var(--primary-light); color: var(--primary); border-color: var(--primary); }
.icon-btn {
  width: 40px; height: 40px;
  border-radius: 50%;
  border: 1.5px solid var(--border-color);
  background: #fff;
  display: flex; align-items: center; justify-content: center;
  transition: all 0.2s;
  cursor: pointer;
}
.icon-btn:hover { background: var(--primary-light); border-color: var(--primary); color: var(--primary); transform: scale(1.1); }
.progress-bar {
  height: 6px;
  border-radius: 99px;
  background: #e2e8f0;
  overflow: hidden;
}
.progress-bar-fill {
  height: 100%;
  border-radius: 99px;
  background: linear-gradient(90deg, var(--primary), var(--secondary));
  transition: width 1s cubic-bezier(0.16,1,0.3,1);
}
.stat-number {
  font-size: 2.5rem;
  font-weight: 900;
  letter-spacing: -0.03em;
  background: linear-gradient(135deg, var(--primary), var(--primary-hover));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
.error-box {
  background: #fef2f2;
  border: 1px solid #fecaca;
  color: #dc2626;
  padding: 0.85rem 1.1rem;
  border-radius: var(--radius-md);
  font-weight: 600;
  font-size: 0.9rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
.success-box {
  background: #f0fdf4;
  border: 1px solid #bbf7d0;
  color: #16a34a;
  padding: 0.85rem 1.1rem;
  border-radius: var(--radius-md);
  font-weight: 600;
  font-size: 0.9rem;
}
.loading-spinner {
  width: 20px; height: 20px;
  border: 2px solid rgba(99,102,241,0.2);
  border-top-color: var(--primary);
  border-radius: 50%;
  animation: spin 0.7s linear infinite;
  display: inline-block;
}
.page-hero {
  background: linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%);
  padding: 5rem 0 8rem;
  color: white;
  position: relative;
  overflow: hidden;
}
.page-hero::before {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse 60% 80% at 70% 50%, rgba(99,102,241,0.15) 0%, transparent 70%);
  pointer-events: none;
}
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(15,23,42,0.5);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 2rem;
  animation: fadeIn 0.2s ease forwards;
}
.modal-box {
  background: #fff;
  border-radius: var(--radius-2xl);
  box-shadow: var(--shadow-xl);
  width: 100%;
  max-width: 680px;
  max-height: 90vh;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  animation: fadeInScale 0.3s cubic-bezier(0.16,1,0.3,1) forwards;
}
@media (max-width: 768px) {
  .container { padding: 0 1rem; }
  .hide-mobile { display: none !important; }
}`);

fs.writeFileSync(out, sections.join('\n'), 'utf8');
console.log('CSS written:', fs.statSync(out).size, 'bytes');
