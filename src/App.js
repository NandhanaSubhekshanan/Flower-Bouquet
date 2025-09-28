import React, { useState } from "react";
import "./App.css";

function App() {
  const flowers = [
    { name: "Rose", price: 200 },
    { name: "Lily", price: 300 },
    { name: "Tulip", price: 250 },
    { name: "Orchid", price: 500 },
    { name: "Carnation", price: 150 },
    { name: "Sunflower", price: 180 },
  ];

  const sizeCost = {
    Small: 200,
    Medium: 400,
    Large: 600,
  };

  const [bouquets, setBouquets] = useState([
    { id: 1, flowers: [], size: "", quantity: "" },
  ]);
  const [results, setResults] = useState([]);
  const [grandTotal, setGrandTotal] = useState(0);

  // add a new bouquet option
  const addBouquet = () => {
    setBouquets([
      ...bouquets,
      { id: bouquets.length + 1, flowers: [], size: "", quantity: "" },
    ]);
  };

  // handle flower selection for a bouquet
  const handleFlowerChange = (id, flowerName) => {
    setBouquets(
      bouquets.map((b) => {
        if (b.id === id) {
          if (b.flowers.includes(flowerName)) {
            return { ...b, flowers: b.flowers.filter((f) => f !== flowerName) };
          } else {
            return { ...b, flowers: [...b.flowers, flowerName] };
          }
        }
        return b;
      })
    );
  };

  // handle size/quantity change
  const handleChange = (id, field, value) => {
    setBouquets(
      bouquets.map((b) => (b.id === id ? { ...b, [field]: value } : b))
    );
  };

  // calculate total for all bouquets
  const calculateCost = () => {
    let allResults = [];
    let total = 0;

    bouquets.forEach((b) => {
      if (b.flowers.length === 0 || !b.size || !b.quantity) return;

      // calculate flower cost
      let flowerCost = 0;
      b.flowers.forEach((f) => {
        const flower = flowers.find((fl) => fl.name === f);
        flowerCost += flower.price;
      });

      const sizeExtra = sizeCost[b.size];
      const qty = parseInt(b.quantity);
      const bouquetTotal = (flowerCost + sizeExtra) * qty;

      allResults.push({
        id: b.id,
        flowers: b.flowers,
        flowerCost,
        size: b.size,
        sizeExtra,
        quantity: qty,
        total: bouquetTotal,
      });

      total += bouquetTotal;
    });

    setResults(allResults);
    setGrandTotal(total);
  };

  return (
    <div className="container">
      <h2> Bouquet Cost Calculator</h2>

      {bouquets.map((b) => (
        <div key={b.id} className="card">
          <h4>Bouquet {b.id}</h4>

          {/* Flower selection */}
          <div>
            <h5>Select Flowers:</h5>
            {flowers.map((flower) => (
              <label key={flower.name}>
                <input
                  type="checkbox"
                  checked={b.flowers.includes(flower.name)}
                  onChange={() => handleFlowerChange(b.id, flower.name)}
                />
                {flower.name} (₹{flower.price})
              </label>
            ))}
          </div>

          {/* Size selection */}
          <div>
            <h5>Select Size:</h5>
            <select
              value={b.size}
              onChange={(e) => handleChange(b.id, "size", e.target.value)}
            >
              <option value="">--Select Size--</option>
              {Object.keys(sizeCost).map((size) => (
                <option key={size} value={size}>
                  {size} (+₹{sizeCost[size]})
                </option>
              ))}
            </select>
          </div>

          {/* Quantity selection */}
          <div>
            <h5>Select Quantity:</h5>
            <select
              value={b.quantity}
              onChange={(e) => handleChange(b.id, "quantity", e.target.value)}
            >
              <option value="">--Select Quantity--</option>
              {[1, 2, 3, 4, 5].map((q) => (
                <option key={q} value={q}>
                  {q}
                </option>
              ))}
            </select>
          </div>
        </div>
      ))}

      {/* Add another bouquet */}
      <button onClick={addBouquet}>+ Add Another Bouquet</button>

      {/* Calculate */}
      <button onClick={calculateCost}>Calculate Total</button>

      {/* Results */}
      {results.length > 0 && (
        <div className="card result">
          <h3> Cost Breakdown</h3>
          {results.map((r) => (
            <div key={r.id} className="bouquet-breakdown">
              <h4>Bouquet {r.id}</h4>
              <p>Flowers: {r.flowers.join(", ")}</p>
              <p> Flower Cost: ₹{r.flowerCost}</p>
              <p> Size: {r.size} (+₹{r.sizeExtra})</p>
              <p> Quantity: {r.quantity}</p>
              <p>
                 Total for Bouquet {r.id}: <strong>₹{r.total}</strong>
              </p>
              <hr />
            </div>
          ))}
          <h2>Grand Total: ₹{grandTotal}</h2>
        </div>
      )}
    </div>
  );
}

export default App;
