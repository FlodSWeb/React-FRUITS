import ProductRow from "../Datas/ProductRow";

const ProductTable = ({ products }) => {
  return (
    <table>
      <thead>
        <tr>
          <th>Nom</th>
          <th>Prix</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th colSpan={2}>FRUITS</th>
        </tr>
        {products.map(
          (product) =>
            product.category === "Fruits" && (
              <ProductRow key={product.name} product={product} />
            )
        )}
        <tr>
          <th colSpan={2}>LÉGUMES</th>
        </tr>
        {products.map(
          (product) =>
            product.category === "Legumes" && (
              <ProductRow key={product.name} product={product} />
            )
        )}
      </tbody>
    </table>
  );
};

export default ProductTable;
