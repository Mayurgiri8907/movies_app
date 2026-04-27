import { useState } from "react";

const Dropdown = ({ handclick }) => {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState("Select option");

  const options = ["day", "week"];

  const handleSelect = (option) => {
    setSelected(option);
    handclick(option);
    setOpen(false);
  };

  return (
    <div className="z-20 relative inline-block text-left">
      {/* Button */}
      <button
        onClick={() => setOpen(!open)}
        className="px-4 py-2 bg-blue-600 text-white rounded-md"
      >
        {selected}
      </button>

      {/* Dropdown Menu */}
      {open && (
        <div className="absolute mt-2 w-40 bg-white border rounded-md shadow-lg">
          {options.map((option, index) => (
            <div
              key={index}
              onClick={() => handleSelect(option)}
              className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
            >
              {option}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dropdown;
