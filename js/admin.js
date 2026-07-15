let products = getProducts();
let editingId = null;

const form = document.getElementById("productForm");
const nameInput = document.getElementById("productName");
const priceInput = document.getElementById("productPrice");
const categoryInput = document.getElementById("productCategory");
const imageInput = document.getElementById("productImage");

const tableBody = document.getElementById("productsTableBody");
const tableEmpty = document.getElementById("tableEmpty");
const formTitle = document.getElementById("formTitle");
const submitBtn = document.getElementById("submitBtn");
const cancelEditBtn = document.getElementById("cancelEdit");

function renderTable() {
  tableEmpty.style.display = products.length === 0 ? "block" : "none";

  tableBody.innerHTML = products.map(product => `
    <tr>
      <td><img src="${product.image}" alt="${product.name}" class="table-thumb"></td>
      <td>${product.name}</td>
      <td>${getCategoryLabel(product.category)}</td>
      <td>$${product.price}</td>
      <td>
        <button class="table-btn edit-btn" data-id="${product.id}">Edit</button>
        <button class="table-btn delete-btn" data-id="${product.id}">Delete</button>
      </td>
    </tr>
  `).join("");
}

function resetForm() {
  form.reset();
  editingId = null;
  formTitle.textContent = "Add New Product";
  submitBtn.textContent = "Add Product";
  cancelEditBtn.style.display = "none";
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = nameInput.value.trim();
  const price = Number(priceInput.value);
  const category = categoryInput.value;
  const image = imageInput.value.trim();

  if (!name || !price || !category || !image) return;

  if (editingId) {
    products = products.map(product =>
      product.id === editingId
        ? { ...product, name, price, category, image }
        : product
    );
  } else {
    products.push({
      id: getNextProductId(products),
      name,
      price,
      category,
      image
    });
  }

  saveProducts(products);
  renderTable();
  resetForm();
});

tableBody.addEventListener("click", (e) => {
  const id = Number(e.target.dataset.id);
  if (!id) return;

  if (e.target.classList.contains("edit-btn")) {
    const product = products.find(p => p.id === id);
    nameInput.value = product.name;
    priceInput.value = product.price;
    categoryInput.value = product.category;
    imageInput.value = product.image;

    editingId = id;
    formTitle.textContent = "Edit Product";
    submitBtn.textContent = "Save Changes";
    cancelEditBtn.style.display = "inline-block";
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (e.target.classList.contains("delete-btn")) {
    products = products.filter(p => p.id !== id);
    saveProducts(products);
    renderTable();

    if (editingId === id) {
      resetForm();
    }
  }
});

cancelEditBtn.addEventListener("click", resetForm);

renderTable();
