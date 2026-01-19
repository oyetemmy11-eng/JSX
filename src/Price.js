import product from './product.js';

function Price() {
  return <div className="product-price"><strong>{product.price}</strong></div>;
}

export default Price;
