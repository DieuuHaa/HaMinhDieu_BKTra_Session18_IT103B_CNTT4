const form = document.getElementById("product-form");
const codeInput = document.getElementById("product-code");
const nameInput = document.getElementById("product-name");
const priceInput = document.getElementById("product-price");
const tbody = document.getElementById("product-tbody");
const submitBtn = document.querySelector(".btn-add");

let products = [
  { code: "SP001", name: "Laptop Dell XPS 15", price: 25000000 },
  { code: "SP002", name: "iPhone 15 Pro Max", price: 32900000 },
  { code: "SP003", name: "Samsung Galaxy S24 Ultra", price: 28900000 },
  { code: "SP004", name: "Tai nghe AirPods Pro 2", price: 5990000 },
  { code: "SP005", name: "Bàn phím cơ Logitech MX Keys", price: 2990000 },
  {
    code: "SP006",
    name: "Chuột không dây Logitech MX Master 3",
    price: 2490000,
  },
  { code: "SP007", name: "Màn hình Dell UltraSharp U2720Q", price: 12900000 },
  { code: "SP008", name: "MacBook Pro 14 inch M3", price: 45900000 },
  { code: "SP009", name: "iPad Pro 12.9 inch M2", price: 28900000 },
  { code: "SP010", name: "Loa Bluetooth JBL Flip 6", price: 3990000 },
];
// Phan trang
let currentPage = 1;
const itemsPerPage = 5;

let isEditing = false;
let currentEditingCode = null;

function init() {
  renderTable();
  setupPaginationContainer();
}

function renderTable() {
  tbody.innerHTML = "";

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedProducts = products.slice(startIndex, endIndex);

  paginatedProducts.forEach((product, index) => {
    const tr = document.createElement("tr");
    const stt = startIndex + index + 1;
    tr.innerHTML = `
      <td>${stt}</td>
      <td>${product.code}</td>
      <td>${product.name}</td>
      <td>${formatPrice(product.price)}</td>
      <td>
        <div class="action-buttons">
          <button type="button" class="btn-edit" onclick="editProduct('${product.code}')">Sửa</button>
          <button type="button" class="btn-delete" onclick="deleteProduct('${product.code}')">Xóa</button>
        </div>
      </td>
    `;
    tbody.appendChild(tr);
  });

  renderPagination();
}

function formatPrice(price) {
  return new Intl.NumberFormat("en-US").format(price);
}

function setupPaginationContainer() {
  const tableSection = document.querySelector(".table-section");
  const paginationDiv = document.createElement("div");
  paginationDiv.id = "pagination";
  paginationDiv.style.display = "flex";
  paginationDiv.style.justifyContent = "center";
  paginationDiv.style.gap = "8px";
  paginationDiv.style.marginTop = "20px";
  tableSection.appendChild(paginationDiv);
}

function renderPagination() {
  const paginationDiv = document.getElementById("pagination");
  if (!paginationDiv) return;

  paginationDiv.innerHTML = "";
  const totalPages = Math.ceil(products.length / itemsPerPage);

  for (let i = 1; i <= totalPages; i++) {
    const btn = document.createElement("button");
    btn.innerText = i;
    btn.style.padding = "8px 12px";
    btn.style.border = "1px solid #e2e8f0";
    btn.style.borderRadius = "4px";
    btn.style.cursor = "pointer";
    btn.style.background = i === currentPage ? "#2563eb" : "#fff";
    btn.style.color = i === currentPage ? "#fff" : "#1e293b";

    btn.onclick = function () {
      currentPage = i;
      renderTable();
    };
    paginationDiv.appendChild(btn);
  }
}

function validateData(code, name, price) {
  if (!code) {
    alert("Mã sản phẩm không được để trống!");
    return false;
  }
  if (!isEditing) {
    const isExist = products.some((p) => p.code === code);
    if (isExist) {
      alert("Mã sản phẩm đã tồn tại!");
      return false;
    }
  }

  if (!name) {
    alert("Tên sản phẩm không được để trống!");
    return false;
  }
  if (name.length < 3) {
    alert("Tên sản phẩm phải có ít nhất 3 ký tự!");
    return false;
  }

  if (!price) {
    alert("Giá sản phẩm không được để trống!");
    return false;
  }
  const numPrice = Number(price);
  if (numPrice <= 0 || numPrice < 1000) {
    alert("Giá sản phẩm phải là số dương và tối thiểu 1,000 đ!");
    return false;
  }

  return true;
}

form.addEventListener("submit", function (e) {
  e.preventDefault(); // Ngăn load lại trang khi nhấn Thêm hoặc phím Enter

  const code = codeInput.value.trim();
  const name = nameInput.value.trim();
  const price = priceInput.value.trim();

  if (!validateData(code, name, price)) {
    return;
  }

  if (isEditing) {
    const index = products.findIndex((p) => p.code === currentEditingCode);
    if (index !== -1) {
      products[index] = { code, name, price: Number(price) };
      alert("Cập nhật sản phẩm thành công!");
    }
    isEditing = false;
    currentEditingCode = null;
    submitBtn.innerText = "Thêm";
    codeInput.disabled = false;
  } else {
    products.unshift({ code, name, price: Number(price) });
    alert("Thêm sản phẩm thành công!");
    currentPage = 1;
  }

  form.reset();
  renderTable();
});

function deleteProduct(code) {
  if (confirm("Bạn có chắc chắn muốn xóa sản phẩm này?")) {
    products = products.filter((p) => p.code !== code);

    const totalPages = Math.ceil(products.length / itemsPerPage);
    if (currentPage > totalPages && currentPage > 1) {
      currentPage--;
    }

    renderTable();
  }
}

function editProduct(code) {
  const product = products.find((p) => p.code === code);
  if (product) {
    codeInput.value = product.code;
    nameInput.value = product.name;
    priceInput.value = product.price;

    isEditing = true;
    currentEditingCode = code;
    submitBtn.innerText = "Cập nhật";
    codeInput.disabled = true;

    form.scrollIntoView({ behavior: "smooth" });
  }
}

init();
const form = document.getElementById("product-form");
const codeInput = document.getElementById("product-code");
const nameInput = document.getElementById("product-name");
const priceInput = document.getElementById("product-price");
const tbody = document.getElementById("product-tbody");
const submitBtn = document.querySelector(".btn-add");

let products = [
  { code: "SP001", name: "Laptop Dell XPS 15", price: 25000000 },
  { code: "SP002", name: "iPhone 15 Pro Max", price: 32900000 },
  { code: "SP003", name: "Samsung Galaxy S24 Ultra", price: 28900000 },
  { code: "SP004", name: "Tai nghe AirPods Pro 2", price: 5990000 },
  { code: "SP005", name: "Bàn phím cơ Logitech MX Keys", price: 2990000 },
  {
    code: "SP006",
    name: "Chuột không dây Logitech MX Master 3",
    price: 2490000,
  },
  { code: "SP007", name: "Màn hình Dell UltraSharp U2720Q", price: 12900000 },
  { code: "SP008", name: "MacBook Pro 14 inch M3", price: 45900000 },
  { code: "SP009", name: "iPad Pro 12.9 inch M2", price: 28900000 },
  { code: "SP010", name: "Loa Bluetooth JBL Flip 6", price: 3990000 },
];
// Phan trang
let currentPage = 1;
const itemsPerPage = 5;

let isEditing = false;
let currentEditingCode = null;

function init() {
  renderTable();
  setupPaginationContainer();
}

function renderTable() {
  tbody.innerHTML = "";

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedProducts = products.slice(startIndex, endIndex);

  paginatedProducts.forEach((product, index) => {
    const tr = document.createElement("tr");
    const stt = startIndex + index + 1;
    tr.innerHTML = `
      <td>${stt}</td>
      <td>${product.code}</td>
      <td>${product.name}</td>
      <td>${formatPrice(product.price)}</td>
      <td>
        <div class="action-buttons">
          <button type="button" class="btn-edit" onclick="editProduct('${product.code}')">Sửa</button>
          <button type="button" class="btn-delete" onclick="deleteProduct('${product.code}')">Xóa</button>
        </div>
      </td>
    `;
    tbody.appendChild(tr);
  });

  renderPagination();
}

function formatPrice(price) {
  return new Intl.NumberFormat("en-US").format(price);
}

function setupPaginationContainer() {
  const tableSection = document.querySelector(".table-section");
  const paginationDiv = document.createElement("div");
  paginationDiv.id = "pagination";
  paginationDiv.style.display = "flex";
  paginationDiv.style.justifyContent = "center";
  paginationDiv.style.gap = "8px";
  paginationDiv.style.marginTop = "20px";
  tableSection.appendChild(paginationDiv);
}

function renderPagination() {
  const paginationDiv = document.getElementById("pagination");
  if (!paginationDiv) return;

  paginationDiv.innerHTML = "";
  const totalPages = Math.ceil(products.length / itemsPerPage);

  for (let i = 1; i <= totalPages; i++) {
    const btn = document.createElement("button");
    btn.innerText = i;
    btn.style.padding = "8px 12px";
    btn.style.border = "1px solid #e2e8f0";
    btn.style.borderRadius = "4px";
    btn.style.cursor = "pointer";
    btn.style.background = i === currentPage ? "#2563eb" : "#fff";
    btn.style.color = i === currentPage ? "#fff" : "#1e293b";

    btn.onclick = function () {
      currentPage = i;
      renderTable();
    };
    paginationDiv.appendChild(btn);
  }
}

function validateData(code, name, price) {
  if (!code) {
    alert("Mã sản phẩm không được để trống!");
    return false;
  }
  if (!isEditing) {
    const isExist = products.some((p) => p.code === code);
    if (isExist) {
      alert("Mã sản phẩm đã tồn tại!");
      return false;
    }
  }

  if (!name) {
    alert("Tên sản phẩm không được để trống!");
    return false;
  }
  if (name.length < 3) {
    alert("Tên sản phẩm phải có ít nhất 3 ký tự!");
    return false;
  }

  if (!price) {
    alert("Giá sản phẩm không được để trống!");
    return false;
  }
  const numPrice = Number(price);
  if (numPrice <= 0 || numPrice < 1000) {
    alert("Giá sản phẩm phải là số dương và tối thiểu 1,000 đ!");
    return false;
  }

  return true;
}

form.addEventListener("submit", function (e) {
  e.preventDefault(); // Ngăn load lại trang khi nhấn Thêm hoặc phím Enter

  const code = codeInput.value.trim();
  const name = nameInput.value.trim();
  const price = priceInput.value.trim();

  if (!validateData(code, name, price)) {
    return;
  }

  if (isEditing) {
    const index = products.findIndex((p) => p.code === currentEditingCode);
    if (index !== -1) {
      products[index] = { code, name, price: Number(price) };
      alert("Cập nhật sản phẩm thành công!");
    }
    isEditing = false;
    currentEditingCode = null;
    submitBtn.innerText = "Thêm";
    codeInput.disabled = false;
  } else {
    products.unshift({ code, name, price: Number(price) });
    alert("Thêm sản phẩm thành công!");
    currentPage = 1;
  }

  form.reset();
  renderTable();
});

function deleteProduct(code) {
  if (confirm("Bạn có chắc chắn muốn xóa sản phẩm này?")) {
    products = products.filter((p) => p.code !== code);

    const totalPages = Math.ceil(products.length / itemsPerPage);
    if (currentPage > totalPages && currentPage > 1) {
      currentPage--;
    }

    renderTable();
  }
}

function editProduct(code) {
  const product = products.find((p) => p.code === code);
  if (product) {
    codeInput.value = product.code;
    nameInput.value = product.name;
    priceInput.value = product.price;

    isEditing = true;
    currentEditingCode = code;
    submitBtn.innerText = "Cập nhật";
    codeInput.disabled = true;

    form.scrollIntoView({ behavior: "smooth" });
  }
}

init();