let listProducts = JSON.parse(localStorage.getItem('listProducts')) || [];
let editId = null;
let deleteId = null;

function addProduct() {
    let nameEl = document.getElementById('iName');
    let priceEl = document.getElementById('iPrice');
    let stockEl = document.getElementById('iStock');
    let name = nameEl.value.trim();
    let price = parseFloat(priceEl.value);
    let quantity = Number(stockEl.value);

    clearError(nameEl);
    clearError(priceEl);
    clearError(stockEl);

    if (name === '') {
        showError(nameEl, "Tên không được để trống");
        return;
    }

    if (editId === null) {
        if (listProducts.some(e => e.name.toLowerCase() === name.toLowerCase())) {
            showError(nameEl, "Tên sản phẩm đã tồn tại");
            return;
        }
    } else {
        if (listProducts.some(e => e.name.toLowerCase() === name.toLowerCase() && e.id !== editId)) {
            showError(nameEl, "Tên sản phẩm đã tồn tại");
            return;
        }
    }

    if (isNaN(price) || price <= 0) {
        showError(priceEl, "Giá phải là số dương lớn hơn 0");
        return;
    }

    if (isNaN(quantity) || quantity < 0) {
        showError(stockEl, "Tồn kho phải là số nguyên lớn hơn hoặc bằng 0");
        return;
    }

    if (editId !== null) {
        let index = listProducts.findIndex(p => p.id === editId);
        listProducts[index] = { id: editId, name, price, quantity };
        editId = null;
        document.getElementById('btnSubmit').innerText = "Thêm sản phẩm";
        document.getElementById('formTitle').innerText = "Thêm sản phẩm mới";
    } else {
        let newProduct = {
            id: listProducts.length ? listProducts[listProducts.length - 1].id + 1 : 1,
            name,
            price,
            quantity
        };
        listProducts.push(newProduct);
    }

    localStorage.setItem("listProducts", JSON.stringify(listProducts));
    renderProduct();
    resetForm();
}

function renderProduct(data = listProducts) {
    let tbody = document.getElementById('tbody');
    let empty = document.getElementById('emptyState');
    tbody.innerHTML = "";

    if (data.length === 0) {
        empty.style.display = "block";
        return;
    } else {
        empty.style.display = "none";
    }

    data.forEach((p, index) => {
        tbody.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${p.name}</td>
                <td>${formatMoney(p.price)}</td>
                <td class="center">${p.quantity}</td>
                <td>
                    <div class="td-actions">
                        <button onclick="editProduct(${p.id})">✏ Sửa</button>
                        <button onclick="deleteProduct(${p.id})">✕ Xóa</button>
                    </div>
                </td>
            </tr>
        `;
    });
}

function editProduct(id) {
    let product = listProducts.find(p => p.id === id);
    document.getElementById('iName').value = product.name;
    document.getElementById('iPrice').value = product.price;
    document.getElementById('iStock').value = product.quantity;
    editId = id;
    document.getElementById('btnSubmit').innerText = "Cập nhật";
    document.getElementById('formTitle').innerText = "Chỉnh sửa sản phẩm";
}

function findProduct() {
    let inputEl = document.getElementById('searchInput');
    let searchInput = inputEl.value.trim().toLowerCase();
    let listProductsFind = listProducts.filter(e => e.name.toLowerCase().includes(searchInput));
    renderProduct(listProductsFind);
}

function sortProductByname() {
    let sortbtn = document.getElementById('sortSelect');
    if (sortbtn.value === "name_asc") listProducts.sort((a, b) => a.name.localeCompare(b.name));
    else if (sortbtn.value === "name_desc") listProducts.sort((a, b) => b.name.localeCompare(a.name));
    else if (sortbtn.value === "price_asc") listProducts.sort((a, b) => a.price - b.price);
    else if (sortbtn.value === "price_desc") listProducts.sort((a, b) => b.price - a.price);
    renderProduct(listProducts);
}

function deleteProduct(id) {
    if (!confirm("Bạn có chắc muốn xóa không?")) return;
    listProducts = listProducts.filter(p => p.id !== id);
    localStorage.setItem("listProducts", JSON.stringify(listProducts));
    renderProduct();
}

function resetForm() {
    document.getElementById('iName').value = "";
    document.getElementById('iPrice').value = "";
    document.getElementById('iStock').value = "";
    editId = null;
    document.getElementById('btnSubmit').innerText = "Thêm sản phẩm";
    document.getElementById('formTitle').innerText = "Thêm sản phẩm mới";
}

function formatMoney(num) {
    return num.toLocaleString('vi-VN') + " ₫";
}

function showError(input, msg) {
    let errorMsg = input.nextElementSibling;
    input.classList.add('err-input');
    errorMsg.style.display = "block";
    errorMsg.innerText = msg;
}

function clearError(input) {
    let errorMsg = input.nextElementSibling;
    input.classList.remove('err-input');
    errorMsg.style.display = "none";
}

renderProduct();