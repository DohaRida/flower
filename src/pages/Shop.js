import React from "react";

function Shop({cart, addToCart, removeFromCart}){
  const products = [
    {id: 1, name: "Birthdays", price:"35", image: "/images/birthday.jpg"},
    {id: 2, name: "Wedding", price:"70", image: "/images/wedding.jpg"},
    {id: 3, name: "House Decorations", price:"55", image: "/images/decorations.jpg"},
    {id: 4, name: "Valentine's Day", price:"60", image: "/images/valentine.jpg"},
   {id: 5, name: "Mother's day", price:"40", image: "/images/mothersday.jpg"} ,
    {id: 6, name: "Picnic", price:"30", image: "/images/picnic.jpg"}
  ];

  return(
    <div className="shop-page">
      <h2>Our Collections</h2>
      <div className="product-grid">
        {products.map((product) => { const isInCart = cart.some(item => item.id === product.id);
          return(
            <div className="product-card" key={product.id}>
              <img src={product.image} alt={product.name} className="product-image"/>
              <div className="product-info">
                <h3>{product.name}</h3>
                <span className="price">${product.price}</span>

              </div>
              {isInCart?(
                <button className="remove-from-cart-btn" onClick={() => removeFromCart(product.id)}>
                  Remove from Cart
                </button>

              ):(
                <button className="add-to-cart-btn" onClick={() => addToCart(product)}>
                  Add to Cart
                </button>
              )}
          </div>
          );
        })}
        </div>
      </div>

      
  );

} 
export default Shop;