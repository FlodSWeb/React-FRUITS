import React from "react";
import Input from "./forms/Input";
import Checkbox from "./forms/Checkbox";

const SearchBar = ({ showStock, onStockChange, search, onSearchChange }) => {
  return (
    <div>
      <Input
        value={search}
        onChange={onSearchChange}
        placeholder="Rechercher..."
      />
      <div>
        <Checkbox
          id="stocked"
          checked={showStock}
          onChange={onStockChange}
          label="N'afficher que les produits en stock"
        />
      </div>
    </div>
  );
};

export default SearchBar;
