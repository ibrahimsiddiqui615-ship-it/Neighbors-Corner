import { useEffect, useMemo, useState } from "react";

const image = (name) => `${import.meta.env.BASE_URL}images/${name}`;
const photos = {
  hero: image("hero-cafe.jpg"),
  interior: image("cafe-interior.jpg"),
  latte: image("coffee-latte.jpg"),
  matcha: image("matcha-drink.jpg"),
  espresso: image("espresso.jpg"),
  pastry: image("almond-croissant.jpg"),
  sandwich: image("sandwich.jpg"),
  flowers: image("fresh-flowers.jpg"),
  pour: image("coffee-preparation.jpg"),
  cafe: image("cafe-atmosphere.jpg"),
  toast: image("avocado-toast.jpg"),
  custard: image("frozen-custard.jpg"),
  logo: image("original.png"),
  
};

const menu = {
  Coffee: [
    ["Drip Coffee 6oz", "$3.00"],
    ["Drip Coffee 12oz", "$4.50"],
    ["Cold Brew", "$5.50"],
    ["Present Simple Espresso", "$4.00"],
    ["Americano", "$4.00"],
    ["Macchiato", "$5.00"],
    ["Cortado", "$5.00"],
    ["Cappuccino", "$5.50"],
    ["Flat White", "$5.50"],
    ["Latte", "$6.00"],
    ["Okinawan Kokuto Latte", "$6.25"],
    ["Mocha", "$6.50"],
    ["Espresso Tonic", "$6.00"],
    ["Cafe Au Lait", ""],
  ],
  "Tea & Matcha": [
    ["Sencha", "$5.00"],
    ["Genmaicha", "$5.00"],
    ["Chamomile Sencha", "$5.00"],
    ["Wakocha", "$5.00"],
    ["Hojicha", "$5.00"],
    ["Bancha", "$5.00"],
    ["Chai Latte", "$6.00"],
    ["Hojicha Latte", "$5.50"],
    ["Tokyo Fog", "$5.00"],
    ["Matcha Shot", "$5.00"],
    ["Matcha Cappuccino", "$5.50"],
    ["Matcha Latte", "$6.00"],
    ["Yuzu Matcha Tonic", "$6.00"],
    ["Matcha Strawberry", "$6.50"],
    ["Black Sesame Matcha Latte", "$6.50"],
  ],
  "Food & Sandwiches": [
    ["Breakfast Sandwich", "$8.00", "Egg and cheddar cheese."],
    [
      "Grilled Three Cheese",
      "$10.00",
      "Melted Swiss, cheddar and brie cheese.",
    ],
    [
      "Avocado Toast",
      "$12.00",
      "Sliced avocado with shichimi pepper, salt flakes, yuzu juice and pickled vegetables.",
    ],
    ["BLT", "$12.00", "Bacon, greens, tomato and mayonnaise."],
    [
      "Japanese Tamago Sando",
      "$11.00",
      "Japanese rolled omelette, cucumber and mayonnaise.",
    ],
    [
      "Veggie Club",
      "$12.00",
      "Vegan chipotle mayo, avocado, Swiss cheese, tomato, cucumber and greens.",
    ],
    [
      "Turkey Avo Club",
      "$13.00",
      "Turkey, avocado, Swiss cheese, tomato, cucumber, greens and mayonnaise.",
    ],
  ],
  Other: [
    ["Almond Croissant"],
    ["Chocolate Croissant"],
    ["Mochi Muffin"],
    ["Frozen Custard"],
    ["Fresh Flowers"],
    ["Tangerine Juice"],
    ["Chicken Sandwich"],
    ["Pork Sandwich with Iced Coffee"],
    ["Breakfast Sandwich with Bacon"],
  ],
};
const drinks = [
  [
    "Okinawan Kokuto Latte",
    "$6.25",
    "Rich espresso meets deep, rounded Okinawan brown sugar.",
    photos.latte,
  ],
  [
    "Matcha Strawberry",
    "$6.50",
    "Bright matcha and sweet strawberry, layered in a cool glass.",
    photos.matcha,
  ],
  [
    "Hojicha Latte",
    "$5.50",
    "Toasty Japanese green tea, softly whisked with milk.",
    photos.espresso,
  ],
  [
    "Black Sesame Latte",
    "$6.00",
    "A nutty, comforting cafe favorite with a little depth.",
    photos.pour,
  ],
  [
    "Matcha Cappuccino",
    "$5.50",
    "Silky milk and vibrant matcha, finished with a light foam.",
    photos.matcha,
  ],
  [
    "Mocha",
    "$6.50",
    "Espresso, chocolate and steamed milk for an easy afternoon.",
    photos.latte,
  ],
];
const shots = [
  photos.interior,
  photos.pour,
  photos.matcha,
  photos.sandwich,
  photos.cafe,
  photos.flowers,
  photos.toast,
  photos.pastry,
];
function Photo({ src, alt, ...props }) {
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      {...props}
      onError={(e) => {
        e.currentTarget.style.background = "#ded8cc";
        e.currentTarget.style.visibility = "hidden";
      }}
    />
  );
}
function App() {
  const [active, setActive] = useState("Coffee"),
    [search, setSearch] = useState(""),
    [open, setOpen] = useState(false),
    [lightbox, setLightbox] = useState(-1),
    [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  useEffect(() => {
    if (lightbox < 0) return;
    const onKey = (e) => {
      if (e.key === "Escape") setLightbox(-1);
      if (e.key === "ArrowRight") setLightbox((i) => (i + 1) % shots.length);
      if (e.key === "ArrowLeft")
        setLightbox((i) => (i - 1 + shots.length) % shots.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);
  const items = useMemo(
    () =>
      menu[active].filter(([n]) =>
        n.toLowerCase().includes(search.toLowerCase()),
      ),
    [active, search],
  );
  const close = () => setOpen(false);
  return (
    <>
      <header className={`nav ${scrolled ? "scrolled" : ""}`}>
        <a className="brand" href="#home" onClick={close}>
          <img className="brand-logo" src={photos.logo} alt="Neighbor's Corner logo" />
          NEIGHBOR'S <span>CORNER</span>
        </a>
        <button
          className="hamb"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <i />
          <i />
        </button>
        <nav className={open ? "open" : ""}>
          <a href="#home" onClick={close}>
            Home
          </a>
          <a href="#menu" onClick={close}>
            Our Menu
          </a>
          <a href="#story" onClick={close}>
            Our Story
          </a>
          <a href="#gallery" onClick={close}>
            Gallery
          </a>
          <a href="#visit" onClick={close}>
            Visit Us
          </a>
          <a
            className="nav-cta"
            href="https://maps.app.goo.gl/4gw5xfKkWZVkickd9"
            target="_blank"
            rel="noreferrer"
            onClick={close}
          >
            Find us <span>↗</span>
          </a>
        </nav>
      </header>
      <main>
        <section id="home" className="hero">
          <Photo
            src={photos.hero}
            alt="Sunlit neighborhood cafe interior"
            className="hero-img"
          />
          <div className="hero-shade" />
          <div className="hero-copy">
            <p className="overline">SPECIALTY COFFEE · MATCHA · GOOD COMPANY</p>
            <h1>
              Good coffee.
              <br />
              <em>Good neighbors.</em>
            </h1>
            <p className="hero-sub">
              A little corner of comfort in the heart of Eureka Valley.
            </p>
            <div className="hero-actions">
              <a className="button light" href="#menu">
                Explore our menu <span>↓</span>
              </a>
              <a className="button ghost" href="#visit">
                Come say hello <span>↗</span>
              </a>
            </div>
          </div>
          <div className="hero-bottom">
            <span>499 DOUGLASS ST · SAN FRANCISCO, CA</span>
            <a href="#story">SCROLL TO WANDER ↓</a>
          </div>
          <span className="hero-index">01 / A GOOD PLACE TO LAND</span>
        </section>
        <section id="story" className="story section">
          <div className="story-image">
            <Photo
              src={photos.interior}
              alt="Warm light falling across a cafe counter"
            />
            <span className="image-note">A SMALL CAFE IN EUREKA VALLEY</span>
          </div>
          <div className="story-copy">
            <p className="eyebrow">A LITTLE ABOUT US</p>
            <h2>
              Your neighborhood corner,
              <br />
              <em>a little more special.</em>
            </h2>
            <p>
              Nestled in San Francisco's Eureka Valley, Neighbor's Corner is a
              cozy place to slow down, enjoy thoughtfully prepared coffee,
              explore Japanese-inspired drinks and share something delicious.
            </p>
            <p>
              Whether you're stopping by for your morning latte, catching up
              with a friend or finding a quiet corner to work, there's always
              room for a little neighborhood warmth.
            </p>
            <a className="text-link" href="#visit">
              Get to know us <span>↗</span>
            </a>
            <div className="story-mark">
              日 <span>GOOD THINGS, CLOSE TO HOME</span>
            </div>
          </div>
        </section>
        <section className="signatures section" id="signatures">
          <div className="section-head">
            <div>
              <p className="eyebrow">A FEW HOUSE FAVORITES</p>
              <h2>
                Made to be <em>savored.</em>
              </h2>
            </div>
            <p>
              From familiar favorites to Japanese-inspired flavors, find your
              next favorite cup.
            </p>
          </div>
          <div className="drink-grid">
            {drinks.map(([name, price, desc, img], i) => (
              <article className="drink" key={name}>
                <div className="drink-photo">
                  <Photo src={img} alt={`${name} cafe drink`} />
                  <span>0{i + 1}</span>
                </div>
                <div className="drink-title">
                  <h3>{name}</h3>
                  <b>{price}</b>
                </div>
                <p>{desc}</p>
              </article>
            ))}
          </div>
          <a className="button dark" href="#menu">
            Explore full menu <span>↓</span>
          </a>
        </section>
        <section id="menu" className="menu-section section">
          <div className="menu-top">
            <div>
              <p className="eyebrow">SOMETHING FOR EVERYONE</p>
              <h2>
                The menu, <em>simply.</em>
              </h2>
            </div>
            <p>Made with care, best enjoyed at your own pace.</p>
          </div>
          <div className="menu-controls">
            <div className="tabs" role="tablist" aria-label="Menu categories">
              {Object.keys(menu).map((c) => (
                <button
                  role="tab"
                  aria-selected={active === c}
                  className={active === c ? "selected" : ""}
                  onClick={() => setActive(c)}
                  key={c}
                >
                  {c}
                </button>
              ))}
            </div>
            <label className="search">
              <span>⌕</span>
              <input
                aria-label="Search menu"
                placeholder="Find something…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              {search && (
                <button onClick={() => setSearch("")} aria-label="Clear search">
                  ×
                </button>
              )}
            </label>
          </div>
          <div className="menu-list">
            {items.map(([name, price, desc], i) => (
              <article className="menu-item" key={name}>
                <span className="menu-num">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3>
                    {name}
                    {drinks.some((d) => d[0] === name) && (
                      <small>HOUSE FAVORITE</small>
                    )}
                  </h3>
                  {desc && <p>{desc}</p>}
                </div>
                <span className="dots" />
                <strong>{price || "Ask us"}</strong>
              </article>
            ))}
            {!items.length && (
              <p className="no-results">No menu items match “{search}”.</p>
            )}
          </div>
          <p className="menu-note">
            Prices and availability may change. Ask our baristas about today's
            selection.
          </p>
        </section>
        <section id="gallery" className="gallery-section section">
          <div className="gallery-head">
            <div>
              <p className="eyebrow">A PLACE TO PAUSE</p>
              <h2>
                Light, life &<br />
                <em>little rituals.</em>
              </h2>
            </div>
            <p>
              Good coffee, natural light and a little space to make yourself at
              home.
            </p>
          </div>
          <div className="gallery-grid">
            {shots.map((src, i) => (
              <button
                className={`gallery-tile tile-${i}`}
                key={src}
                onClick={() => setLightbox(i)}
                aria-label={`Open cafe photo ${i + 1}`}
              >
                <Photo
                  src={src}
                  alt={
                    [
                      "Cafe interior",
                      "Coffee being prepared",
                      "Matcha drink",
                      "Sandwich",
                      "Cafe atmosphere",
                      "Fresh flowers",
                      "Avocado toast",
                      "Cafe pastry",
                    ][i]
                  }
                />
                <span>0{i + 1} ↗</span>
              </button>
            ))}
          </div>
        </section>
        <section className="reviews section">
          <div className="review-side">
            <p className="eyebrow">KIND WORDS FROM AROUND THE CORNER</p>
            <h2>
              Good things
              <br />
              are <em>shared.</em>
            </h2>
            <div className="rating">
              <b>4.6</b>
              <span>
                <strong>★★★★★</strong>
                <small>516 Google reviews</small>
              </span>
            </div>
            <a
              className="text-link"
              href="https://maps.app.goo.gl/4gw5xfKkWZVkickd9"
              target="_blank"
              rel="noreferrer"
            >
              Read more reviews <span>↗</span>
            </a>
          </div>
          <div className="review-notes">
            <article>
              <span>01 — THE CUP</span>
              <p>
                Japanese-inspired coffee and matcha have become neighborhood
                favorites.
              </p>
            </article>
            <article>
              <span>02 — THE SPACE</span>
              <p>
                Bright windows and a cozy room make it easy to settle in for a
                while.
              </p>
            </article>
            <article>
              <span>03 — THE TABLE</span>
              <p>
                Guests come by for avocado toast, Japanese sandwiches and a
                place to catch up.
              </p>
            </article>
          </div>
        </section>
        <section className="visit section" id="visit">
          <div className="visit-copy">
            <p className="eyebrow">COME ON BY</p>
            <h2>
              Meet us at
              <br />
              <em>the corner.</em>
            </h2>
            <div className="address">
              <b>Neighbor's Corner</b>
              <span>
                499 Douglass St
                <br />
                San Francisco, CA 94114
                <br />
                United States
              </span>
            </div>
            <div className="contact-links">
              <a href="tel:+16282839372">
                Call us <span>+1 628-283-9372 ↗</span>
              </a>
              <a href="mailto:info@neighborscornersf.com">
                Email us <span>Send a note ↗</span>
              </a>
              <a
                href="https://www.instagram.com/neighborscorner/"
                target="_blank"
                rel="noreferrer"
              >
                Instagram <span>@neighborscorner ↗</span>
              </a>
            </div>
            <a
              className="button dark"
              href="https://maps.app.goo.gl/4gw5xfKkWZVkickd9"
              target="_blank"
              rel="noreferrer"
            >
              Get directions <span>↗</span>
            </a>
            <p className="hours-note">
              A little note: the cafe closes at 3 PM.
            </p>
          </div>
          <div className="map-wrap">
            <iframe
              title="Map showing Neighbor's Corner in San Francisco"
              src="https://maps.google.com/maps?q=499%20Douglass%20St%2C%20San%20Francisco%2C%20CA%2094114&t=&z=15&ie=UTF8&iwloc=&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="map-caption">
              <span>37°45' N · 122°26' W</span>
              <span>EUREKA VALLEY, SAN FRANCISCO</span>
            </div>
          </div>
        </section>
        <section className="instagram section">
          <div className="insta-head">
            <div>
              <p className="eyebrow">FROM OUR LITTLE CORNER</p>
              <h2>
                Little moments <em>shared.</em>
              </h2>
            </div>
            <a
              href="https://www.instagram.com/neighborscorner/"
              target="_blank"
              rel="noreferrer"
            >
              Follow along <span>↗</span>
            </a>
          </div>
          <p className="insta-sub">
            Coffee, matcha and everyday moments. Find us at{" "}
            <a
              href="https://www.instagram.com/neighborscorner/"
              target="_blank"
              rel="noreferrer"
            >
              @neighborscorner
            </a>
          </p>
          <div className="insta-grid">
            {[
              photos.latte,
              photos.matcha,
              photos.cafe,
              photos.pastry,
              photos.toast,
              photos.flowers,
            ].map((src, i) => (
              <a
                key={src}
                href="https://www.instagram.com/neighborscorner/"
                target="_blank"
                rel="noreferrer"
                aria-label={`Visit Instagram for cafe moment ${i + 1}`}
              >
                <Photo
                  src={src}
                  alt={
                    [
                      "Coffee",
                      "Matcha",
                      "Cafe interior",
                      "Pastry",
                      "Food",
                      "Flowers",
                    ][i]
                  }
                />
                <span>↗</span>
              </a>
            ))}
          </div>
        </section>
      </main>
      <footer>
        <div className="footer-main">
          <div>
            <a className="brand footer-brand" href="#home">
              NEIGHBOR'S <span>CORNER</span>
            </a>
            <p>
              Good coffee. Good neighbors.
              <br />
              Always a little something special.
            </p>
          </div>
          <div>
            <p className="footer-label">FIND YOUR WAY</p>
            <a href="#home">Home</a>
            <a href="#menu">Menu</a>
            <a href="#story">Our Story</a>
            <a href="#gallery">Gallery</a>
            <a href="#visit">Visit Us</a>
          </div>
          <div>
            <p className="footer-label">SAY HELLO</p>
            <a
              href="https://maps.app.goo.gl/4gw5xfKkWZVkickd9"
              target="_blank"
              rel="noreferrer"
            >
              499 Douglass St, San Francisco
            </a>
            <a href="tel:+16282839372">+1 628-283-9372</a>
            <a
              href="https://www.instagram.com/neighborscorner/"
              target="_blank"
              rel="noreferrer"
            >
              Instagram
            </a>
            <a href="mailto:info@neighborscornersf.com">Email us</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 NEIGHBOR'S CORNER. ALL RIGHTS RESERVED.</span>
          <span>MADE FOR THE NEIGHBORHOOD · SAN FRANCISCO, CA</span>
        </div>
      </footer>
      {lightbox >= 0 && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Cafe photo gallery"
          onClick={() => setLightbox(-1)}
        >
          <button className="lb-close" aria-label="Close gallery">
            ×
          </button>
          <button
            className="lb-prev"
            aria-label="Previous image"
            onClick={(e) => {
              e.stopPropagation();
              setLightbox((i) => (i - 1 + shots.length) % shots.length);
            }}
          >
            ←
          </button>
          <Photo
            src={shots[lightbox]}
            alt="Cafe gallery"
            onClick={(e) => e.stopPropagation()}
          />
          <button
            className="lb-next"
            aria-label="Next image"
            onClick={(e) => {
              e.stopPropagation();
              setLightbox((i) => (i + 1) % shots.length);
            }}
          >
            →
          </button>
          <span>
            {String(lightbox + 1).padStart(2, "0")} /{" "}
            {String(shots.length).padStart(2, "0")}
          </span>
        </div>
      )}
    </>
  );
}
export default App;
