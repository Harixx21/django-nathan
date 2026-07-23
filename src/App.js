import { useEffect, useMemo, useState } from 'react';
import './App.css';

const navLinks = ['Home', 'About Us', 'Our Sweets', 'Gallery', 'Contact'];
const pageFromLink = (link) => ({
  Home: 'home',
  'About Us': 'about',
  'Our Sweets': 'sweets',
  Gallery: 'gallery',
  Contact: 'contact',
}[link] || link.toLowerCase());
const appPages = ['home', 'about', 'sweets', 'highlight', 'offers', 'gallery', 'contact', 'cart', 'admin', 'auth', 'customer'];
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
const adminPasscode = '1234';
const shopAddress = 'Nagal Nagar, South, Dindigul-624001, Tamil Nadu';
const customerStorageKey = 'nathanCustomers';
const currentCustomerKey = 'nathanCurrentCustomer';

const phonePattern = /^[6-9]\d{9}$/;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const readStoredJson = (key, fallback) => {
  try {
    return JSON.parse(window.localStorage.getItem(key)) || fallback;
  } catch (error) {
    return fallback;
  }
};

const postJson = async (url, data = {}) => {
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });
  const payload = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(payload.error || `Request failed: ${response.status}`);
  }

  return payload;
};

function Icon({ children }) {
  const icons = {
    Bag: '🛍',
    Cart: '🛒',
    Ord: '📦',
    Pin: '📍',
    OK: '✓',
    Grid: '▦',
    Box: '▣',
    User: '👤',
    Tag: '🏷',
    Shop: '⌂',
    Search: '⌕',
    Heart: '♡',
    Sweet: '◉',
    Snack: '△',
    Cake: '▤',
    Gift: '🎁',
    Truck: '🚚',
    Out: '↪',
    Rs: '₹',
    Love: '♥',
    Img: '▧',
    Set: '⚙',
    i: 'i',
    '!': '!',
    '%': '%',
  };
  const label = String(children);
  return <span className="icon" aria-hidden="true">{icons[label] || label}</span>;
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

function Header({ cartCount, currentPage, customer, onNavigate, onOrderNow, onLogout }) {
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
          href="#auth"
          className="btn nav-order"
          onClick={(event) => {
            event.preventDefault();
            onOrderNow();
            closeMenu();
          }}
        >
          Order Now
        </a>
        {customer && (
          <a
            className={currentPage === 'customer' ? 'active' : ''}
            href="#customer"
            onClick={(event) => {
              event.preventDefault();
              goToPage('customer');
            }}
          >
            My Panel
          </a>
        )}
      </nav>

      {customer && (
        <button className="customer-pill" onClick={onLogout} aria-label="Logout customer">
          <span>{customer.name.charAt(0).toUpperCase()}</span>
          Logout
        </button>
      )}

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

function Hero({ onNavigate, onOrderNow }) {
  const specialtyItems = [
    ['Sweets', '/assets/products/mysore-pak.png'],
    ['Snacks', '/assets/products/mixture.png'],
    ['Premium Kaju Katli', '/assets/products/kaju-katli.png'],
    ['Gift Packs', '/assets/nathan-hero.png'],
  ];

  return (
    <>
      <section id="home" className="hero">
        <div className="hero-bg" />
        <div className="hero-content">
          <p className="eyebrow">Dindigul's fresh sweet counter</p>
          <h1>Welcome to Nathan Sweets</h1>
          <p>Fresh traditional Indian sweets, crunchy snacks, and celebration packs made every day.</p>
          <div className="hero-actions">
            <a className="btn primary" href="#sweets" onClick={(event) => {
              event.preventDefault();
              onNavigate('sweets');
            }}>Explore Sweets</a>
            <a className="btn secondary" href="#auth" onClick={(event) => {
              event.preventDefault();
              onOrderNow();
            }}>Order Now</a>
          </div>
        </div>
      </section>
      <section className="home-specialties" aria-label="Our specialties">
        <h2>Our Specialties</h2>
        <div>
          {specialtyItems.map(([title, icon]) => (
            <button key={title} onClick={() => onNavigate(title === 'Gift Packs' ? 'offers' : 'sweets')}>
              <img src={icon} alt={title} />
              <span>{title}</span>
            </button>
          ))}
        </div>
      </section>
    </>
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

function CartPage({ cartItems, customer, onNavigate, onUpdateQuantity, onRemoveItem, onClearCart, onSubmitOrder, notify }) {
  const [customerName, setCustomerName] = useState(customer?.name || '');
  const [customerPhone, setCustomerPhone] = useState(customer?.phone || '');
  const [deliveryLocation, setDeliveryLocation] = useState('');
  const [notes, setNotes] = useState('');
  const [orderStatus, setOrderStatus] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const orderText = cartItems
    .map((item) => `${item.name} x ${item.quantity}`)
    .join(', ');
  const whatsappText = encodeURIComponent(`Hello Nathan Sweets, I want to order: ${orderText || 'fresh sweets'}`);

  useEffect(() => {
    if (customer) {
      setCustomerName(customer.name);
      setCustomerPhone(customer.phone);
      if (!deliveryLocation) {
        setDeliveryLocation(customer.address || '');
      }
    }
  }, [customer, deliveryLocation]);

  const submitOrder = async (event) => {
    event.preventDefault();
    setOrderStatus(null);

    if (!customerName.trim() || !deliveryLocation.trim()) {
      setOrderStatus({
        type: 'error',
        message: 'Name and delivery location are required.',
      });
      notify('Missing details', 'Please enter customer name and delivery location.', 'error');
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
      setOrderStatus({
        type: data.email_sent ? 'success' : 'warning',
        message: data.email_sent
          ? `Order #${savedOrder.id} saved. PDF emailed to admin.`
          : `Order #${savedOrder.id} saved and PDF created. Email is pending SMTP setup.`,
        pdfUrl: savedOrder.pdf_url,
      });
      notify(
        'Order placed',
        data.email_sent ? `Order #${savedOrder.id} saved and emailed to admin.` : `Order #${savedOrder.id} saved. PDF is ready.`,
        data.email_sent ? 'success' : 'warning'
      );
      setCustomerName('');
      setCustomerPhone('');
      setDeliveryLocation('');
      setNotes('');
    } catch (error) {
      setOrderStatus({
        type: 'error',
        message: 'Unable to save order. Please try again.',
      });
      notify('Order failed', 'Unable to save order. Please try again.', 'error');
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

function ToastViewport({ toasts, onDismiss }) {
  return (
    <div className="toast-stack" aria-live="polite" aria-atomic="true">
      {toasts.map((toast) => (
        <article className={`toast-card ${toast.type}`} key={toast.id}>
          <Icon>{toast.type === 'success' ? 'OK' : toast.type === 'error' ? '!' : 'i'}</Icon>
          <div>
            <strong>{toast.title}</strong>
            <span>{toast.message}</span>
          </div>
          <button onClick={() => onDismiss(toast.id)} aria-label="Close alert">x</button>
        </article>
      ))}
    </div>
  );
}

function AuthPage({ customers, onNavigate, onSignup, onLogin, notify }) {
  const [mode, setMode] = useState('login');
  const [otpStep, setOtpStep] = useState(false);
  const [enteredOtp, setEnteredOtp] = useState('');
  const [pendingCustomer, setPendingCustomer] = useState(null);
  const [isSendingOtp, setIsSendingOtp] = useState(false);
  const [isVerifyingOtp, setIsVerifyingOtp] = useState(false);
  const [signup, setSignup] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
  });
  const [login, setLogin] = useState({
    email: '',
  });
  const [errors, setErrors] = useState({});

  const updateSignup = (field, value) => {
    setSignup((form) => ({ ...form, [field]: value }));
    setErrors((current) => ({ ...current, [field]: '' }));
  };

  const updateLogin = (field, value) => {
    setLogin((form) => ({ ...form, [field]: value }));
    setErrors((current) => ({ ...current, [field]: '' }));
  };

  const validateSignup = () => {
    const nextErrors = {};
    if (signup.name.trim().length < 3) {
      nextErrors.name = 'Name must be at least 3 characters.';
    }
    if (!emailPattern.test(signup.email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (!phonePattern.test(signup.phone.trim())) {
      nextErrors.phone = 'Enter a valid 10 digit Indian mobile number.';
    }
    if (signup.address.trim().length < 8) {
      nextErrors.address = 'Enter a clear delivery address.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const validateLogin = () => {
    const nextErrors = {};
    if (!emailPattern.test(login.email.trim())) {
      nextErrors.loginEmail = 'Enter your registered email address.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const sendOtp = async ({ phone, email }) => {
    if (isSendingOtp) {
      return false;
    }
    setIsSendingOtp(true);
    try {
      const data = await postJson('/api/auth/send-otp/', { phone, email });
      setEnteredOtp('');
      setOtpStep(true);
      const destination = data.delivery_channel === 'email'
        ? email
        : `+91 ${phone}`;
      notify('OTP sent', `OTP sent to ${destination}. Please check and enter it here.`, 'success');
      return true;
    } catch (error) {
      notify('OTP failed', error.message || 'Unable to send OTP. Please try again.', 'error');
      console.error('Unable to send OTP', error);
      return false;
    } finally {
      setIsSendingOtp(false);
    }
  };

  const submitSignup = async (event) => {
    event.preventDefault();
    if (isSendingOtp) {
      return;
    }
    if (!validateSignup()) {
      notify('Check signup details', 'Some fields need correction before creating your account.', 'error');
      return;
    }
    const customerData = {
      name: signup.name.trim(),
      email: signup.email.trim().toLowerCase(),
      phone: signup.phone.trim(),
      address: signup.address.trim(),
      orders: [],
    };
    const otpSent = await sendOtp({
      phone: customerData.phone,
      email: customerData.email,
    });
    if (otpSent) {
      setPendingCustomer(customerData);
    }
  };

  const submitLogin = async (event) => {
    event.preventDefault();
    if (isSendingOtp) {
      return;
    }
    if (!validateLogin()) {
      notify('Check login details', 'Please enter a valid registered email address.', 'error');
      return;
    }
    const email = login.email.trim().toLowerCase();
    const matchedCustomer = customers.find((item) => item.email === email);
    if (!matchedCustomer) {
      notify('Login failed', 'No customer account found for this email address.', 'error');
      return;
    }
    const otpSent = await sendOtp({
      phone: matchedCustomer.phone,
      email: matchedCustomer.email,
    });
    if (otpSent) {
      setPendingCustomer({
        email: matchedCustomer.email,
        phone: matchedCustomer.phone,
      });
    }
  };

  const verifyOtp = async (event) => {
    event.preventDefault();
    if (isVerifyingOtp) {
      return;
    }
    setIsVerifyingOtp(true);
    try {
      await postJson('/api/auth/verify-otp/', {
        phone: pendingCustomer.phone,
        otp: enteredOtp.trim(),
      });
    } catch (error) {
      setErrors({ otp: 'Invalid or expired OTP. Please try again.' });
      notify('Invalid OTP', 'The OTP is incorrect or expired.', 'error');
      console.error('Unable to verify OTP', error);
      return;
    } finally {
      setIsVerifyingOtp(false);
    }

    if (mode === 'signup') {
      onSignup(pendingCustomer);
    } else {
      onLogin(pendingCustomer.email);
    }
    setOtpStep(false);
    setPendingCustomer(null);
  };

  return (
    <main className="page-shell auth-shell">
      <section className="auth-page">
        <div className="auth-visual">
          <LogoMark />
          <p className="eyebrow">Customer access</p>
          <h1>Order fresh sweets with your own customer panel.</h1>
          <p>Sign up once, keep your contact details ready, track selected items, and place faster orders.</p>
          <div className="auth-benefits">
            <span>Fast checkout</span>
            <span>Saved profile</span>
            <span>Order history</span>
          </div>
        </div>

        <div className="auth-card">
          <div className="auth-card-header">
            <LogoMark />
            <div>
              <p className="eyebrow">Nathan Sweets</p>
              <h2>{mode === 'login' ? 'Customer Login' : 'Create Account'}</h2>
              <span>{mode === 'login' ? 'Login to continue your sweet order.' : 'Register once for faster checkout.'}</span>
            </div>
          </div>

          <div className="auth-tabs" role="tablist" aria-label="Customer authentication">
            <button className={mode === 'login' ? 'active' : ''} onClick={() => {
              setMode('login');
              setErrors({});
            }}>
              Login
            </button>
            <button className={mode === 'signup' ? 'active' : ''} onClick={() => {
              setMode('signup');
              setErrors({});
            }}>
              Sign Up
            </button>
          </div>

          {otpStep ? (
            <form className="auth-form otp-form" onSubmit={verifyOtp}>
              <div className="wide-field otp-box">
                <Icon>OK</Icon>
                <h3>Verify OTP</h3>
                <p>Enter the 6 digit OTP sent to your registered contact.</p>
              </div>
              <label className="wide-field">
                OTP Code
                <input value={enteredOtp} onChange={(event) => {
                  setEnteredOtp(event.target.value.replace(/\D/g, '').slice(0, 6));
                  setErrors((current) => ({ ...current, otp: '' }));
                }} placeholder="Enter 6 digit OTP" />
                {errors.otp && <span>{errors.otp}</span>}
              </label>
              <button className="btn primary wide-field" type="submit" disabled={isVerifyingOtp}>
                {isVerifyingOtp ? 'Verifying...' : 'Verify & Continue'}
              </button>
              <button className="btn secondary-light wide-field" type="button" disabled={isVerifyingOtp} onClick={() => {
                setOtpStep(false);
                setPendingCustomer(null);
              }}>Change Mobile Number</button>
            </form>
          ) : mode === 'signup' ? (
            <form className="auth-form" onSubmit={submitSignup}>
              <label>
                Full Name
                <input value={signup.name} onChange={(event) => updateSignup('name', event.target.value)} placeholder="Enter your name" />
                {errors.name && <span>{errors.name}</span>}
              </label>
              <label>
                Email
                <input value={signup.email} onChange={(event) => updateSignup('email', event.target.value)} placeholder="you@example.com" />
                {errors.email && <span>{errors.email}</span>}
              </label>
              <label>
                Mobile Number
                <input value={signup.phone} onChange={(event) => updateSignup('phone', event.target.value)} placeholder="9876543210" />
                {errors.phone && <span>{errors.phone}</span>}
              </label>
              <label className="wide-field">
                Delivery Address
                <textarea value={signup.address} onChange={(event) => updateSignup('address', event.target.value)} placeholder="Door no, street, area, city" />
                {errors.address && <span>{errors.address}</span>}
              </label>
              <button className="btn primary wide-field" type="submit" disabled={isSendingOtp}>
                {isSendingOtp ? 'Sending OTP...' : 'Create Customer Account'}
              </button>
            </form>
          ) : (
            <form className="auth-form" onSubmit={submitLogin}>
              <label className="wide-field">
                Email
                <input value={login.email} onChange={(event) => updateLogin('email', event.target.value)} placeholder="Registered email address" />
                {errors.loginEmail && <span>{errors.loginEmail}</span>}
              </label>
              <button className="btn primary wide-field" type="submit" disabled={isSendingOtp}>
                {isSendingOtp ? 'Sending OTP...' : 'Send OTP'}
              </button>
              <button className="btn secondary-light wide-field" type="button" onClick={() => onNavigate('home')}>Back to Website</button>
            </form>
          )}
        </div>
      </section>
    </main>
  );
}


function CustomerPanel({ customer, cartItems, onNavigate, onLogout }) {
  const totalQuantity = cartItems.reduce((total, item) => total + item.quantity, 0);
  const orders = customer?.orders || [];

  return (
    <main className="simple-customer-shell">
      <section className="simple-customer-panel">
        <aside className="simple-customer-profile">
          <LogoMark />
          <div className="customer-avatar">{customer.name.charAt(0).toUpperCase()}</div>
          <h1>{customer.name}</h1>
          <p>{customer.phone}</p>
          <button className="btn primary" onClick={() => onNavigate('sweets')}>Browse Sweets</button>
          <button className="btn secondary-light" onClick={() => onNavigate('cart')}>Open Cart</button>
          <button className="btn outline-dark" onClick={onLogout}>Logout</button>
        </aside>

        <div className="simple-customer-main">
          <div className="simple-panel-heading">
            <p className="eyebrow">Customer panel</p>
            <h1>Welcome back, {customer.name}</h1>
            <p>Your profile, cart, and orders are shown here.</p>
          </div>

          <div className="simple-customer-stats">
            <article>
              <Icon>Cart</Icon>
              <span>Cart Items</span>
              <strong>{totalQuantity}</strong>
            </article>
            <article>
              <Icon>Ord</Icon>
              <span>Orders</span>
              <strong>{orders.length}</strong>
            </article>
            <article>
              <Icon>Pin</Icon>
              <span>Delivery</span>
              <strong>Saved</strong>
            </article>
          </div>

          <div className="simple-customer-grid">
            <section>
              <div className="panel-title-row">
                <h2>Delivery Details</h2>
              </div>
              <div className="profile-list">
                <p><strong>Name</strong><span>{customer.name}</span></p>
                <p><strong>Phone</strong><span>{customer.phone}</span></p>
                <p><strong>Address</strong><span>{customer.address}</span></p>
              </div>
            </section>

            <section>
              <div className="panel-title-row">
                <h2>Current Cart</h2>
                <button onClick={() => onNavigate('cart')}>Checkout</button>
              </div>
              {cartItems.length ? (
                <div className="simple-cart-list">
                  {cartItems.map((item) => (
                    <article key={item.name}>
                      <img src={item.image} alt={item.name} />
                      <div>
                        <strong>{item.name}</strong>
                        <span>{item.price}</span>
                      </div>
                      <b>x{item.quantity}</b>
                    </article>
                  ))}
                </div>
              ) : (
                <p className="admin-empty">Your cart is empty.</p>
              )}
            </section>
          </div>

          <section className="simple-orders-box">
            <div className="panel-title-row">
              <h2>Order History</h2>
            </div>
            {orders.length ? (
              <div className="simple-order-list">
                {orders.map((order) => (
                  <article key={order.id}>
                    <strong>Order #{order.id}</strong>
                    <span>{order.items.map((item) => `${item.product_name} x ${item.quantity}`).join(', ')}</span>
                    <a href={order.pdf_url}>PDF</a>
                  </article>
                ))}
              </div>
            ) : (
              <p className="admin-empty">No orders yet.</p>
            )}
          </section>
        </div>
      </section>
    </main>
  );
}

function AdminPage({ cartItems, products, onNavigate, onAddProduct, onUpdateProduct, onRemoveProduct }) {
  const [passcode, setPasscode] = useState('');
  const [isAdmin, setIsAdmin] = useState(false);
  const [activeAdminPage, setActiveAdminPage] = useState('dashboard');
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState('');
  const [newProduct, setNewProduct] = useState({
    name: '',
    category: 'Sweets',
    price: '',
    description: '',
    image: '/assets/nathan-logo.png',
  });

  const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);
  const parsePriceValue = (price) => {
    const match = String(price || '').match(/\d[\d,]*/);
    return match ? Number(match[0].replace(/,/g, '')) : 0;
  };
  const orderTotal = (order) => order.items.reduce((total, item) => total + (parsePriceValue(item.price) * item.quantity), 0);
  const totalRevenue = orders.reduce((total, order) => total + orderTotal(order), 0);
  const totalCustomers = new Set(orders.map((order) => order.customer_phone || order.customer_name)).size;
  const categoryCounts = products.reduce((counts, product) => {
    counts[product.category] = (counts[product.category] || 0) + 1;
    return counts;
  }, {});
  const topProducts = Object.values(
    orders.flatMap((order) => order.items).reduce((items, item) => {
      const name = item.product_name;
      const product = products.find((productItem) => productItem.name === name);
      items[name] = items[name] || {
        name,
        category: item.category,
        quantity: 0,
        image: product?.image || '/assets/nathan-logo.png',
      };
      items[name].quantity += item.quantity;
      return items;
    }, {})
  ).sort((first, second) => second.quantity - first.quantity);
  const displayedTopProducts = topProducts.length ? topProducts.slice(0, 5) : products.slice(0, 5).map((product, index) => ({
    ...product,
    quantity: [152, 128, 116, 98, 76][index] || 40,
  }));
  const salesValues = [9, 16, 27, 30, 26, 23, 22, 24, 28, 24, 20, 16, 21, 26, 34, 28, 30, 29, 35, 38, 36, 41, 31, 27, 26, 22, 21, 34, 27, 22, 50];
  const chartPoints = salesValues
    .map((value, index) => `${index * (640 / (salesValues.length - 1))},${220 - (value * 3.8)}`)
    .join(' ');
  const recentOrders = orders.slice(0, 5);
  const statusStyles = ['pending', 'confirmed', 'processing', 'delivered'];
  const statusForOrder = (index) => statusStyles[index % statusStyles.length];
  const orderSummary = [
    ['Total Orders', orders.length, 'summary-total'],
    ['Pending Orders', Math.ceil(orders.length * 0.2), 'summary-pending'],
    ['Confirmed Orders', Math.ceil(orders.length * 0.45), 'summary-confirmed'],
    ['Processing Orders', Math.ceil(orders.length * 0.2), 'summary-processing'],
    ['Delivered Orders', Math.floor(orders.length * 0.35), 'summary-delivered'],
  ];

  useEffect(() => {
    if (!isAdmin) {
      return;
    }

    fetch('/api/orders/')
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Request failed: ${response.status}`);
        }
        return response.json();
      })
      .then((data) => setOrders(data.orders || []))
      .catch((fetchError) => {
        console.error('Unable to load admin orders', fetchError);
      });
  }, [isAdmin]);

  const login = (event) => {
    event.preventDefault();
    if (passcode === adminPasscode) {
      setIsAdmin(true);
      setError('');
      return;
    }
    setError('Wrong passcode. Admin access only.');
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

  const adminNav = [
    ['dashboard', 'Dashboard', 'Grid'],
    ['products', 'Products', 'Box'],
    ['orders', 'Orders', 'Bag'],
    ['customers', 'Customers', 'User'],
    ['gallery', 'Gallery', 'Img'],
    ['offers', 'Offers & Coupons', 'Tag'],
    ['settings', 'Settings', 'Set'],
  ];

  const renderProductsAdmin = () => (
    <>
      <form className="admin-editor" onSubmit={submitNewProduct}>
        <div className="editor-heading">
          <h2>Add New Menu Item</h2>
          <p>Admin can add sweets or snacks with cost manually.</p>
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
  );

  const renderDashboard = () => (
    <>
      <div className="dashboard-stat-grid">
        {[
          ['Total Orders', orders.length, '+ 12.5%', 'stat-orders'],
          ['Total Customers', totalCustomers || 0, '+ 8.3%', 'stat-customers'],
          ['Total Products', products.length, '+ 5.2%', 'stat-products'],
          ['Total Revenue', `Rs. ${totalRevenue.toLocaleString('en-IN')}`, '+ 15.7%', 'stat-revenue'],
        ].map(([label, value, growth, className]) => (
          <article className="dashboard-stat" key={label}>
            <Icon>{label.split(' ')[1]?.slice(0, 2) || label.slice(0, 2)}</Icon>
            <div>
              <span>{label}</span>
              <strong>{value}</strong>
              <small>{growth} from last month</small>
            </div>
          </article>
        ))}
      </div>

      <div className="dashboard-main-grid">
        <section className="dashboard-panel sales-panel">
          <div className="panel-title-row">
            <h2>Sales Overview</h2>
            <select aria-label="Sales range">
              <option>This Month</option>
              <option>This Week</option>
              <option>This Year</option>
            </select>
          </div>
          <div className="sales-chart" aria-label="Sales chart">
            <svg viewBox="0 0 640 240" role="img">
              <defs>
                <linearGradient id="salesFill" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#a3134d" stopOpacity="0.24" />
                  <stop offset="100%" stopColor="#a3134d" stopOpacity="0.03" />
                </linearGradient>
              </defs>
              {[40, 80, 120, 160, 200].map((line) => <line key={line} x1="0" x2="640" y1={line} y2={line} />)}
              <polygon points={`0,220 ${chartPoints} 640,220`} fill="url(#salesFill)" />
              <polyline points={chartPoints} />
            </svg>
          </div>
        </section>

        <section className="dashboard-panel">
          <div className="panel-title-row">
            <h2>Order Summary</h2>
            <button onClick={() => setActiveAdminPage('orders')}>View All Orders</button>
          </div>
          <div className="summary-list">
            {orderSummary.map(([label, value, className]) => (
              <div className={className} key={label}>
                <Icon>{label.slice(0, 2)}</Icon>
                <span>{label}</span>
                <strong>{value}</strong>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="dashboard-lower-grid">
        <section className="dashboard-panel">
          <div className="panel-title-row">
            <h2>Top Selling Products</h2>
            <button onClick={() => setActiveAdminPage('products')}>View All Products</button>
          </div>
          <div className="compact-list">
            {displayedTopProducts.map((product) => (
              <article key={product.name}>
                <img src={product.image} alt={product.name} />
                <div>
                  <strong>{product.name}</strong>
                  <span>{product.category}</span>
                </div>
                <b>{product.quantity}<small> Sold</small></b>
              </article>
            ))}
          </div>
        </section>

        <section className="dashboard-panel">
          <div className="panel-title-row">
            <h2>Categories</h2>
            <button onClick={() => setActiveAdminPage('products')}>View All</button>
          </div>
          <div className="compact-list">
            {Object.entries(categoryCounts).map(([category, count]) => (
              <article key={category}>
                <img src={products.find((product) => product.category === category)?.image || '/assets/nathan-logo.png'} alt={category} />
                <div>
                  <strong>{category}</strong>
                  <span>{count} Products</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="dashboard-panel recent-panel">
          <div className="panel-title-row">
            <h2>Recent Orders</h2>
            <button onClick={() => setActiveAdminPage('orders')}>View All Orders</button>
          </div>
          {recentOrders.length ? (
            <div className="recent-order-list">
              {recentOrders.map((order, index) => {
                const status = statusForOrder(index);
                return (
                  <article key={order.id}>
                    <strong>#ORD{String(order.id).padStart(6, '0')}</strong>
                    <span>{order.customer_name}</span>
                    <b>Rs. {orderTotal(order).toLocaleString('en-IN')}</b>
                    <em className={status}>{status}</em>
                  </article>
                );
              })}
            </div>
          ) : (
            <p className="admin-empty">No orders yet. Submitted customer orders will appear here.</p>
          )}
        </section>
      </div>
    </>
  );

  const renderOrdersAdmin = () => (
    <section className="dashboard-panel">
      <div className="panel-title-row">
        <h2>Orders</h2>
        <a href="/order-table/" target="_blank" rel="noreferrer">Open Order Table</a>
      </div>
      {orders.length ? (
        <div className="admin-order-table">
          {orders.map((order, index) => {
            const status = statusForOrder(index);
            return (
              <article key={order.id}>
                <strong>#ORD{String(order.id).padStart(6, '0')}</strong>
                <span>{order.customer_name}</span>
                <span>{order.items.map((item) => `${item.product_name} x ${item.quantity}`).join(', ')}</span>
                <b>Rs. {orderTotal(order).toLocaleString('en-IN')}</b>
                <em className={status}>{status}</em>
                <a href={order.pdf_url}>PDF</a>
              </article>
            );
          })}
        </div>
      ) : (
        <p className="admin-empty">No saved orders yet.</p>
      )}
    </section>
  );

  return (
    <main className="page-shell admin-shell">
      <section className="admin-page">
        {!isAdmin ? (
          <div className="admin-login-wrap">
            <div className="admin-login-brand">
              <LogoMark />
              <h1>Nathan Sweets</h1>
              <span>Dindigul</span>
            </div>
            <form className="admin-login" onSubmit={login}>
              <label>
                Admin Passcode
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
          </div>
        ) : (
          <div className="admin-dashboard-shell">
            <div className="admin-dashboard-brand">
              <LogoMark />
              <div>
                <h1>Nathan Sweets</h1>
                <span>Dindigul</span>
              </div>
            </div>
            <div className="admin-dashboard">
              <aside className="dashboard-sidebar">
                <nav>
                  {adminNav.map(([page, label, icon]) => (
                    <button
                      key={page}
                      className={activeAdminPage === page ? 'active' : ''}
                      onClick={() => setActiveAdminPage(page)}
                    >
                      <Icon>{icon}</Icon>
                      {label}
                    </button>
                  ))}
                </nav>
                <div className="dashboard-store-card">
                  <Icon>Shop</Icon>
                  <span>Nathan Sweets<br />Dindigul, Tamil Nadu</span>
                </div>
              </aside>

              <div className="dashboard-content">
              <header className="dashboard-topbar">
                <div className="dashboard-title-block">
                  <button className="menu-toggle dashboard-menu" aria-label="Dashboard menu">
                    <span />
                    <span />
                    <span />
                  </button>
                  <h1>{activeAdminPage === 'dashboard' ? 'Dashboard' : adminNav.find(([page]) => page === activeAdminPage)?.[1]}</h1>
                  <p>Welcome back, Admin!</p>
                </div>
                <label className="dashboard-search">
                  <input placeholder="Search anything..." />
                  <span>Search</span>
                </label>
                <div className="admin-profile-pill">
                  <span>A</span>
                  <div>
                    <strong>Admin User</strong>
                    <small>Super Admin</small>
                  </div>
                </div>
              </header>

              <div className="admin-actions compact-actions">
                <article>
                  <span>Cart Items</span>
                  <strong>{totalItems}</strong>
                </article>
                <button className="btn outline-dark" onClick={() => onNavigate('home')}>Back to Website</button>
              </div>

              {activeAdminPage === 'dashboard' && renderDashboard()}
              {activeAdminPage === 'products' && renderProductsAdmin()}
              {activeAdminPage === 'orders' && renderOrdersAdmin()}
              {!['dashboard', 'products', 'orders'].includes(activeAdminPage) && (
                <section className="dashboard-panel">
                  <h2>{adminNav.find(([page]) => page === activeAdminPage)?.[1]}</h2>
                  <p className="admin-empty">This admin-only section is ready for future controls.</p>
                </section>
              )}
              </div>
            </div>
          </div>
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
        <button className="admin-button" onClick={() => onNavigate('admin')}>Admin Login</button>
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

function WebsitePage({ currentPage, products, onAdd, onNavigate, onOrderNow }) {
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
          <Hero onNavigate={onNavigate} onOrderNow={onOrderNow} />
        </main>
      );
  }
}

function App() {
  const [products, setProducts] = useState(initialProducts);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(getPageFromHash);
  const [customers, setCustomers] = useState(() => readStoredJson(customerStorageKey, []));
  const [customer, setCustomer] = useState(() => readStoredJson(currentCustomerKey, null));
  const [toasts, setToasts] = useState([]);

  const notify = (title, message, type = 'info') => {
    const id = Date.now() + Math.random();
    setToasts((items) => [...items, { id, title, message, type }]);
    window.setTimeout(() => {
      setToasts((items) => items.filter((toast) => toast.id !== id));
    }, 3600);
  };

  const dismissToast = (id) => {
    setToasts((items) => items.filter((toast) => toast.id !== id));
  };

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 650);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    window.localStorage.setItem(customerStorageKey, JSON.stringify(customers));
  }, [customers]);

  useEffect(() => {
    if (customer) {
      window.localStorage.setItem(currentCustomerKey, JSON.stringify(customer));
    } else {
      window.localStorage.removeItem(currentCustomerKey);
    }
  }, [customer]);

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
  const showSiteChrome = !['customer', 'admin'].includes(currentPage);

  const navigate = (page) => {
    setCurrentPage(page);
    window.history.pushState(null, '', `#${page}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const orderNow = () => {
    if (customer) {
      notify('Welcome back', 'Opening your customer panel before checkout.', 'success');
      navigate('customer');
      return;
    }
    notify('Customer login needed', 'Create an account or login to continue ordering.', 'info');
    navigate('auth');
  };

  const signupCustomer = (newCustomer) => {
    const exists = customers.some((item) => item.email === newCustomer.email || item.phone === newCustomer.phone);
    if (exists) {
      notify('Account already exists', 'Please login with this email instead.', 'warning');
      return;
    }
    const savedCustomer = {
      ...newCustomer,
      id: Date.now(),
    };
    setCustomers((items) => [...items, savedCustomer]);
    setCustomer(savedCustomer);
    notify('Account created', `Welcome ${savedCustomer.name}. Your customer panel is ready.`, 'success');
    navigate('customer');
  };

  const loginCustomer = (email) => {
    const matchedCustomer = customers.find((item) => item.email === email);
    if (!matchedCustomer) {
      notify('Login failed', 'No customer account found for this email address.', 'error');
      return;
    }
    setCustomer(matchedCustomer);
    notify('Login successful', `Welcome back, ${matchedCustomer.name}.`, 'success');
    navigate('customer');
  };

  const logoutCustomer = () => {
    setCustomer(null);
    notify('Logged out', 'Customer session closed successfully.', 'info');
    navigate('home');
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
      notify('Added to cart', `${product.name} has been added to your sweet box.`, 'success');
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
    notify(change > 0 ? 'Quantity increased' : 'Quantity updated', `${name} quantity changed.`, 'info');
  };

  const removeCartItem = (name) => {
    setCart((items) => items.filter((item) => item.name !== name));

    postJson('/api/cart/remove/', {
      product_name: name,
    }).catch((error) => {
      console.error('Unable to remove cart item from database', error);
    });
    notify('Removed from cart', `${name} was removed from your cart.`, 'warning');
  };

  const clearCart = () => {
    setCart([]);

    postJson('/api/cart/clear/').catch((error) => {
      console.error('Unable to clear cart database', error);
    });
    notify('Cart cleared', 'All selected items were removed.', 'warning');
  };

  const submitOrder = async (orderData) => {
    const data = await postJson('/api/orders/submit/', orderData);
    setCart([]);
    if (customer && data.order) {
      const updatedCustomer = {
        ...customer,
        orders: [data.order, ...(customer.orders || [])],
      };
      setCustomer(updatedCustomer);
      setCustomers((items) => items.map((item) => (
        item.phone === updatedCustomer.phone ? updatedCustomer : item
      )));
    }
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
      {showSiteChrome && (
        <Header
          cartCount={cartCount}
          currentPage={currentPage}
          customer={customer}
          onNavigate={navigate}
          onOrderNow={orderNow}
          onLogout={logoutCustomer}
        />
      )}
      {['home', 'about', 'sweets', 'highlight', 'offers', 'gallery', 'contact'].includes(currentPage) && (
        <WebsitePage
          currentPage={currentPage}
          products={products}
          onAdd={addToCart}
          onNavigate={navigate}
          onOrderNow={orderNow}
        />
      )}
      {currentPage === 'auth' && (
        <AuthPage
          customers={customers}
          onNavigate={navigate}
          onSignup={signupCustomer}
          onLogin={loginCustomer}
          notify={notify}
        />
      )}
      {currentPage === 'customer' && customer && (
        <CustomerPanel
          customer={customer}
          cartItems={cartItems}
          products={products}
          onAdd={addToCart}
          onNavigate={navigate}
          onLogout={logoutCustomer}
        />
      )}
      {currentPage === 'customer' && !customer && (
        <AuthPage
          customers={customers}
          onNavigate={navigate}
          onSignup={signupCustomer}
          onLogin={loginCustomer}
          notify={notify}
        />
      )}
      {currentPage === 'cart' && (
        <CartPage
          cartItems={cartItems}
          customer={customer}
          onNavigate={navigate}
          onUpdateQuantity={updateCartQuantity}
          onRemoveItem={removeCartItem}
          onClearCart={clearCart}
          onSubmitOrder={submitOrder}
          notify={notify}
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
      {showSiteChrome && <Footer onNavigate={navigate} />}
      <ScrollTop />
      <ToastViewport toasts={toasts} onDismiss={dismissToast} />
    </>
  );
}

export default App;
