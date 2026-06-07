import React from "react";

function Home({setPage}){
  return(
    <div className="home-page">
      <div className="hero-section">
        <h2>Welcome to Maison de Fleurs</h2>
        <p>Discover our beautiful, hand-picked floral arrangement for every occasion.</p>
        <button className="cta-button" onClick={() => setPage('shop')}>Shop Now</button>
      </div>
    </div>
  );
}
export default Home;