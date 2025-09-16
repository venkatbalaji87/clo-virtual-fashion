import { useState } from "react";
import FilterBar from "./FilterBar";   // your existing component

export default function FilterAccordion() {
  const [open, setOpen] = useState(false);

  return (
    <div className="filter-accordion">
      <button
        className="accordion-toggle"
        onClick={() => setOpen(!open)}
      >
        Filters {open ? "▲" : "▼"}
      </button>

      {open && (
        <div className="accordion-content">
          <FilterBar />
        </div>
      )}
    </div>
  );
}
