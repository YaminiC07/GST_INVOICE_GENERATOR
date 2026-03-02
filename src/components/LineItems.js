export default function LineItems({ items, setItems }) {

  const handleChange = (id, field, value) => {
    setItems(
      items.map(item =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  };

  const addItem = () => {
    setItems([
      ...items,
      {
        id: Date.now(),
        description: "",
        hsn: "",
        qty: 1,
        unitPrice: 0,
        gstRate: 18
      }
    ]);
  };

  const removeItem = (id) => {
    setItems(items.filter(item => item.id !== id));
  };

  return (
    <div>
      <u><h3>Line Items</h3></u>

      <table border="1" cellPadding="8" style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th>Sr.</th>
            <th>Description</th>
            <th>HSN/SAC</th>
            <th>Qty</th>
            <th>Unit Price (₹)</th>
            <th>Taxable Amt (₹)</th>
            <th>GST %</th>
            <th>GST Amt (₹)</th>
            <th>Total (₹)</th>
            <th>Remove</th>
          </tr>
        </thead>

        <tbody>
          {items.map((item, index) => {

            const taxable = item.qty * item.unitPrice;
            const gstAmt = taxable * item.gstRate / 100;
            const total = taxable + gstAmt;

            return (
              <tr key={item.id}>
                <td>{index + 1}</td>

                <td>
                  <input
                    value={item.description}
                    onChange={e =>
                      handleChange(item.id, "description", e.target.value)
                    }
                  />
                </td>

                <td>
                  <input
                    value={item.hsn}
                    onChange={e =>
                      handleChange(item.id, "hsn", e.target.value)
                    }
                  />
                </td>

                <td>
                  <input
                    type="number"
                    value={item.qty}
                    onChange={e =>
                      handleChange(item.id, "qty", +e.target.value)
                    }
                  />
                </td>

                <td>
                  <input
                    type="number"
                    value={item.unitPrice}
                    onChange={e =>
                      handleChange(item.id, "unitPrice", +e.target.value)
                    }
                  />
                </td>

                <td>₹{taxable.toFixed(2)}</td>

                <td>
                  <select
                    value={item.gstRate}
                    onChange={e =>
                      handleChange(item.id, "gstRate", +e.target.value)
                    }
                  >
                    {[0, 5, 12, 18, 28].map(rate => (
                      <option key={rate} value={rate}>
                        {rate}%
                      </option>
                    ))}
                  </select>
                </td>

                <td>₹{gstAmt.toFixed(2)}</td>

                <td>₹{total.toFixed(2)}</td>

                <td>
                  <button onClick={() => removeItem(item.id)}>X</button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <br />
      <button onClick={addItem}>Add Item</button>
    </div>
  );
}