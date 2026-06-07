
import React, {useState} from 'react'
import Home from './pages/Home';
import Shop from './pages/Shop';
import Contact from './pages/Contact';
import About from './pages/About';
import'./App.css';
function App(){
  const [currentPage, setCurrentPage]= useState('home');
  const [cart, setCart] = useState([]);
  const addToCart = (product) => {
    setCart([...cart, product]);
  };
const removeFromCart = (productId) => {
  setCart(cart.filter(item => item.id !==productId));
};
const renderPage = () => {
  switch (currentPage) {
    case 'home': return <Home setPage={setCurrentPage}/>;
    case 'shop': return <Shop cart={cart} addToCart={addToCart} removeFromCart={removeFromCart} />;
    case 'contact': return <Contact />;
    case 'about': return <About />;
    default: return <Home setPage={setCurrentPage} />
  }
};

return(
  <div className="app-container">
    <header className="sticky-header">
     <h1 className="logo" onClick={() =>
     setCurrentPage('home')}>
        Maison de Fleurs
      </h1>
      <nav className="nav-links">
        <button className={currentPage === 'home'?'active-link':''} onClick={() => 
          setCurrentPage('home')}>Home</button>
          <button className={currentPage === 'shop'?'active-link':''} onClick={() => 
          setCurrentPage('shop')}>Shop</button>
          <button className={currentPage === 'about'?'active-link':''} onClick={() => 
          setCurrentPage('about')}>About</button>
          <button className={currentPage === 'contact'?'active-link':''} onClick={() => 
          setCurrentPage('contact')}>Contact</button>
          <div className="cart-badge">Cart ({cart.length})</div>
      </nav>
    </header>
    
    <main className="main-content">
      {renderPage()}
    </main>
    <footer className="advanced-footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>Contact Us</h3>
          <p>
            Email: @contactus@maisondefleurs.com
          </p>
        </div>
        <div className="footer-section">
          <h3>Info</h3>
          <p>Fresh flowers delivered daily</p>
          <p> Chosen with love</p>
        </div>
        <div className="footer-section">
          <h3>About</h3>
          <p>Maison de Fleurs - bringing beauty to your moments &#127800;</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy;2026 Maison de Fleurs. All Rights Reserved.</p>
      </div>
    </footer>

  </div>
);

}

export default App;