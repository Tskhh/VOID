import Cart from "./components/Cart/Cart";
import ProductDetails from "./components/ProductDetails/ProductDetails";
import Header from "./components/header/header";
import ProductCatalog from "./components/ProductCatalog/ProductCatalog";
import Scene from './components/Scene/Scene';
import "./App.css";

function App() {
  return (
    <div className="app">
      <Header />

      <main className="main" id="shop">
        <span className="main__label">Collection 001</span>

        <h1>Beyond ordinary.</h1>

        <Scene />

        <ProductDetails />

        <Cart />

        <ProductCatalog />
      </main>
    </div>
  );
}

export default App;
