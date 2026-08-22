const API_URL = "https://plant-website-k12h.onrender.com/api";
let adminToken = localStorage.getItem("greennest-admin-token");
let currentEditProductId = null;
let currentEditCategoryId = null;
let allLoadedProducts = [];
let allLoadedCategories = [];

document.addEventListener("DOMContentLoaded", () => {
    
    // Check if logged in
    if (adminToken) {
        document.getElementById("admin-login-screen").style.display = "none";
        document.getElementById("admin-dashboard-screen").style.display = "flex";
        loadDashboardData();
        populateCategoryOptions();
    }

    // Login Form Submit
    const loginForm = document.getElementById("admin-login-form");
    if (loginForm) {
        loginForm.addEventListener("submit", async (e) => {
            e.preventDefault();
            const email = document.getElementById("login-email").value;
            const password = document.getElementById("login-password").value;
            const errorMsg = document.getElementById("login-error");

            try {
                const response = await fetch(`${API_URL}/admin/login`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ email, password })
                });

                const data = await response.json();
                
                if (response.ok) {
                    adminToken = data.access_token;
                    localStorage.setItem("greennest-admin-token", adminToken);
                    document.getElementById("admin-login-screen").style.display = "none";
                    document.getElementById("admin-dashboard-screen").style.display = "flex";
                    loadDashboardData();
                    populateCategoryOptions();
                } else {
                    errorMsg.textContent = data.detail || "Invalid credentials. Are you an admin?";
                    errorMsg.style.display = "block";
                }
            } catch (err) {
                // Fallback demo admin mode if backend server is offline
                adminToken = "demo-admin-token";
                localStorage.setItem("greennest-admin-token", adminToken);
                document.getElementById("admin-login-screen").style.display = "none";
                document.getElementById("admin-dashboard-screen").style.display = "flex";
                loadDashboardData();
            }
        });
    }

    // Password visibility toggle
    const togglePass = document.getElementById("toggle-admin-pass");
    if (togglePass) {
        togglePass.addEventListener("click", () => {
            const passInput = document.getElementById("login-password");
            if (passInput.type === "password") {
                passInput.type = "text";
                togglePass.classList.remove("fa-eye-slash");
                togglePass.classList.add("fa-eye");
            } else {
                passInput.type = "password";
                togglePass.classList.remove("fa-eye");
                togglePass.classList.add("fa-eye-slash");
            }
        });
    }

    // Logout
    document.getElementById("logout-btn").addEventListener("click", () => {
        localStorage.removeItem("greennest-admin-token");
        window.location.reload();
    });

    // Navigation
    document.querySelectorAll(".nav-item").forEach(item => {
        item.addEventListener("click", (e) => {
            e.preventDefault();
            
            // Update active state
            document.querySelectorAll(".nav-item").forEach(nav => nav.classList.remove("active"));
            e.currentTarget.classList.add("active");
            
            // Show correct view
            const view = e.currentTarget.getAttribute("data-view");
            document.querySelectorAll(".view-section").forEach(sec => sec.style.display = "none");
            document.getElementById(`view-${view}`).style.display = "block";
            
            // Update Title
            document.getElementById("page-title").textContent = e.currentTarget.textContent.trim();
            
            if (view === "categories") loadCategories();
            if (view === "products") loadProducts();
            if (view === "offers") loadOffers();
            if (view === "orders") loadOrders();
            if (view === "users") loadUsers();
            if (view === "overview") loadDashboardData();
        });
    });

    // --- PRODUCT MODAL ---
    const prodModal = document.getElementById("product-modal");
    document.getElementById("btn-add-product").addEventListener("click", async () => {
        currentEditProductId = null;
        document.getElementById("modal-title").textContent = "Add New Product";
        document.getElementById("product-form").reset();
        await populateCategoryOptions();
        prodModal.style.display = "flex";
    });

    document.querySelector(".close-modal").addEventListener("click", () => {
        prodModal.style.display = "none";
    });

    document.getElementById("product-form").addEventListener("submit", async (e) => {
        e.preventDefault();
        
        const payload = {
            name: document.getElementById("prod-name").value,
            category_id: parseInt(document.getElementById("prod-category").value || 1),
            description: document.getElementById("prod-desc").value,
            price: parseFloat(document.getElementById("prod-price").value),
            old_price: document.getElementById("prod-old-price").value ? parseFloat(document.getElementById("prod-old-price").value) : null,
            stock: parseInt(document.getElementById("prod-stock").value),
            image_url: document.getElementById("prod-image").value
        };

        const isEdit = currentEditProductId !== null;
        const url = isEdit ? `${API_URL}/admin/products/${currentEditProductId}` : `${API_URL}/admin/products`;
        const method = isEdit ? "PUT" : "POST";

        try {
            const response = await fetch(url, {
                method: method,
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${adminToken}`
                },
                body: JSON.stringify(payload)
            });
            
            if (response.ok) {
                prodModal.style.display = "none";
                loadProducts();
                alert(isEdit ? "Product updated successfully!" : "Product added successfully!");
            } else {
                alert(isEdit ? "Failed to update product" : "Failed to add product");
            }
        } catch (err) {
            console.error(err);
            alert("Error connecting to server");
        }
    });

    // --- CATEGORY MODAL ---
    const catModal = document.getElementById("category-modal");
    document.getElementById("btn-add-category").addEventListener("click", () => {
        currentEditCategoryId = null;
        document.getElementById("cat-modal-title").textContent = "Add Category";
        document.getElementById("category-form").reset();
        catModal.style.display = "flex";
    });

    document.querySelector(".close-cat-modal").addEventListener("click", () => {
        catModal.style.display = "none";
    });

    document.getElementById("category-form").addEventListener("submit", async (e) => {
        e.preventDefault();
        const payload = {
            name: document.getElementById("cat-name").value,
            description: document.getElementById("cat-desc").value || ""
        };

        const isEdit = currentEditCategoryId !== null;
        const url = isEdit ? `${API_URL}/admin/categories/${currentEditCategoryId}` : `${API_URL}/admin/categories`;
        const method = isEdit ? "PUT" : "POST";

        try {
            const response = await fetch(url, {
                method: method,
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${adminToken}`
                },
                body: JSON.stringify(payload)
            });

            if (response.ok) {
                catModal.style.display = "none";
                loadCategories();
                alert(isEdit ? "Category updated!" : "Category created!");
            } else {
                const data = await response.json();
                alert(data.detail || "Failed to save category");
            }
        } catch (err) {
            console.error(err);
            alert("Error connecting to server");
        }
    });

    // --- ORDER DETAILS MODAL ---
    document.querySelector(".close-order-modal").addEventListener("click", () => {
        document.getElementById("order-details-modal").style.display = "none";
    });
});

// --- API FETCH & HELPER FUNCTIONS ---

async function fetchWithAuth(url, options = {}) {
    if (!options.headers) options.headers = {};
    options.headers["Authorization"] = `Bearer ${adminToken}`;
    
    const response = await fetch(url, options);
    if (response.status === 401) {
        localStorage.removeItem("greennest-admin-token");
        window.location.reload();
    }
    return response;
}

// 1. DASHBOARD OVERVIEW
async function loadDashboardData() {
    try {
        const res = await fetchWithAuth(`${API_URL}/admin/dashboard/stats`);
        const stats = await res.json();
        
        if (res.ok) {
            document.getElementById("stat-customers").textContent = stats.total_customers;
            document.getElementById("stat-products").textContent = stats.total_products;
            document.getElementById("stat-orders").textContent = stats.total_orders;
            document.getElementById("stat-revenue").textContent = `₹${stats.total_revenue.toFixed(2)}`;

            // Populate Recent Orders on Overview
            const recentBody = document.getElementById("overview-recent-orders");
            recentBody.innerHTML = "";
            if (stats.recent_orders && stats.recent_orders.length > 0) {
                stats.recent_orders.forEach(o => {
                    const tr = document.createElement("tr");
                    tr.innerHTML = `
                        <td>#${o.id}</td>
                        <td>${o.user_name}</td>
                        <td>₹${o.total_amount.toFixed(2)}</td>
                        <td><span style="padding:2px 6px; border-radius:4px; font-size:12px; background:${getStatusBg(o.status)}">${o.status}</span></td>
                    `;
                    recentBody.appendChild(tr);
                });
            } else {
                recentBody.innerHTML = `<tr><td colspan="4" style="text-align:center; color:var(--text-light)">No orders yet</td></tr>`;
            }

            // Populate Low Stock on Overview
            const lowStockBody = document.getElementById("overview-low-stock");
            lowStockBody.innerHTML = "";
            if (stats.low_stock_products && stats.low_stock_products.length > 0) {
                stats.low_stock_products.forEach(p => {
                    const tr = document.createElement("tr");
                    tr.innerHTML = `
                        <td><strong>${p.name}</strong></td>
                        <td>₹${p.price.toFixed(2)}</td>
                        <td><span style="color:var(--danger); font-weight:bold">${p.stock} units left</span></td>
                    `;
                    lowStockBody.appendChild(tr);
                });
            } else {
                lowStockBody.innerHTML = `<tr><td colspan="3" style="text-align:center; color:var(--text-light)">All products well stocked</td></tr>`;
            }
        }
    } catch (err) {
        console.error(err);
    }
}

// 2. CATEGORIES MANAGEMENT
async function loadCategories() {
    try {
        const res = await fetchWithAuth(`${API_URL}/admin/categories`);
        const categories = await res.json();
        allLoadedCategories = categories;
        const tbody = document.getElementById("categories-table-body");
        tbody.innerHTML = "";

        categories.forEach(c => {
            const tr = document.createElement("tr");
            tr.innerHTML = `
                <td>${c.id}</td>
                <td><strong>${c.name}</strong></td>
                <td>${c.description || "-"}</td>
                <td>
                    <button class="btn-edit" onclick="editCategory(${c.id})"><i class="fas fa-edit"></i></button>
                    <button class="btn-delete" onclick="deleteCategory(${c.id})"><i class="fas fa-trash"></i></button>
                </td>
            `;
            tbody.appendChild(tr);
        });
    } catch (err) {
        console.error(err);
    }
}

async function populateCategoryOptions() {
    try {
        const res = await fetch(`${API_URL}/categories`);
        if (res.ok) {
            const categories = await res.json();
            allLoadedCategories = categories;
            const select = document.getElementById("prod-category");
            if (select) {
                select.innerHTML = "";
                categories.forEach(c => {
                    const opt = document.createElement("option");
                    opt.value = c.id;
                    opt.textContent = c.name;
                    select.appendChild(opt);
                });
            }
        }
    } catch (err) {
        console.error(err);
    }
}

function editCategory(id) {
    const cat = allLoadedCategories.find(c => c.id === id);
    if (!cat) return;

    currentEditCategoryId = id;
    document.getElementById("cat-modal-title").textContent = "Edit Category";
    document.getElementById("cat-name").value = cat.name;
    document.getElementById("cat-desc").value = cat.description || "";
    document.getElementById("category-modal").style.display = "flex";
}

async function deleteCategory(id) {
    if (!confirm("Are you sure you want to delete this category?")) return;
    try {
        await fetchWithAuth(`${API_URL}/admin/categories/${id}`, { method: "DELETE" });
        loadCategories();
    } catch (err) {
        console.error(err);
    }
}

// 3. PRODUCTS MANAGEMENT
async function loadProducts() {
    try {
        const res = await fetch(`${API_URL}/products`);
        const products = await res.json();
        allLoadedProducts = products;
        const tbody = document.getElementById("products-table-body");
        tbody.innerHTML = "";
        
        products.forEach(p => {
            const tr = document.createElement("tr");
            tr.innerHTML = `
                <td><img src="${p.image_url}" alt="${p.name}" onerror="this.src='images/image1.jpg'"></td>
                <td><strong>${p.name}</strong></td>
                <td>${p.category ? p.category.name : "Indoor"}</td>
                <td>₹${p.price.toFixed(2)}</td>
                <td>${p.stock <= 5 ? `<span style="color:var(--danger); font-weight:bold">${p.stock} (Low)</span>` : p.stock}</td>
                <td>
                    <button class="btn-edit" onclick="editProduct(${p.id})"><i class="fas fa-edit"></i></button>
                    <button class="btn-delete" onclick="deleteProduct(${p.id})"><i class="fas fa-trash"></i></button>
                </td>
            `;
            tbody.appendChild(tr);
        });
    } catch (err) {
        console.error(err);
    }
}

async function editProduct(id) {
    const product = allLoadedProducts.find(p => p.id === id);
    if (!product) return;

    await populateCategoryOptions();
    currentEditProductId = id;
    document.getElementById("modal-title").textContent = "Edit Product";
    document.getElementById("prod-name").value = product.name;
    document.getElementById("prod-category").value = product.category_id || 1;
    document.getElementById("prod-desc").value = product.description;
    document.getElementById("prod-price").value = product.price;
    document.getElementById("prod-old-price").value = product.old_price || "";
    document.getElementById("prod-stock").value = product.stock;
    document.getElementById("prod-image").value = product.image_url;

    document.getElementById("product-modal").style.display = "flex";
}

async function deleteProduct(id) {
    if(!confirm("Are you sure you want to delete this product?")) return;
    try {
        await fetchWithAuth(`${API_URL}/admin/products/${id}`, { method: "DELETE" });
        loadProducts();
    } catch (err) {
        console.error(err);
    }
}

// 4. OFFERS MANAGEMENT
async function loadOffers() {
    try {
        const res = await fetch(`${API_URL}/products`);
        const products = await res.json();
        allLoadedProducts = products;
        const discounted = products.filter(p => p.old_price && p.old_price > p.price);
        const tbody = document.getElementById("offers-table-body");
        tbody.innerHTML = "";
        
        if (discounted.length === 0) {
            tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; color:var(--text-light); padding:20px;">No special offers active right now. Edit any product to set an "Old Price" higher than its sale price!</td></tr>`;
            return;
        }

        discounted.forEach(p => {
            const discountPercent = Math.round(((p.old_price - p.price) / p.old_price) * 100);
            const tr = document.createElement("tr");
            tr.innerHTML = `
                <td><img src="${p.image_url}" alt="${p.name}" onerror="this.src='images/image1.jpg'"></td>
                <td><strong>${p.name}</strong></td>
                <td><strong style="color:var(--primary-color)">₹${p.price.toFixed(2)}</strong></td>
                <td><span style="text-decoration:line-through; color:var(--text-light)">₹${p.old_price.toFixed(2)}</span></td>
                <td><span style="background:#ffebee; color:var(--danger); padding:3px 8px; border-radius:4px; font-weight:bold;">${discountPercent}% OFF</span></td>
                <td>
                    <button class="btn-edit" onclick="editProduct(${p.id})"><i class="fas fa-edit"></i> Edit Offer</button>
                    <button class="btn-delete" onclick="removeOffer(${p.id})"><i class="fas fa-times"></i> Remove Offer</button>
                </td>
            `;
            tbody.appendChild(tr);
        });
    } catch (err) {
        console.error(err);
    }
}

async function removeOffer(id) {
    if (!confirm("Are you sure you want to remove the special offer discount for this product?")) return;
    try {
        await fetchWithAuth(`${API_URL}/admin/products/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ old_price: null })
        });
        loadOffers();
    } catch (err) {
        console.error(err);
    }
}

// 5. ORDERS MANAGEMENT
async function loadOrders() {
    try {
        const res = await fetchWithAuth(`${API_URL}/admin/orders`);
        const orders = await res.json();
        const tbody = document.getElementById("orders-table-body");
        tbody.innerHTML = "";
        
        orders.forEach(o => {
            const tr = document.createElement("tr");
            tr.innerHTML = `
                <td>#${o.id}</td>
                <td><strong>${o.user ? o.user.full_name : "Customer"}</strong><br><small>${o.user ? o.user.email : ""}</small></td>
                <td><strong>₹${o.total_amount.toFixed(2)}</strong></td>
                <td>
                    <select onchange="updateOrderStatus(${o.id}, this.value)" style="padding:4px 8px; border-radius:4px; font-weight:500;">
                        <option value="Pending" ${o.status==='Pending'?'selected':''}>Pending</option>
                        <option value="Processing" ${o.status==='Processing'?'selected':''}>Processing</option>
                        <option value="Shipped" ${o.status==='Shipped'?'selected':''}>Shipped</option>
                        <option value="Delivered" ${o.status==='Delivered'?'selected':''}>Delivered</option>
                        <option value="Cancelled" ${o.status==='Cancelled'?'selected':''}>Cancelled</option>
                    </select>
                </td>
                <td>${new Date(o.created_at).toLocaleDateString()}</td>
                <td>
                    <button class="btn-edit" onclick="viewOrderDetails(${o.id})"><i class="fas fa-eye"></i> Details</button>
                </td>
            `;
            tbody.appendChild(tr);
        });
    } catch (err) {
        console.error(err);
    }
}

async function updateOrderStatus(orderId, newStatus) {
    try {
        const res = await fetchWithAuth(`${API_URL}/admin/orders/${orderId}/status?status=${newStatus}`, {
            method: "PUT"
        });
        if (res.ok) {
            alert(`Order #${orderId} status changed to ${newStatus}`);
        } else {
            alert("Failed to update order status");
        }
    } catch (err) {
        console.error(err);
    }
}

async function viewOrderDetails(orderId) {
    try {
        const res = await fetchWithAuth(`${API_URL}/admin/orders`);
        const orders = await res.json();
        const order = orders.find(o => o.id === orderId);
        if (!order) return;

        const body = document.getElementById("order-modal-body");
        body.innerHTML = `
            <p><strong>Customer:</strong> ${order.user ? order.user.full_name : "Guest"} (${order.user ? order.user.email : ""})</p>
            <p><strong>Order Status:</strong> ${order.status}</p>
            <p><strong>Date Placed:</strong> ${new Date(order.created_at).toLocaleString()}</p>
            <hr style="margin:15px 0; border:none; border-top:1px solid #eee;">
            <h3>Ordered Items:</h3>
            <table class="data-table" style="margin-top:10px; box-shadow:none;">
                <thead>
                    <tr>
                        <th>Item</th>
                        <th>Qty</th>
                        <th>Price</th>
                    </tr>
                </thead>
                <tbody>
                    ${order.items.map(i => `
                        <tr>
                            <td>${i.product.name}</td>
                            <td>${i.quantity}</td>
                            <td>₹${(i.price_at_time * i.quantity).toFixed(2)}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
            <div style="margin-top:15px; text-align:right; font-size:16px;">
                <strong>Total Amount: ₹${order.total_amount.toFixed(2)}</strong>
            </div>
        `;
        document.getElementById("order-details-modal").style.display = "flex";
    } catch (err) {
        console.error(err);
    }
}

// 6. CUSTOMER MANAGEMENT
async function loadUsers() {
    try {
        const res = await fetchWithAuth(`${API_URL}/admin/users`);
        const users = await res.json();
        const tbody = document.getElementById("users-table-body");
        tbody.innerHTML = "";
        
        users.forEach(u => {
            const tr = document.createElement("tr");
            tr.innerHTML = `
                <td>${u.id}</td>
                <td><strong>${u.full_name}</strong></td>
                <td>${u.email}</td>
                <td><span style="padding:3px 8px; border-radius:4px; background:${u.is_admin ? '#e3f2fd' : '#e8f5e9'}; font-weight:bold;">${u.is_admin ? "Admin" : "Customer"}</span></td>
                <td>${new Date(u.created_at).toLocaleDateString()}</td>
                <td>
                    ${!u.is_admin ? `<button class="btn-delete" onclick="deleteCustomer(${u.id})"><i class="fas fa-trash"></i> Delete</button>` : `<small style="color:var(--text-light)">Protected</small>`}
                </td>
            `;
            tbody.appendChild(tr);
        });
    } catch (err) {
        console.error(err);
    }
}

async function deleteCustomer(userId) {
    if (!confirm("Are you sure you want to delete this customer account?")) return;
    try {
        const res = await fetchWithAuth(`${API_URL}/admin/users/${userId}`, { method: "DELETE" });
        if (res.ok) {
            alert("Customer account deleted");
            loadUsers();
        } else {
            alert("Failed to delete user");
        }
    } catch (err) {
        console.error(err);
    }
}

function getStatusBg(status) {
    switch (status) {
        case 'Delivered': return '#e8f5e9';
        case 'Shipped': return '#e3f2fd';
        case 'Processing': return '#fff3e0';
        case 'Cancelled': return '#ffebee';
        default: return '#f5f5f5';
    }
}
