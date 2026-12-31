import { quote, options } from "./core.js";
import { draw } from "./scene.js";
import { $, save } from "./ui.js";
const canvas = $("canvas");
let indices = [0, 0, 1, 1],
  qty = 1,
  yaw = 0.53,
  tilt = 0.34,
  drag;
function paint() {
  draw(
    canvas,
    yaw,
    tilt,
    +$("#zoom").value * 0.019,
    indices.map((k, i) => options[i][1][k][2] || k),
  );
}
function render() {
  const q = quote(indices, qty);
  $("#opts").innerHTML = options
    .map(
      ([name, choices], i) =>
        '<section class="group"><div class="bar"><b>' +
        name +
        "</b><small>" +
        q.parts[i].finish +
        " · " +
        (q.parts[i].price ? "+$" + q.parts[i].price : "Included") +
        '</small></div><div class="row">' +
        choices
          .map(
            ([s, v, c], j) =>
              '<button title="' +
              s +
              '" aria-label="' +
              s +
              '" aria-pressed="' +
              (indices[i] === j) +
              '" data-i="' +
              i +
              '" data-j="' +
              j +
              '" ' +
              (i < 2 ? 'class="swatch" style="background:' + c + '"' : "") +
              ">" +
              (i < 2 ? "" : s) +
              "</button>",
          )
          .join("") +
        "</div></section>",
    )
    .join("");
  $("#minus").disabled = qty === 1;
  $("#plus").disabled = qty === 50;
  $("#qty").textContent = qty;
  $("#price").textContent = "$" + q.total.toLocaleString("en-US");
  $("#sku").textContent = q.code;
  paint();
}
$("#opts").onclick = (e) => {
  if (e.target.matches("button")) {
    const { i, j } = e.target.dataset;
    indices[i] = +j;
    render();
    $('#opts button[data-i="' + i + '"][data-j="' + j + '"]').focus({
      preventScroll: true,
    });
  }
};
$("#minus").onclick = () => {
  qty--;
  render();
};
$("#plus").onclick = () => {
  qty++;
  render();
};
$("#zoom").oninput = paint;
function rotate(x, y) {
  yaw += x;
  tilt = Math.max(0.02, Math.min(1.2, tilt + y));
  paint();
}
canvas.onpointerdown = (e) => {
  canvas.setPointerCapture(e.pointerId);
  drag = e;
};
canvas.onpointermove = (e) => {
  if (drag) {
    rotate(
      (drag.clientX - e.clientX) * 0.011,
      (drag.clientY - e.clientY) * 0.009,
    );
    drag = e;
  }
};
canvas.onlostpointercapture = () => (drag = null);
canvas.onkeydown = (e) => {
  if (e.key.startsWith("Arrow")) {
    e.preventDefault();
    rotate(
      { ArrowRight: 0.15, ArrowLeft: -0.15 }[e.key] || 0,
      { ArrowUp: 0.1, ArrowDown: -0.1 }[e.key] || 0,
    );
  }
};
for (const [id, a, b] of [
  ["front", 0, 0.02],
  ["angle", 0.53, 0.34],
  ["back", Math.PI, 0.13],
])
  $("#" + id).onclick = () => {
    yaw = a;
    tilt = b;
    paint();
  };
$("#reset").onclick = () => {
  indices = [0, 0, 1, 1];
  qty = 1;
  $("#zoom").value = 100;
  $("#angle").click();
  render();
};
$("#image").onclick = () =>
  canvas.toBlob((blob) =>
    save($("#sku").textContent + ".png", blob, "image/png"),
  );
$("#close").onclick = () => $("dialog").close();
$("#quote").onclick = () => {
  const q = quote(indices, qty);
  $("#summary").innerHTML = [
    ["Studio One · " + q.code, q.base],
    ...q.parts.map((p) => [p.part + " · " + p.finish, p.price]),
    ["Unit price", q.unit],
    ["Total for " + qty, q.total],
  ]
    .map(([a, b]) => '<div class="bar">' + a + "<b>$" + b + "</b></div>")
    .join("");
  $("dialog").showModal();
};
$("#json").onclick = () =>
  save(
    "estimate.json",
    JSON.stringify(quote(indices, qty), null, 2),
    "application/json",
  );
$("#print").onclick = () => print();
render();
