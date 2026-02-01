const $ = (id) => document.getElementById(id);

function setActiveNav() {
  const page = document.body.dataset.page;
  document.querySelectorAll("nav a").forEach(a => {
    if (a.dataset.page === page) a.classList.add("active");
  });
}

const API = {
  async req(path, method = "GET", body = null, auth = true) {
    const headers = { "Content-Type": "application/json" };
    const token = localStorage.getItem("token");
    if (auth && token) headers.Authorization = "Bearer " + token;

    const res = await fetch(path, { method, headers, body: body ? JSON.stringify(body) : null });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || ("HTTP " + res.status));
    return data;
  }
};

function show(out, data) {
  if (out) out.textContent = JSON.stringify(data, null, 2);
}

//LOGIN PAGE
if ($("btnRegister")) {
  setActiveNav();
  const out = $("out");
  const tokenPreview = $("tokenPreview");

  const refresh = () => {
    const t = localStorage.getItem("token");
    tokenPreview.textContent = t ? (t.slice(0, 18) + "...") : "none";
  };
  refresh();

  $("btnRegister").onclick = async () => {
    try {
      const d = await API.req("/auth/register", "POST", {
        name: $("name").value,
        email: $("email").value,
        password: $("password").value
      }, false);
      localStorage.setItem("token", d.token);
      refresh();
      show(out, d);
    } catch (e) { show(out, { error: e.message }); }
  };

  $("btnLogin").onclick = async () => {
    try {
      const d = await API.req("/auth/login", "POST", {
        email: $("email").value,
        password: $("password").value
      }, false);
      localStorage.setItem("token", d.token);
      refresh();
      show(out, d);
    } catch (e) { show(out, { error: e.message }); }
  };

  $("btnLogout").onclick = () => {
    localStorage.removeItem("token");
    refresh();
    show(out, { ok: true });
  };
}

//PRODUCTS PAGE 
if ($("btnCreate")) {
  setActiveNav();
  const out = $("out");

  $("btnLoad").onclick = async () => {
    try { show(out, await API.req("/products")); }
    catch (e) { show(out, { error: e.message }); }
  };

  $("btnCreate").onclick = async () => {
    try {
      show(out, await API.req("/products", "POST", {
        name: $("pName").value,
        brand: $("pBrand").value,
        price: Number($("pPrice").value),
        stock: Number($("pStock").value),
        categoryId: $("pCategoryId").value
      }));
    } catch (e) { show(out, { error: e.message }); }
  };

  $("btnUpdate").onclick = async () => {
    try {
      const id = $("pId").value.trim();
      if (!id) return show(out, { error: "put product id" });

      const body = {};
      if ($("pName").value) body.name = $("pName").value;
      if ($("pBrand").value) body.brand = $("pBrand").value;
      if ($("pPrice").value) body.price = Number($("pPrice").value);
      if ($("pStock").value) body.stock = Number($("pStock").value);
      if ($("pCategoryId").value) body.categoryId = $("pCategoryId").value;

      show(out, await API.req("/products/" + id, "PATCH", body));
    } catch (e) { show(out, { error: e.message }); }
  };

  $("btnDelete").onclick = async () => {
    try {
      const id = $("pId").value.trim();
      if (!id) return show(out, { error: "put product id" });
      show(out, await API.req("/products/" + id, "DELETE"));
    } catch (e) { show(out, { error: e.message }); }
  };
}

// ORDERS PAGE
if ($("btnMyOrders")) {
  setActiveNav();
  const out = $("out");

  $("btnMyOrders").onclick = async () => {
    try { show(out, await API.req("/orders/my")); }
    catch (e) { show(out, { error: e.message }); }
  };
}

//ANALYTICS PAGE 
if ($("btnTopProducts")) {
  setActiveNav();
  const out = $("out");

  $("btnTopProducts").onclick = async () => {
    try { show(out, await API.req("/analytics/top-products")); }
    catch (e) { show(out, { error: e.message }); }
  };

  $("btnRevenueByCategory").onclick = async () => {
    try { show(out, await API.req("/analytics/revenue-by-category")); }
    catch (e) { show(out, { error: e.message }); }
  };
}
// ORDERS
if (document.getElementById("btnCreateOrder")) {
  const out = document.getElementById("out");

  document.getElementById("btnCreateOrder").onclick = async () => {
    try {
      const data = await API.req("/orders", "POST", {
        items: [{
          productId: document.getElementById("oProductId").value,
          qty: +document.getElementById("oQty").value
        }]
      });
      show(out, data);
    } catch (e) {
      show(out, { error: e.message });
    }
  };

  document.getElementById("btnMy").onclick = async () => {
    try {
      const data = await API.req("/orders/my");
      show(out, data);
    } catch (e) {
      show(out, { error: e.message });
    }
  };
}


//ANALYTICS
if (document.getElementById("btnTop")) {
  const out = document.getElementById("out");

  document.getElementById("btnTop").onclick = async () => {
    show(out, await API.req("/analytics/top-products"));
  };

  document.getElementById("btnRevenue").onclick = async () => {
    show(out, await API.req("/analytics/revenue-by-category"));
  };
}
