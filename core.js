export const options = [
  [
    "Cabinet",
    [
      ["Tangerine", 0, "#db602e"],
      ["Pine", 20, "#36544b"],
      ["Bone", 10, "#e0d8bf"],
      ["Cobalt", 20, "#3c53a4"],
      ["Charcoal", 0, "#41413e"],
    ],
  ],
  [
    "Grille",
    [
      ["Graphite", 0, "#383935"],
      ["Linen", 15, "#d8c7a6"],
      ["Cocoa", 10, "#624239"],
    ],
  ],
  [
    "Hardware",
    [
      ["Brushed silver", 0, "#c9c7bc"],
      ["Brass", 25, "#d49c4c"],
    ],
  ],
  [
    "Carry strap",
    [
      ["None", 0],
      ["Leather", 35],
    ],
  ],
];
export function quote(indices, qty) {
  if (
    indices.length !== options.length ||
    !Number.isInteger(qty) ||
    qty < 1 ||
    qty > 50
  )
    throw RangeError("Invalid build");
  const parts = options.map(([part, choices], i) => {
    const k = indices[i];
    if (!Number.isInteger(k) || !choices[k]) throw RangeError("Invalid option");
    const [finish, price] = choices[k];
    return { part, finish, price };
  });
  const unit = parts.reduce((n, p) => n + p.price, 189);
  return {
    model: "S-01",
    code: "S01-" + indices.join(""),
    currency: "USD",
    base: 189,
    parts,
    unit,
    qty,
    total: unit * qty,
  };
}
