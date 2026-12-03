import Header from "./components/Header/Header";
import ProductCatalog from "./components/header/ProductCatalog/ProductCatalog";
import "./App.css";

function App() {
  return (
    <div className="app">
      <Header />

      <main className="main" id="shop">
        <span className="main__label">Collection 001</span>

        <h1>Beyond ordinary.</h1>

        <ProductCatalog />
      </main>
    </div>
  );
}

export default App;
