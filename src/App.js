import { useEffect, useState } from "react";
import ProductTable from "./Components/ProductTable";
import SearchBar from "./Components/SearchBar";
import Title from "./Components/Title";
import FRUITS from "./Datas/Fruits";

function App() {
  const [showStock, setShowStock] = useState(false);
  const [search, setSearch] = useState("");

  const visibleProducts = FRUITS.filter((product) => {
    return (!product.stock && showStock) ||
      (search && !product.name.includes(search))
      ? false
      : true;
  });

  return (
    <>
      <Title />
      <div className="container">
        <SearchBar
          search={search}
          onSearchChange={setSearch}
          showStock={showStock}
          onStockChange={setShowStock}
        />
        <ProductTable products={visibleProducts} />
      </div>
    </>
  );
}

export default App;
