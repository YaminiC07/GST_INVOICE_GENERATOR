import { states } from "../data/states";
import { validateGSTIN } from "../utils/validation";

export default function PartyDetails({ seller, buyer, setBuyer }) {

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "state") {
      const selected = states.find((s) => s.name === value);

      setBuyer({
        ...buyer,
        state: value,
        stateCode: selected ? selected.code : ""
      });
    } else {
      setBuyer({
        ...buyer,
        [name]: value.toUpperCase() 
      });
    }
  };

  return (
    <div className="party-section">

      <div className="party-box">
        <u><h3>Seller Details</h3></u>
        <p><strong>{seller.name}</strong></p>
        <p>{seller.address}</p>
        <p>GSTIN: {seller.gstin}</p>
        <p>State: {seller.state} ({seller.stateCode})</p>
      </div>

    
      <div className="party-box">
        <u><h3>Buyer Details</h3></u>

        <input
          name="name"
          placeholder="Company Name"
          value={buyer.name || ""}
          onChange={handleChange}
          required
        />

        <input
          name="address"
          placeholder="Address"
          value={buyer.address || ""}
          onChange={handleChange}
          required
        />

        <input
          name="gstin"
          placeholder="GSTIN (15 characters)"
          maxLength="15"
          value={buyer.gstin || ""}
          onChange={handleChange}
          required
        />

        {buyer.gstin && !validateGSTIN(buyer.gstin) && (
          <p style={{ color: "red", fontSize: "14px" }}>
            Invalid GSTIN (must be 15 alphanumeric characters)
          </p>
        )}

        <select
          name="state"
          value={buyer.state || ""}
          onChange={handleChange}
          required
        >
          <option value="">Select State</option>
          {states.map((s) => (
            <option key={s.code} value={s.name}>
              {s.name}
            </option>
          ))}
        </select>

        {buyer.stateCode && (
          <p>State Code: {buyer.stateCode}</p>
        )}
      </div>

    </div>
  );
}