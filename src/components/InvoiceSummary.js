import { numberToWords } from "../utils/numberToWords";

export default function InvoiceSummary({ subtotal, totalGST, grandTotal, intra }) {

  const cgst = intra ? totalGST / 2 : 0;
  const sgst = intra ? totalGST / 2 : 0;
  const igst = !intra ? totalGST : 0;

  return (
    <div>
      <u><h3>Summary</h3></u>

      <p>Subtotal: ₹{subtotal.toFixed(2)}</p>

      {intra ? (
        <>
          <p>CGST: ₹{cgst.toFixed(2)}</p>
          <p>SGST: ₹{sgst.toFixed(2)}</p>
        </>
      ) : (
        <p>IGST: ₹{igst.toFixed(2)}</p>
      )}

      <h4>Grand Total: ₹{grandTotal.toFixed(2)}</h4>

      <p>
        <strong>Grand Total (in words):</strong><br />
        {numberToWords(grandTotal)}
      </p>
    </div>
  );
}