// Style cho body
Object.assign(document.body.style, {
  backgroundColor: "#d2c1b7",
  height: "100vh",
  margin: "0",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  gap: "10px",
  fontFamily: "Arial, sans-serif"
});
// Tạo mảng chứa các đoạn văn bản
const texts = ["Đoạn 1", "Đoạn 2"];
const paragraphs = [];
// Tạo từng đoạn văn và thêm vào body
texts.forEach(text => {
  const p = document.createElement("p");
  p.textContent = text;
  p.style.fontSize = "16px";
  document.body.appendChild(p);
  paragraphs.push(p); // lưu vào mảng để thao tác sau
});
// Tạo nút
const btn = document.createElement("button");
btn.textContent = "Sửa văn bản";
Object.assign(btn.style, {
  color: "#fff",
  backgroundColor: "#1b3c53",
  fontSize: "16px",
  width: "120px",
  height: "60px",
  cursor: "pointer",
  border: "none",
  borderRadius: "5px"
});
document.body.appendChild(btn);
// Khi bấm nút, thêm "(đã sửa)" vào tất cả đoạn văn
btn.addEventListener("click", () => {
  paragraphs.forEach(p => {
    p.textContent += " (đã sửa)";
  });
});
