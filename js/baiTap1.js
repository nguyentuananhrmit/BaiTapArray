// Mảng dữ liệu
const arr = [];

// ====== Helpers ======
function isPrime(n) {
  if (n < 2) return false;
  for (let j = 2; j <= Math.sqrt(n); j++) {
    if (n % j === 0) return false;
  }
  return true;
}

// ====== 1) Tổng số dương ======
function tinhTongSoDuong(a) {
  let tong = 0;
  for (let i = 0; i < a.length; i++) if (a[i] > 0) tong += a[i];
  return tong;
}

// ====== 2) Đếm số dương ======
function demSoDuong(a) {
  let count = 0;
  for (let i = 0; i < a.length; i++) if (a[i] > 0) count++;
  return count;
}

// ====== 3) Số nhỏ nhất ======
function timSoNhoNhat(a) {
  if (a.length === 0) return "Không có";
  let min = a[0];
  for (let i = 1; i < a.length; i++) if (a[i] < min) min = a[i];
  return min;
}

// ====== 4) Số dương nhỏ nhất ======
function timSoDuongNhoNhat(a) {
  let minDuong = null;
  for (let i = 0; i < a.length; i++) {
    if (a[i] > 0 && (minDuong === null || a[i] < minDuong)) {
      minDuong = a[i];
    }
  }
  return minDuong === null ? "Không có" : minDuong;
}

// ====== 5) Số chẵn cuối cùng (không có => -1) ======
function soChanCuoiCung(a) {
  let lastEven = -1;
  for (let i = 0; i < a.length; i++) if (a[i] % 2 === 0) lastEven = a[i];
  return lastEven;
}

// ====== 6) Đổi chỗ 2 giá trị theo vị trí ======
function swapValues() {
  const p1 = document.getElementById("pos1").value;
  const p2 = document.getElementById("pos2").value;
  const i = Number(p1), j = Number(p2);

  if (Number.isNaN(i) || Number.isNaN(j)) {
    alert("Vui lòng nhập 2 vị trí hợp lệ!");
    return;
  }
  if (i < 0 || i >= arr.length || j < 0 || j >= arr.length) {
    alert("Vị trí nhập vào nằm ngoài mảng!");
    return;
  }
  if (i === j) {
    document.getElementById("last_action").innerText = "Không có thay đổi (2 vị trí giống nhau).";
    return;
  }

  const before = arr.join(", ");
  const tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
  const after = arr.join(", ");

  document.getElementById("pos1").value = "";
  document.getElementById("pos2").value = "";
  document.getElementById("last_action").innerText =
    `Đã đổi chỗ index ${i} ↔ ${j}. Trước: [${before}] → Sau: [${after}]`;

  renderAll();
}

// ====== 7) Sắp xếp tăng dần (trả về mảng mới, không sửa mảng gốc) ======
function sapXepTangDan(a) {
  const copy = [...a];
  for (let i = 0; i < copy.length; i++) {
    for (let j = i + 1; j < copy.length; j++) {
      if (copy[i] > copy[j]) {
        const t = copy[i]; copy[i] = copy[j]; copy[j] = t;
      }
    }
  }
  return copy;
}

// ====== 8) Số nguyên tố đầu tiên (không có => -1) ======
function timSoNguyenToDauTien(a) {
  for (let i = 0; i < a.length; i++) if (isPrime(a[i])) return a[i];
  return -1;
}

// ====== 9) Đếm số nguyên trong mảng ======
function demSoNguyen(a) {
  let count = 0;
  for (let i = 0; i < a.length; i++) if (a[i] % 1 === 0) count++;
  return count;
}

// ====== 10) So sánh số lượng số dương & số âm ======
function soSanhDuongAm(a) {
  let pos = 0, neg = 0;
  for (let i = 0; i < a.length; i++) {
    if (a[i] > 0) pos++;
    else if (a[i] < 0) neg++;
  }
  if (pos > neg) return `Pos > Ne (${pos - neg})`;
  if (pos < neg) return `Pos < Ne (${neg - pos})`;
  return "Pos = Ne";
}

// ====== UI: thêm số, reset, render ======
function addArr() {
  const input = document.getElementById("input_arr");
  const val = input.value.trim();
  if (val === "") return;

  const num = Number(val);
  if (!Number.isNaN(num)) {
    arr.push(num);
    document.getElementById("last_action").innerText = `Đã thêm số: ${num}`;
  }
  input.value = "";
  input.focus();
  renderAll();
}

function resetArr() {
  arr.length = 0;
  document.getElementById("last_action").innerText = "Đã reset mảng về rỗng.";
  renderAll();
}

function renderAll() {
  const showArr = document.getElementById("show_arr");
  const showRs  = document.getElementById("show_rs");

  if (showArr) {
    showArr.innerHTML = "Mảng hiện tại: " + (arr.length ? arr.join(", ") : "(trống)");
  }

  const tong       = tinhTongSoDuong(arr);
  const demDuong   = demSoDuong(arr);
  const min        = timSoNhoNhat(arr);
  const minDuong   = timSoDuongNhoNhat(arr);
  const chanCuoi   = soChanCuoiCung(arr);
  const sorted     = sapXepTangDan(arr);
  const firstPrime = timSoNguyenToDauTien(arr);
  const demInt     = demSoNguyen(arr);
  const soSanh     = soSanhDuongAm(arr);

  // console.log theo yêu cầu gốc
  console.log("tong so duong:", tong);
  console.log("dem so duong:", demDuong);
  console.log("so nho nhat:", min);
  console.log("so duong nho nhat:", minDuong);
  console.log("so chan cuoi cung:", chanCuoi);
  console.log("mang sap xep:", sorted);
  console.log("so nguyen to dau tien:", firstPrime);
  console.log("so luong so nguyen:", demInt);
  console.log("so sanh duong/am:", soSanh);

  // Hiển thị 
  if (showRs) {
    showRs.innerHTML =
      `1) Tổng các số dương: ${tong}<br>` +
      `2) Có bao nhiêu số dương: ${demDuong}<br>` +
      `3) Số nhỏ nhất: ${min}<br>` +
      `4) Số dương nhỏ nhất: ${minDuong}<br>` +
      `5) Số chẵn cuối cùng: ${chanCuoi}<br>` +
      `6) Đổi chỗ hai vị trí <br>` +
      `7) Mảng sau khi sắp xếp tăng dần: ${sorted.join(", ")}<br>` +
      `8) Số nguyên tố đầu tiên: ${firstPrime === -1 ? "Không có số nguyên tố nào" : firstPrime}<br>` +
      `9) Số lượng số nguyên trong mảng: ${demInt}<br>` +
      `10) So sánh số dương & số âm: ${soSanh}`;
  }
}

window.onload = renderAll;
