import { products } from '../../data/products';
import { useShopStore } from '../../store/useShopStore';
import './ProductDetails.css';

function ProductDetails() {
  const selectedId = useShopStore((state) => state.selectedId);
  const selectedSize = useShopStore((state) => state.selectedSize);
  const setSize = useShopStore((state) => state.setSize);
  const clearSelection = useShopStore((state) => state.clearSelection);
  const addToCart = useShopStore(
    (state) => state.addToCart
  );

  const toggleCart = useShopStore(
    (state) => state.toggleCart
  );

  const product = products.find(
    (item) => item.id === selectedId
  );

  if (!product) return null;

  return (
    <aside className="product-details">
      <button
        className="details-close"
        onClick={clearSelection}
      >
        ×
      </button>

      <span className="details-collection">
        COLLECTION / 001
      </span>

      <h2>{product.name}</h2>

      <p className="details-price">
        {product.price.toLocaleString('ru-RU')} ₽
      </p>

      <p className="details-description">
        {product.description}
      </p>

      <div className="details-color">
        <span
          className="color-preview"
          style={{ backgroundColor: product.color }}
        />
        {product.colorName}
      </div>

      <p className="details-label">SELECT SIZE</p>

      <div className="details-sizes">
        {product.sizes.map((size) => (
          <button
            key={size}
            className={selectedSize === size ? 'active' : ''}
            onClick={() => setSize(size)}
          >
            {size}
          </button>
        ))}
      </div>

      <button className="details-add" 
      onClick={() => { addToCart(product, selectedSize);
        clearSelection();
        toggleCart();
      }}>
        ADD TO BAG
      </button>
    </aside>
  );
}

export default ProductDetails;