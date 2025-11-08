import React from "react";

const Checkbox = ({ checked, onChange, label, id }) => {
  return (
    <>
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        id={id}
      />
      <label htmlFor={id}>{label}</label>
    </>
  );
};

export default Checkbox;
