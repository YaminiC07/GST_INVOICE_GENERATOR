import { useEffect } from "react";
import { states } from "../data/states";

export default function InvoiceMeta({
  invoiceNumber,
  setInvoiceNumber,
  invoiceDate,
  setInvoiceDate,
  dueDate,
  setDueDate,
  placeOfSupply,
  setPlaceOfSupply
}) {

  useEffect(() => {
    if (!invoiceNumber) {
      setInvoiceNumber(getNextInvoiceNumber());
    }
  }, []);

  return (
    <div className="meta-section">

      <u><h3>Invoice Details</h3></u>

      <div>
        <label>Invoice No:</label>
        <input value={invoiceNumber} readOnly />
      </div>

      <div>
        <label>Invoice Date:</label>
        <input
          type="date"
          value={invoiceDate}
          onChange={(e) => setInvoiceDate(e.target.value)}
        />
      </div>

      <div>
        <label>Due Date:</label>
        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />
      </div>

      <div>
        <label>Place of Supply:</label>
        <select
          value={placeOfSupply}
          onChange={(e) => setPlaceOfSupply(e.target.value)}
        >
          <option value="">Select State</option>
          {states.map((state) => (
            <option key={state.code} value={state.code}>
              {state.name}
            </option>
          ))}
        </select>
      </div>

    </div>
  );
}



const getNextInvoiceNumber = () => {
  const year = new Date().getFullYear();

  const storedData = JSON.parse(localStorage.getItem("invoiceData"));

  let counter = 1;

  if (storedData && storedData.year === year) {
    counter = storedData.counter + 1;
  }

  localStorage.setItem(
    "invoiceData",
    JSON.stringify({ year, counter })
  );

  return `INV-${year}-${String(counter).padStart(3, "0")}`;
};