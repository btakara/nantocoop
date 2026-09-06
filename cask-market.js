(function () {
    const products = window.CASK_MARKET_PRODUCTS || [];
    const conditionLabels = window.CASK_CONDITIONS || {};

    const getProduct = () => {
        const params = new URLSearchParams(window.location.search);
        const id = params.get("id") || products[0]?.id;
        return products.find((product) => product.id === id) || products[0];
    };

    const conditionBadge = (rank) => `
        <span class="cask-condition-badge">
            <strong>${rank}</strong>
            <span>${conditionLabels[rank] || ""}</span>
        </span>
    `;

    const productCard = (product) => `
        <article class="cask-product-card">
            <a class="cask-product-photo" href="cask-market-detail.html?id=${encodeURIComponent(product.id)}">
                <img src="${product.image}" alt="${product.name}">
                <span>${product.status}</span>
            </a>
            <div class="cask-product-body">
                <p class="cask-product-type">${product.type}</p>
                <h3>${product.name}</h3>
                <dl class="cask-spec-list">
                    <div><dt>容量</dt><dd>${product.capacity}</dd></div>
                    <div><dt>樽種</dt><dd>${product.wood}</dd></div>
                    <div><dt>前使用</dt><dd>${product.previousUse}</dd></div>
                    <div><dt>数量</dt><dd>${product.quantity}</dd></div>
                    <div><dt>状態</dt><dd>${product.conditionText}</dd></div>
                    <div><dt>価格</dt><dd>${product.price}</dd></div>
                </dl>
                ${conditionBadge(product.conditionRank)}
                <a class="button secondary" href="cask-market-detail.html?id=${encodeURIComponent(product.id)}">詳細を見る</a>
            </div>
        </article>
    `;

    const renderList = () => {
        const mount = document.getElementById("caskProductList");
        if (!mount) return;
        mount.innerHTML = products.map(productCard).join("");
    };

    const renderDetail = () => {
        const mount = document.getElementById("caskProductDetail");
        if (!mount) return;
        const product = getProduct();
        if (!product) {
            mount.innerHTML = "<p>商品情報が見つかりません。</p>";
            return;
        }

        document.title = `${product.name} | CASK MARKET`;
        mount.innerHTML = `
            <div class="cask-detail-photo">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="cask-detail-body">
                <p class="eyebrow">CASK DETAIL</p>
                <h1>${product.name}</h1>
                <p class="cask-detail-price">${product.price}</p>
                ${conditionBadge(product.conditionRank)}
                <dl class="cask-detail-specs">
                    <div><dt>容量</dt><dd>${product.capacity}</dd></div>
                    <div><dt>樽種</dt><dd>${product.type}</dd></div>
                    <div><dt>木材</dt><dd>${product.wood}</dd></div>
                    <div><dt>前使用酒</dt><dd>${product.previousUse}</dd></div>
                    <div><dt>製造元</dt><dd>${product.maker}</dd></div>
                    <div><dt>使用年数</dt><dd>${product.yearsUsed}</dd></div>
                    <div><dt>数量</dt><dd>${product.quantity}</dd></div>
                    <div><dt>保管状態</dt><dd>${product.storage}</dd></div>
                    <div><dt>漏れの有無</dt><dd>${product.leakage}</dd></div>
                    <div><dt>補修歴</dt><dd>${product.repairHistory}</dd></div>
                </dl>
                <section class="cask-comment">
                    <h2>南灯製樽によるコメント</h2>
                    <p>${product.comment}</p>
                </section>
                <section class="cask-comment">
                    <h2>推奨用途</h2>
                    <p>${product.recommendedUse}</p>
                </section>
                <a class="button primary" href="#buy-form">購入申請へ進む</a>
            </div>
        `;

        const productNameInput = document.getElementById("purchaseProduct");
        if (productNameInput) {
            productNameInput.value = product.name;
        }
    };

    const handleForms = () => {
        document.querySelectorAll("[data-cask-form]").forEach((form) => {
            form.addEventListener("submit", (event) => {
                event.preventDefault();
                const message = form.querySelector(".cask-form-message");
                if (message) {
                    message.hidden = false;
                }
                form.reset();
            });
        });
    };

    renderList();
    renderDetail();
    handleForms();
})();
