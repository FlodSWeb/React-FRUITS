import React from "react";

const ProductRow = ({ product }) => {
  return (
    <tr>
      <td style={product.stock ? undefined : { color: "red" }}>
        <strong>{product.name}</strong>
      </td>
      <td>{product.price} €</td>
    </tr>
  );
};

export default ProductRow;
