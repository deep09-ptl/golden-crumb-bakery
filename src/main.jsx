import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { ArrowRight, ArrowUpRight, Menu, X, ShoppingBag, Instagram, MapPin, Clock3, Phone, Heart, Croissant, CakeSlice, Coffee } from "lucide-react";
import "./styles.css";

const products = [
  { name: "Butter Croissant", type: "Flaky & golden", price: "₹120", image: "photo-1555507036-ab1f4038808a", tag: "Bestseller" },
  { name: "Strawberry Cloud Cake", type: "Light, fresh & dreamy", price: "₹650", image: "photo-1578985545062-69928b1d9587" },
  { name: "Sourdough Loaf", type: "Slow-fermented", price: "₹280", image: "photo-1585478259715-876acc5be8eb", tag: "Fresh daily" },
  { name: "Cinnamon Rolls", type: "Soft with a sweet swirl", price: "₹160", image: "photo-1509365465985-25d11c17e812" }
];

const photo = (id, width=900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [notice, setNotice] = useState("");

  const addToBag = (name) => {
    setCartCount((count) => count + 1);
    setNotice(`${name} added to your bag`);
    window.setTimeout(() => setNotice(""), 2400);
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <div className="announcement">A little joy, freshly baked every morning <span>✳</span> Visit us today</div>
      <header className="header">
        <a className="brand" href="#home" onClick={closeMenu}>
          <span className="brand-mark"><Croissant size={23} strokeWidth={1.7} /></span>
          <span>the golden crumb<small>BAKERY · CAFÉ</small></span>
        </a>
        <button className="mobile-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? "nav open" : "nav"}>
          <a href="#menu" onClick={closeMenu}>Our menu</a>
          <a href="#story" onClick={closeMenu}>Our story</a>
          <a href="#visit" onClick={closeMenu}>Visit us</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>
        <a className="bag-link" href="#menu"><ShoppingBag size={18} /> <span>Bag</span><b>{cartCount}</b></a>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span></span> SMALL BATCH. BIG LOVE.</div>
            <h1>Made fresh.<br /><em>Made with heart.</em></h1>
            <p>From buttery morning pastries to celebration-worthy cakes, find your little slice of happiness right here.</p>
            <div className="hero-actions">
              <a className="button button-dark" href="#menu">Explore the menu <ArrowUpRight size={17} /></a>
              <a className="text-link" href="#story">A taste of our story <ArrowRight size={16} /></a>
            </div>
            <div className="hero-note"><span className="note-icon">✳</span><span><b>Baked with care,</b><br />served with a smile.</span></div>
          </div>
          <div className="hero-art">
            <div className="hero-image-wrap"><img src={photo("photo-1509440159596-0249088772ff", 1200)} alt="Fresh artisan bread and pastries" /></div>
            <div className="round-stamp"><span>FRESH FROM</span><b>our oven</b><span>EVERY DAY ✳</span></div>
            <div className="image-caption">A slower morning starts here.</div>
          </div>
          <div className="hero-side-label">GOOD THINGS TAKE DOUGH — EST. 2024</div>
        </section>

        <section className="values-strip">
          <div><Croissant /><span>Freshly baked daily</span></div>
          <div><Heart /><span>Made with real ingredients</span></div>
          <div><Coffee /><span>Your neighbourhood happy place</span></div>
        </section>

        <section className="menu-section section-pad" id="menu">
          <div className="section-heading">
            <div><div className="eyebrow">A FEW HOUSE FAVOURITES</div><h2>Good things<br /><em>from our oven.</em></h2></div>
            <p>Hand-shaped, thoughtfully made, and always worth the crumbs. Come find your new favourite.</p>
          </div>
          <div className="product-grid">
            {products.map((item, index) => (
              <article className="product-card" key={item.name}>
                <div className="product-image">
                  <img src={photo(index === 1 ? "photo-1578985545062-69928b1d9587" : item.image, 700)} alt={item.name} />
                  {item.tag && <span className="product-tag">{item.tag}</span>}
                  <button className="add-button" aria-label={`Add ${item.name} to bag`} onClick={() => addToBag(item.name)}>+</button>
                </div>
                <div className="product-meta"><div><h3>{item.name}</h3><p>{item.type}</p></div><b>{item.price}</b></div>
              </article>
            ))}
          </div>
          <div className="menu-foot"><span>Our menu changes with the seasons.</span><a href="#contact" className="text-link">Ask about today's specials <ArrowRight size={16} /></a></div>
        </section>

        <section className="story-section" id="story">
          <div className="story-image"><img src={photo("photo-1556911220-e15b29be8c8f", 1000)} alt="Baker preparing fresh dough in the kitchen" /><span className="image-label">A little flour, a lot of love.</span></div>
          <div className="story-copy">
            <div className="eyebrow">THE HEART BEHIND THE CRUMB</div>
            <h2>Not just a bakery.<br /><em>A feeling.</em></h2>
            <p>We believe the best moments are often the simplest: warm bread on the table, coffee with a friend, and one more bite of something sweet.</p>
            <p>That's why we make everything in small batches, with honest ingredients and plenty of care. We hope every visit feels like coming home.</p>
            <a className="button button-outline" href="#visit">Get to know us <ArrowUpRight size={17} /></a>
            <div className="signature">With love & a little flour <span>✳</span></div>
          </div>
        </section>

        <section className="quote-section">
          <span className="quote-star">✳</span>
          <blockquote>“There is no sincerer love<br />than the love of <em>bread.</em>”</blockquote>
          <span className="quote-credit">— OUR KIND OF PHILOSOPHY</span>
        </section>

        <section className="visit-section section-pad" id="visit">
          <div className="visit-copy">
            <div className="eyebrow">COME ON IN</div>
            <h2>Your table<br /><em>is waiting.</em></h2>
            <p>Follow the smell of something wonderful. We'd love to see you.</p>
            <div className="visit-detail"><MapPin /><span><b>Find our little bakery</b><br />Add your street address, Ahmedabad, Gujarat</span></div>
            <div className="visit-detail"><Clock3 /><span><b>We're open</b><br />Monday – Sunday · 8:00 AM – 8:00 PM</span></div>
            <div className="visit-detail"><Phone /><span><b>Say hello</b><br />+91 98765 43210</span></div>
            <a className="button button-dark" href="https://maps.google.com/?q=bakeries+in+Ahmedabad" target="_blank" rel="noreferrer">Get directions <ArrowUpRight size={17} /></a>
          </div>
          <div className="visit-image"><img src={photo("photo-1554118811-1e0d58224f24", 1000)} alt="Warm and welcoming neighbourhood cafe interior" /><div className="visit-image-note">COME AS YOU ARE.<br /><b>LEAVE A LITTLE HAPPIER.</b></div></div>
        </section>

        <section className="newsletter" id="contact">
          <div className="newsletter-flower">✳</div>
          <div className="eyebrow">A NOTE FROM THE OVEN</div>
          <h2>Stay in the <em>loop.</em></h2>
          <p>Seasonal treats, fresh-out-of-the-oven updates, and little reasons to celebrate.</p>
          <form onSubmit={(e) => { e.preventDefault(); setNotice("Thanks for joining our bakery list!"); e.currentTarget.reset(); window.setTimeout(() => setNotice(""), 3000); }}>
            <input type="email" placeholder="Your email address" aria-label="Your email address" required />
            <button type="submit">Count me in <ArrowRight size={16} /></button>
          </form>
          <small>No spam. Just the good stuff.</small>
        </section>
      </main>

      <footer className="footer">
        <a className="brand footer-brand" href="#home"><span className="brand-mark"><Croissant size={23} /></span><span>the golden crumb<small>BAKERY · CAFÉ</small></span></a>
        <span>© 2026 The Golden Crumb. Made with love & butter.</span>
        <a className="social-link" href="https://instagram.com" target="_blank" rel="noreferrer"><Instagram size={18} /> Follow along</a>
      </footer>
      {notice && <div className="toast" role="status">{notice}</div>}
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
