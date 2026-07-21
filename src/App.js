import { useEffect, useMemo, useState } from 'react';
import './App.css';

const navLinks = ['Home', 'About', 'Sweets', 'Highlight', 'Offers', 'Gallery', 'Contact'];
const pageFromLink = (link) => link.toLowerCase();
const appPages = ['home', 'about', 'sweets', 'highlight', 'offers', 'gallery', 'contact', 'cart', 'admin'];
const getPageFromHash = () => {
  const page = window.location.hash.replace('#', '');
  return appPages.includes(page) ? page : 'home';
};

const initialProducts = [
  {
    name: 'Milk Sweets',
    category: 'Sweets',
    image: '/assets/products/milk-sweets.png',
    price: 'From Rs. 340/kg',
    description: 'Soft milk-based classics made with slow-cooked khoya and cardamom.',
  },
  {
    name: 'Laddu',
    category: 'Sweets',
    image: '/assets/products/laddu.png',
    price: 'Rs. 280/kg',
    description: 'Golden boondi laddu with ghee, cashews, raisins, and festive aroma.',
  },
  {
    name: 'Mysore Pak',
    category: 'Sweets',
    image: '/assets/products/mysore-pak.png',
    price: 'Rs. 420/kg',
    description: 'Rich gram flour sweet layered with pure ghee and a melt-away bite.',
  },
  {
    name: 'Jangiri',
    category: 'Sweets',
    image: '/assets/products/jangiri.png',
    price: 'Rs. 300/kg',
    description: 'Crisp, juicy swirls soaked in saffron sugar syrup for fresh sweetness.',
  },
  {
    name: 'Gulab Jamun',
    category: 'Sweets',
    image: '/assets/products/gulab-jamun.png',
    price: 'Rs. 18/piece',
    description: 'Warm syrupy jamuns with a soft center and fragrant rose-cardamom notes.',
  },
  {
    name: 'Halwa',
    category: 'Sweets',
    image: '/assets/products/halwa.png',
    price: 'Rs. 360/kg',
    description: 'Glossy traditional halwa prepared with nuts, ghee, and patient stirring.',
  },
  {
    name: 'Kaju Katli',
    category: 'Sweets',
    image: '/assets/products/kaju-katli.png',
    price: 'Rs. 760/kg',
    description: 'Premium cashew diamonds with delicate sweetness and silver finish.',
  },
  {
    name: 'Mixture',
    category: 'Snacks',
    image: '/assets/products/mixture.png',
    price: 'Rs. 240/kg',
    description: 'Crunchy South Indian mixture with peanuts, sev, curry leaves, and spice.',
  },
  {
    name: 'Murukku',
    category: 'Snacks',
    image: '/assets/products/murukku.png',
    price: 'Rs. 260/kg',
    description: 'Crisp rice flour spirals fried fresh for tea-time crunch.',
  },
  {
    name: 'Chips',
    category: 'Snacks',
    image: '/assets/products/chips.png',
    price: 'Rs. 220/kg',
    description: 'Thin-cut banana and potato chips seasoned with classic Tamil flavors.',
  },
];

const specials = ['Mysore Pak', 'Jangiri', 'Kaju Katli', 'Gulab Jamun'];

const offers = [
  ['Diwali', 'Save 15% on premium gift boxes above Rs. 999'],
  ['Pongal', 'Fresh sakkarai pongal and ghee sweets combo packs'],
  ['Tamil New Year', 'Buy 2 kg assorted sweets and get 250 g mixture free'],
  ['Krishna Jayanthi', 'Special seedai, murukku, and laddu festive bundles'],
];

const reasons = [
  ['Fresh Every Day', 'Small-batch preparation from early morning.'],
  ['Pure Ghee', 'Traditional richness with trusted ghee and careful balance.'],
  ['Premium Ingredients', 'Quality nuts, milk, flour, spices, and jaggery.'],
  ['Hygienic Preparation', 'Clean counters, covered display, and safe packing.'],
  ['Affordable Prices', 'Premium taste with honest local pricing.'],
  ['Fast Service', 'Quick billing, gift packing, and WhatsApp orders.'],
];

const reviews = [
  ['Meena R.', 'The Mysore Pak is soft, rich, and always fresh. Perfect for family functions.'],
  ['Karthik S.', 'Clean shop, quick service, and the mixture has the exact Dindigul spice taste.'],
  ['Priya V.', 'Ordered Diwali boxes through WhatsApp. Packing was premium and delivery was on time.'],
  ['Abdul Rahman', 'Their jangiri and gulab jamun are our weekend favorites. Consistent quality.'],
];

const gallery = [
  ['Gift box display', '/assets/nathan-hero.png'],
  ['Fresh laddu tray', '/assets/products/laddu.png'],
  ['Jangiri counter', '/assets/products/jangiri.png'],
  ['Premium kaju katli', '/assets/products/kaju-katli.png'],
  ['Hot snacks shelf', '/assets/products/mixture.png'],
  ['Festival packing', '/assets/products/mysore-pak.png'],
];

const googleMapsLink = 'https://maps.app.goo.gl/6tReLhwPYE1GJtVQ6';
const ownerPasscode = '1234';
const shopAddress = 'Nagal Nagar, South, Dindigul-624001, Tamil Nadu';

const postJson = async (url, data = {}) => {
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }

  return response.json();
};

function Icon({ children }) {
  return <span className="icon" aria-hidden="true">{children}</span>;
}

function ProductImage({ name, image }) {
  return (
    <div className="product-image">
      <img src={image} alt={name} loading="lazy" />
      <span>{name}</span>
    </div>
  );
}

function LogoMark({ className = '' }) {
  return (
    <span className={`brand-mark ${className}`}>
      <img src="/assets/nathan-logo.png" alt="Nathan Sweets logo" />
    </span>
  );
}

function Header({ cartCount, currentPage, onNavigate }) {
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);
  const goToPage = (page) => {
    onNavigate(page);
    closeMenu();
  };

  return (
    <header className="site-header">
      <a href="#home" className="brand" onClick={(event) => {
        event.preventDefault();
        goToPage('home');
      }}>
        <LogoMark />
        <span>
          <strong>Nathan Sweets</strong>
          <small>Dindigul</small>
        </span>
      </a>

      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation" aria-expanded={open}>
        <span />
        <span />
        <span />
      </button>

      <nav className={open ? 'nav-links open' : 'nav-links'}>
        {navLinks.map((link) => {
          const page = pageFromLink(link);
          return (
            <a
              key={link}
              className={currentPage === page ? 'active' : ''}
              href={`#${page}`}
              onClick={(event) => {
                event.preventDefault();
                goToPage(page);
              }}
            >
              {link}
            </a>
          );
        })}
        <a
          href="#contact"
          className="btn nav-order"
          onClick={(event) => {
            event.preventDefault();
            goToPage('contact');
          }}
        >
          Order Now
        </a>
      </nav>

      <button
        className={currentPage === 'cart' ? 'cart-pill active' : 'cart-pill'}
        onClick={() => {
          onNavigate('cart');
          closeMenu();
        }}
        aria-label={`${cartCount} items in cart`}
      >
        <Icon>Bag</Icon>
        <span>{cartCount}</span>
      </button>
    </header>
  );
}

function Hero({ onNavigate }) {
  return (
    <section id="home" className="hero">
      <div className="hero-bg" />
      <div className="hero-content">
        <p className="eyebrow">Dindigul's fresh sweet counter</p>
        <h1>Welcome to Nathan Sweets</h1>
        <p>Fresh Traditional Indian Sweets Made Every Day</p>
        <div className="hero-actions">
          <a className="btn primary" href="#sweets" onClick={(event) => {
            event.preventDefault();
            onNavigate('sweets');
          }}>View Menu</a>
          <a className="btn secondary" href="#contact" onClick={(event) => {
            event.preventDefault();
            onNavigate('contact');
          }}>Order Now</a>
        </div>
      </div>
      <div className="hero-card" aria-label="Store highlights">
        <strong>Today fresh</strong>
        <span>Pure ghee sweets, crunchy snacks, and festival packs ready for pickup.</span>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section about-section">
      <div>
        <p className="eyebrow">About us</p>
        <h2>Authentic taste, prepared with modern care.</h2>
      </div>
      <p>
        Nathan Sweets brings the warmth of traditional Tamil sweet making to Dindigul with daily fresh batches,
        quality ingredients, clean preparation, and attentive service. Every tray is made to deliver authentic taste,
        dependable hygiene, and the kind of customer satisfaction that turns a quick visit into a family habit.
      </p>
    </section>
  );
}

function ProductCard({ product, onAdd }) {
  return (
    <article className="product-card">
      <ProductImage name={product.name} image={product.image} />
      <div className="card-body">
        <span className="category-tag">{product.category}</span>
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <div className="card-footer">
          <strong>{product.price}</strong>
          <button onClick={() => onAdd(product.name)}>Add to Cart</button>
        </div>
      </div>
    </article>
  );
}

function Products({ products, onAdd }) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('All');

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory = filter === 'All' || product.category === filter;
      const matchesQuery = product.name.toLowerCase().includes(query.toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [filter, products, query]);

  return (
    <section id="sweets" className="section menu-section">
      <div className="section-heading">
        <p className="eyebrow">Our menu</p>
        <h2>Sweets and snacks made for every celebration.</h2>
      </div>

      <div className="menu-tools">
        <label className="search-field">
          <span>Search</span>
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search laddu, halwa, mixture..." />
        </label>
        <div className="filter-tabs" aria-label="Product category filters">
          {['All', 'Sweets', 'Snacks'].map((category) => (
            <button key={category} className={filter === category ? 'active' : ''} onClick={() => setFilter(category)}>
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="product-grid">
        {filteredProducts.map((product) => (
          <ProductCard key={product.name} product={product} onAdd={onAdd} />
        ))}
      </div>
    </section>
  );
}

function Specials({ products, onAdd }) {
  const specialProducts = products.filter((product) => specials.includes(product.name));

  return (
    <section id="highlight" className="section specials-section">
      <div className="section-heading">
        <p className="eyebrow">Highlight</p>
        <h2>Fresh highlights from the counter.</h2>
      </div>
      <div className="special-grid">
        {specialProducts.map((product) => (
          <div className="special-card" key={product.name}>
            <ProductImage name={product.name} image={product.image} />
            <div>
              <h3>{product.name}</h3>
              <p>{product.price}</p>
              <button onClick={() => onAdd(product.name)}>Add to Cart</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Offers() {
  return (
    <section id="offers" className="section offers-section">
      <div className="section-heading">
        <p className="eyebrow">Festival offers</p>
        <h2>Celebrate with generous boxes and fresh flavors.</h2>
      </div>
      <div className="offer-grid">
        {offers.map(([title, text]) => (
          <article className="offer-card" key={title}>
            <Icon>%</Icon>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function WhyChooseUs() {
  return (
    <section className="section why-section">
      <div className="section-heading">
        <p className="eyebrow">Why choose us</p>
        <h2>Reliable quality from kitchen to counter.</h2>
      </div>
      <div className="reason-grid">
        {reasons.map(([title, text], index) => (
          <article className="reason-card" key={title}>
            <Icon>{index + 1}</Icon>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Reviews() {
  return (
    <section className="section reviews-section">
      <div className="section-heading">
        <p className="eyebrow">Customer reviews</p>
        <h2>Local favorites, shared with love.</h2>
      </div>
      <div className="review-grid">
        {reviews.map(([name, text]) => (
          <article className="review-card" key={name}>
            <div className="stars" aria-label="5 star review">★★★★★</div>
            <p>"{text}"</p>
            <strong>{name}</strong>
          </article>
        ))}
      </div>
    </section>
  );
}

function Gallery() {
  return (
    <section id="gallery" className="section gallery-section">
      <div className="section-heading">
        <p className="eyebrow">Gallery</p>
        <h2>A glimpse of our counter and celebration packs.</h2>
      </div>
      <div className="gallery-grid">
        {gallery.map(([label, image]) => (
          <figure className="gallery-item" key={label}>
            <img src={image} alt={label} loading="lazy" />
            <figcaption>{label}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function CartPage({ cartItems, onNavigate, onUpdateQuantity, onRemoveItem, onClearCart, onSubmitOrder }) {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryLocation, setDeliveryLocation] = useState('');
  const [notes, setNotes] = useState('');
  const [orderStatus, setOrderStatus] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const orderText = cartItems
    .map((item) => `${item.name} x ${item.quantity}`)
    .join(', ');
  const whatsappText = encodeURIComponent(`Hello Nathan Sweets, I want to order: ${orderText || 'fresh sweets'}`);

  const submitOrder = async (event) => {
    event.preventDefault();
    setOrderStatus(null);

    if (!customerName.trim() || !deliveryLocation.trim()) {
      setOrderStatus({
        type: 'error',
        message: 'Name and delivery location are required.',
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const data = await onSubmitOrder({
        customer_name: customerName.trim(),
        customer_phone: customerPhone.trim(),
        delivery_location: deliveryLocation.trim(),
        notes: notes.trim(),
        items: cartItems,
      });
      const savedOrder = data.order;
      const alertText = [
        'Order saved successfully!',
        `Name: ${savedOrder.customer_name}`,
        `Items: ${savedOrder.items.map((item) => `${item.product_name} x ${item.quantity}`).join(', ')}`,
        `Location: ${savedOrder.delivery_location}`,
        data.email_sent ? 'Email sent to owner.' : 'Order saved and PDF created. Email needs Gmail SMTP setup.',
      ].join('\n');
      window.alert(alertText);
      setOrderStatus({
        type: data.email_sent ? 'success' : 'warning',
        message: data.email_sent
          ? `Order #${savedOrder.id} saved. PDF emailed to owner.`
          : `Order #${savedOrder.id} saved and PDF created. Email is pending SMTP setup.`,
        pdfUrl: savedOrder.pdf_url,
      });
      setCustomerName('');
      setCustomerPhone('');
      setDeliveryLocation('');
      setNotes('');
    } catch (error) {
      setOrderStatus({
        type: 'error',
        message: 'Unable to save order. Please try again.',
      });
      console.error('Unable to submit order', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="page-shell">
      <section className="cart-page">
        <div className="page-heading">
          <p className="eyebrow">Your cart</p>
          <h1>Review your sweet box.</h1>
          <p>Add more items, adjust quantity, then send the order through WhatsApp.</p>
        </div>

        {cartItems.length === 0 ? (
          <div className="empty-state">
            <h2>Your cart is empty.</h2>
            <p>Choose fresh sweets or snacks from the menu and add them here.</p>
            <button className="btn primary" onClick={() => onNavigate('sweets')}>View Menu</button>
          </div>
        ) : (
          <div className="cart-layout">
            <div className="cart-list">
              {cartItems.map((item) => (
                <article className="cart-item" key={item.name}>
                  <img src={item.image} alt={item.name} />
                  <div>
                    <span className="category-tag">{item.category}</span>
                    <h3>{item.name}</h3>
                    <p>{item.price}</p>
                  </div>
                  <div className="quantity-control" aria-label={`${item.name} quantity`}>
                    <button onClick={() => onUpdateQuantity(item.name, -1)}>-</button>
                    <strong>{item.quantity}</strong>
                    <button onClick={() => onUpdateQuantity(item.name, 1)}>+</button>
                  </div>
                  <button className="text-button" onClick={() => onRemoveItem(item.name)}>Remove</button>
                </article>
              ))}
            </div>

            <aside className="cart-summary">
              <h2>Order Summary</h2>
              <p><strong>{cartItems.reduce((total, item) => total + item.quantity, 0)}</strong> items selected</p>
              <p>Final price will be confirmed by shop based on quantity and availability.</p>
              <form className="checkout-form" onSubmit={submitOrder}>
                <label>
                  Customer Name
                  <input value={customerName} onChange={(event) => setCustomerName(event.target.value)} placeholder="Enter name" />
                </label>
                <label>
                  Phone Number
                  <input value={customerPhone} onChange={(event) => setCustomerPhone(event.target.value)} placeholder="Enter phone number" />
                </label>
                <label>
                  Delivery Location
                  <textarea value={deliveryLocation} onChange={(event) => setDeliveryLocation(event.target.value)} placeholder="Enter delivery address or pickup location" />
                </label>
                <label>
                  Notes
                  <textarea value={notes} onChange={(event) => setNotes(event.target.value)} placeholder="Any special request" />
                </label>
                {orderStatus && (
                  <div className={`order-status ${orderStatus.type}`}>
                    <span>{orderStatus.message}</span>
                    {orderStatus.pdfUrl && <a href={orderStatus.pdfUrl}>Download PDF</a>}
                  </div>
                )}
                <button className="btn primary" type="submit" disabled={isSubmitting}>
                  {isSubmitting ? 'Saving Order...' : 'Save Order & Send Email'}
                </button>
              </form>
              <a className="btn whatsapp" href={`https://wa.me/919894935114?text=${whatsappText}`} target="_blank" rel="noreferrer">
                Send WhatsApp Order
              </a>
              <button className="btn secondary-light" onClick={onClearCart}>Clear Cart</button>
              <button className="btn outline-dark" onClick={() => onNavigate('sweets')}>Continue Shopping</button>
            </aside>
          </div>
        )}
      </section>
    </main>
  );
}

function AdminPage({ cartItems, products, onNavigate, onAddProduct, onUpdateProduct, onRemoveProduct }) {
  const [passcode, setPasscode] = useState('');
  const [isAdmin, setIsAdmin] = useState(false);
  const [error, setError] = useState('');
  const [newProduct, setNewProduct] = useState({
    name: '',
    category: 'Sweets',
    price: '',
    description: '',
    image: '/assets/nathan-logo.png',
  });

  const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);

  const login = (event) => {
    event.preventDefault();
    if (passcode === ownerPasscode) {
      setIsAdmin(true);
      setError('');
      return;
    }
    setError('Wrong passcode. Owner access only.');
  };

  const updateNewProduct = (field, value) => {
    setNewProduct((product) => ({ ...product, [field]: value }));
  };

  const submitNewProduct = (event) => {
    event.preventDefault();
    if (!newProduct.name.trim() || !newProduct.price.trim()) {
      setError('Item name and cost are required.');
      return;
    }

    onAddProduct({
      ...newProduct,
      name: newProduct.name.trim(),
      price: newProduct.price.trim(),
      description: newProduct.description.trim() || 'Freshly prepared at Nathan Sweets.',
      image: newProduct.image.trim() || '/assets/nathan-logo.png',
    });
    setNewProduct({
      name: '',
      category: 'Sweets',
      price: '',
      description: '',
      image: '/assets/nathan-logo.png',
    });
    setError('');
  };

  return (
    <main className="page-shell admin-shell">
      <section className="admin-page">
        <div className="page-heading">
          <p className="eyebrow">Owner access</p>
          <h1>Nathan Sweets Admin</h1>
          <p>Private owner view for checking cart demand and menu items.</p>
        </div>

        {!isAdmin ? (
          <form className="admin-login" onSubmit={login}>
            <label>
              Owner Passcode
              <input
                type="password"
                value={passcode}
                onChange={(event) => setPasscode(event.target.value)}
                placeholder="Enter passcode"
              />
            </label>
            {error && <p className="form-error">{error}</p>}
            <button className="btn primary" type="submit">Open Admin Page</button>
            <button className="btn outline-dark" type="button" onClick={() => onNavigate('home')}>Back to Website</button>
          </form>
        ) : (
          <>
            <div className="admin-actions">
              <article>
                <span>Cart Items</span>
                <strong>{totalItems}</strong>
              </article>
              <article>
                <span>Menu Products</span>
                <strong>{products.length}</strong>
              </article>
              <button className="btn primary" onClick={() => onNavigate('cart')}>View Customer Cart</button>
              <button className="btn outline-dark" onClick={() => onNavigate('home')}>Back to Website</button>
            </div>

            <form className="admin-editor" onSubmit={submitNewProduct}>
              <div className="editor-heading">
                <h2>Add New Menu Item</h2>
                <p>Owner can add sweets or snacks with cost manually.</p>
              </div>
              <label>
                Item Name
                <input value={newProduct.name} onChange={(event) => updateNewProduct('name', event.target.value)} placeholder="Example: Badusha" />
              </label>
              <label>
                Category
                <select value={newProduct.category} onChange={(event) => updateNewProduct('category', event.target.value)}>
                  <option value="Sweets">Sweets</option>
                  <option value="Snacks">Snacks</option>
                </select>
              </label>
              <label>
                Cost
                <input value={newProduct.price} onChange={(event) => updateNewProduct('price', event.target.value)} placeholder="Example: Rs. 320/kg" />
              </label>
              <label>
                Image Path or URL
                <input value={newProduct.image} onChange={(event) => updateNewProduct('image', event.target.value)} placeholder="/assets/products/laddu.png" />
              </label>
              <label className="wide-field">
                Description
                <textarea value={newProduct.description} onChange={(event) => updateNewProduct('description', event.target.value)} placeholder="Short menu description" />
              </label>
              {error && <p className="form-error wide-field">{error}</p>}
              <button className="btn primary" type="submit">Add Item</button>
            </form>

            <div className="admin-grid">
              {products.map((product) => (
                <article className="admin-product" key={product.name}>
                  <img src={product.image} alt={product.name} />
                  <div>
                    <h3>{product.name}</h3>
                    <label>
                      Cost
                      <input value={product.price} onChange={(event) => onUpdateProduct(product.name, 'price', event.target.value)} />
                    </label>
                    <label>
                      Category
                      <select value={product.category} onChange={(event) => onUpdateProduct(product.name, 'category', event.target.value)}>
                        <option value="Sweets">Sweets</option>
                        <option value="Snacks">Snacks</option>
                      </select>
                    </label>
                    <label>
                      Description
                      <textarea value={product.description} onChange={(event) => onUpdateProduct(product.name, 'description', event.target.value)} />
                    </label>
                    <button className="text-button" onClick={() => onRemoveProduct(product.name)}>Remove Item</button>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}
      </section>
    </main>
  );
}

function Contact() {
  return (
    <section id="contact" className="section contact-section">
      <div className="contact-details">
        <p className="eyebrow">Contact</p>
        <h2>Visit Nathan Sweets in Dindigul.</h2>
        <ul>
          <li><strong>Address</strong><span>Nathan Sweets, {shopAddress}</span></li>
          <li><strong>Phone</strong><span>+91 9894935114</span></li>
          <li><strong>Hours</strong><span>Mon - Sun, 9:00 AM - 10:00 PM</span></li>
        </ul>
        <a className="btn whatsapp" href="https://wa.me/919894935114" target="_blank" rel="noreferrer">
          WhatsApp Order
        </a>
        <a className="btn location-btn" href={googleMapsLink} target="_blank" rel="noreferrer">
          View Location
        </a>
      </div>
      <a className="map-placeholder" href={googleMapsLink} target="_blank" rel="noreferrer" aria-label="Open Nathan Sweets location in Google Maps">
        <img src="/assets/nathan-shop-photo.png" alt="Nathan Sweets sweet shop storefront" loading="lazy" />
        <div className="map-content">
          <span>Google Maps Location</span>
          <strong>Nathan Sweets</strong>
          <p>{shopAddress}</p>
          <span className="road-map-link">Open Google Road Map</span>
        </div>
      </a>
    </section>
  );
}

function Footer({ onNavigate }) {
  return (
    <footer className="footer">
      <div>
        <a href="#home" className="brand footer-brand">
          <LogoMark />
          <span>
            <strong>Nathan Sweets</strong>
            <small>Fresh sweets every day</small>
          </span>
        </a>
        <p>Traditional Indian sweets and snacks with a premium, hygienic shopping experience.</p>
      </div>
      <div>
        <h3>Quick Links</h3>
        {navLinks.map((link) => {
          const page = pageFromLink(link);
          return (
            <a
              key={link}
              href={`#${page}`}
              onClick={(event) => {
                event.preventDefault();
                onNavigate(page);
              }}
            >
              {link}
            </a>
          );
        })}
      </div>
      <div>
        <h3>Contact</h3>
        <p>{shopAddress}</p>
        <p>+91 98949 35114</p>
        <button className="owner-button" onClick={() => onNavigate('admin')}>Owner Login</button>
        <div className="socials" aria-label="Social media links">
          <a href="#home" aria-label="Instagram">IG</a>
          <a href="#home" aria-label="Facebook">FB</a>
          <a href="#home" aria-label="YouTube">YT</a>
        </div>
      </div>
    </footer>
  );
}

function ScrollTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <button className={visible ? 'scroll-top visible' : 'scroll-top'} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Scroll to top">
      ↑
    </button>
  );
}

function WebsitePage({ currentPage, products, onAdd, onNavigate }) {
  switch (currentPage) {
    case 'about':
      return (
        <main>
          <About />
          <WhyChooseUs />
          <Reviews />
        </main>
      );
    case 'sweets':
      return (
        <main>
          <Products products={products} onAdd={onAdd} />
        </main>
      );
    case 'highlight':
      return (
        <main>
          <Specials products={products} onAdd={onAdd} />
        </main>
      );
    case 'offers':
      return (
        <main>
          <Offers />
        </main>
      );
    case 'gallery':
      return (
        <main>
          <Gallery />
        </main>
      );
    case 'contact':
      return (
        <main>
          <Contact />
        </main>
      );
    case 'home':
    default:
      return (
        <main>
          <Hero onNavigate={onNavigate} />
        </main>
      );
  }
}

function App() {
  const [products, setProducts] = useState(initialProducts);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(getPageFromHash);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 650);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const syncPageFromUrl = () => setCurrentPage(getPageFromHash());
    window.addEventListener('hashchange', syncPageFromUrl);
    window.addEventListener('popstate', syncPageFromUrl);
    return () => {
      window.removeEventListener('hashchange', syncPageFromUrl);
      window.removeEventListener('popstate', syncPageFromUrl);
    };
  }, []);

  useEffect(() => {
    fetch('/api/cart/')
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Request failed: ${response.status}`);
        }
        return response.json();
      })
      .then((data) => {
        setCart((data.items || []).map((item) => ({
          name: item.product_name,
          quantity: item.quantity,
        })));
      })
      .catch((error) => {
        console.error('Unable to load cart from database', error);
      });
  }, []);

  const cartItems = cart
    .map((item) => {
      const product = products.find((productItem) => productItem.name === item.name);
      return product ? { ...product, quantity: item.quantity } : null;
    })
    .filter(Boolean);

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  const navigate = (page) => {
    setCurrentPage(page);
    window.history.pushState(null, '', `#${page}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const addToCart = (name) => {
    const product = products.find((productItem) => productItem.name === name);

    setCart((items) => {
      const existingItem = items.find((item) => item.name === name);
      if (existingItem) {
        return items.map((item) => (
          item.name === name ? { ...item, quantity: item.quantity + 1 } : item
        ));
      }
      return [...items, { name, quantity: 1 }];
    });

    if (product) {
      postJson('/api/cart/add/', {
        product_name: product.name,
        category: product.category,
        image: product.image,
        price: product.price,
        description: product.description,
      }).catch((error) => {
        console.error('Unable to add cart item to database', error);
      });
    }
  };

  const updateCartQuantity = (name, change) => {
    setCart((items) => (
      items
        .map((item) => (
          item.name === name ? { ...item, quantity: item.quantity + change } : item
        ))
        .filter((item) => item.quantity > 0)
    ));

    postJson('/api/cart/update/', {
      product_name: name,
      delta: change,
    }).catch((error) => {
      console.error('Unable to update cart item in database', error);
    });
  };

  const removeCartItem = (name) => {
    setCart((items) => items.filter((item) => item.name !== name));

    postJson('/api/cart/remove/', {
      product_name: name,
    }).catch((error) => {
      console.error('Unable to remove cart item from database', error);
    });
  };

  const clearCart = () => {
    setCart([]);

    postJson('/api/cart/clear/').catch((error) => {
      console.error('Unable to clear cart database', error);
    });
  };

  const submitOrder = async (orderData) => {
    const data = await postJson('/api/orders/submit/', orderData);
    setCart([]);
    return data;
  };

  const addProduct = (product) => {
    setProducts((items) => {
      const exists = items.some((item) => item.name.toLowerCase() === product.name.toLowerCase());
      if (exists) {
        return items.map((item) => (
          item.name.toLowerCase() === product.name.toLowerCase() ? { ...item, ...product, name: item.name } : item
        ));
      }
      return [...items, product];
    });
  };

  const updateProduct = (name, field, value) => {
    setProducts((items) => items.map((item) => (
      item.name === name ? { ...item, [field]: value } : item
    )));
  };

  const removeProduct = (name) => {
    setProducts((items) => items.filter((item) => item.name !== name));
    removeCartItem(name);
  };

  return (
    <>
      {loading && (
        <div className="loader" role="status" aria-label="Loading Nathan Sweets">
          <LogoMark className="loader-logo" />
          <span>Nathan Sweets</span>
        </div>
      )}
      <Header cartCount={cartCount} currentPage={currentPage} onNavigate={navigate} />
      {['home', 'about', 'sweets', 'highlight', 'offers', 'gallery', 'contact'].includes(currentPage) && (
        <WebsitePage
          currentPage={currentPage}
          products={products}
          onAdd={addToCart}
          onNavigate={navigate}
        />
      )}
      {currentPage === 'cart' && (
        <CartPage
          cartItems={cartItems}
          onNavigate={navigate}
          onUpdateQuantity={updateCartQuantity}
          onRemoveItem={removeCartItem}
          onClearCart={clearCart}
          onSubmitOrder={submitOrder}
        />
      )}
      {currentPage === 'admin' && (
        <AdminPage
          cartItems={cartItems}
          products={products}
          onNavigate={navigate}
          onAddProduct={addProduct}
          onUpdateProduct={updateProduct}
          onRemoveProduct={removeProduct}
        />
      )}
      <Footer onNavigate={navigate} />
      <ScrollTop />
    </>
  );
}

export default App;
