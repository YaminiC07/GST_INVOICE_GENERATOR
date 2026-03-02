import { useState } from "react";
import PartyDetails from "./PartyDetails";
import LineItems from "./LineItems";
import InvoiceSummary from "./InvoiceSummary";
import { calculateTotals } from "../utils/gstCalculations";
import InvoiceMeta from "./InvoiceMeta";

const seller = {
  name: "ArthaDisha Consultancy Services Pvt. Ltd.",
  state: "Maharashtra",
  stateCode: "27",
  gstin: "27ABCDE1234F1Z5",
  address: "Pune, Maharashtra"
};

export default function InvoiceForm() {

  const today = new Date().toISOString().split("T")[0];

  const [invoiceNumber, setInvoiceNumber] = useState("");
  const [invoiceDate, setInvoiceDate] = useState(today);
  const [dueDate, setDueDate] = useState(today);
  const [placeOfSupply, setPlaceOfSupply] = useState("");

  const [buyer, setBuyer] = useState({
    name: "",
    address: "",
    gstin: "",
    state: "",
    stateCode: ""
  });

  const [items, setItems] = useState([
    {
      id: 1,
      description: "",
      hsn: "",
      qty: 1,
      unitPrice: 0,
      gstRate: 18
    }
  ]);

  const { subtotal, totalGST } = calculateTotals(items);
  const grandTotal = subtotal + totalGST;

  const intra =
    placeOfSupply && seller.stateCode === placeOfSupply;

  return (
    <div>
      <center><u><h2>GST Invoice Generator</h2></u></center>

      <InvoiceMeta
        invoiceNumber={invoiceNumber}
        setInvoiceNumber={setInvoiceNumber}
        invoiceDate={invoiceDate}
        setInvoiceDate={setInvoiceDate}
        dueDate={dueDate}
        setDueDate={setDueDate}
        placeOfSupply={placeOfSupply}
        setPlaceOfSupply={setPlaceOfSupply}
      /><hr></hr>

      <PartyDetails
        seller={seller}
        buyer={buyer}
        setBuyer={setBuyer}
      /><hr></hr>

      <LineItems
        items={items}
        setItems={setItems}
      /><hr></hr>

      <InvoiceSummary
        subtotal={subtotal}
        totalGST={totalGST}
        grandTotal={grandTotal}
        intra={intra}
      />

      <center><button onClick={() => window.print()}>
        Print Invoice
      </button></center>
    </div>
  );
}