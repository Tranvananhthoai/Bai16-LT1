Object.assign(document.body.style, {
  backgroundColor: "#d2c1b7",
  height: "100vh",
  margin: "0",
  display: "flex",
  justifyContent: "center",
  alignItems: "center"
});
// Tạo container
const container = document.createElement("div");
container.style.display = "flex";
container.style.gap = "0px";
container.style.height = "60px";
document.body.appendChild(container);
// Tạo input
const colorInput = document.createElement("input");
colorInput.type = "text";
colorInput.placeholder = "Nhập màu";
colorInput.style.cssText = `
  padding: 15px;
  font-size: 16px;
  outline: none;
`;
container.appendChild(colorInput);
// Tạo button
const applyBtn = document.createElement("button");
applyBtn.textContent = "Áp dụng";
applyBtn.style.cssText = `
  width: 100px;
  font-size: 16px;
  background-color: #1b3c53;
  color: white;
  border: none;
  cursor: pointer;
`;
container.appendChild(applyBtn);
// Hàm đổi màu nền
function changeBackground() {
  document.body.style.backgroundColor = colorInput.value;
}
// Gán sự kiện onclick
applyBtn.onclick = changeBackground;