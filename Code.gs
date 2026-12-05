<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>MiTienda.bio — Plataforma de Tiendas Virtuales</title>
  <!-- Tailwind CSS -->
  <script src="https://cdn.tailwindcss.com"></script>
  <!-- Google Fonts: Inter -->
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
  <!-- Lucide Icons -->
  <script src="https://unpkg.com/lucide@latest"></script>
  <script>
    tailwind.config = {
      theme: {
        extend: {
          fontFamily: {
            sans: ['Inter', 'sans-serif'],
          },
        },
      },
    };
  </script>
  <style>
    body {
      font-family: 'Inter', sans-serif;
      overflow-x: hidden;
    }
    /* Custom scrollbar for horizontal category pills */
    .no-scrollbar::-webkit-scrollbar {
      display: none;
    }
    .no-scrollbar {
      -ms-overflow-style: none;
      scrollbar-width: none;
    }
  </style>
</head>
<body class="bg-slate-50 text-slate-800 antialiased min-h-screen flex flex-col">

  <!-- TOP PLATFORM BAR: Role Switcher & Store Selector (Simulates Multi-User / Social Profile Experience) -->
  <header class="bg-slate-900 text-white sticky top-0 z-40 shadow-md border-b border-slate-800">
    <div class="max-w-7xl mx-auto px-3 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-2">
      <!-- Brand / Multi-Store Selector -->
      <div class="flex items-center gap-2 sm:gap-3">
        <div class="flex items-center gap-1.5 font-extrabold tracking-tight text-sm sm:text-base text-white">
          <span class="bg-indigo-600 text-white p-1.5 rounded-lg inline-flex items-center justify-center">
            <i data-lucide="store" class="w-4 h-4"></i>
          </span>
          <span>Tienda<span class="text-indigo-400">Social</span></span>
        </div>

        <span class="text-slate-600 hidden sm:inline">|</span>

        <!-- Store Profile Switcher -->
        <div class="flex items-center gap-1.5">
          <select id="store-selector" aria-label="Seleccionar perfil de tienda"
            class="bg-slate-800 text-slate-100 text-xs sm:text-sm rounded-lg px-2.5 py-1.5 border border-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 max-w-[155px] sm:max-w-[220px] truncate">
          </select>
          <button id="btn-new-store" title="Crear nueva tienda"
            class="bg-slate-800 hover:bg-slate-700 text-indigo-300 text-xs font-medium px-2.5 py-1.5 rounded-lg border border-slate-700 inline-flex items-center gap-1 transition">
            <i data-lucide="plus" class="w-3.5 h-3.5"></i>
            <span class="hidden md:inline">Nueva Tienda</span>
          </button>
        </div>
      </div>

      <!-- Role Switcher (Dueño vs Visitante) -->
      <div class="flex items-center bg-slate-800 p-1 rounded-xl border border-slate-700">
        <button id="role-visitor-btn"
          class="px-2.5 sm:px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold flex items-center gap-1.5 transition">
          <i data-lucide="eye" class="w-3.5 h-3.5"></i>
          <span>Modo Visitante</span>
        </button>
        <button id="role-owner-btn"
          class="px-2.5 sm:px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold flex items-center gap-1.5 transition">
          <i data-lucide="sliders" class="w-3.5 h-3.5"></i>
          <span>Modo Dueño</span>
        </button>
      </div>
    </div>
  </header>

  <!-- INLINE NOTIFICATION BANNER (Replaces alert/confirm) -->
  <div id="inline-banner-container" class="max-w-7xl w-full mx-auto px-3 sm:px-6 pt-3 hidden">
    <div id="inline-banner" class="rounded-xl p-3.5 border flex items-start sm:items-center justify-between gap-3 shadow-sm transition-all">
      <div class="flex items-start sm:items-center gap-2.5 text-sm font-medium">
        <i id="inline-banner-icon" data-lucide="info" class="w-5 h-5 shrink-0 mt-0.5 sm:mt-0"></i>
        <div id="inline-banner-text"></div>
      </div>
      <div id="inline-banner-actions" class="flex items-center gap-2 shrink-0"></div>
    </div>
  </div>

  <!-- NEW STORE CREATION BAR (Inline collapsible panel) -->
  <section id="new-store-panel" class="max-w-7xl w-full mx-auto px-3 sm:px-6 pt-4 hidden">
    <div class="bg-white rounded-2xl border border-indigo-200 shadow-sm p-4 sm:p-6">
      <div class="flex items-center justify-between mb-3">
        <h2 class="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
          <i data-lucide="sparkles" class="w-5 h-5 text-indigo-600"></i>
          Crear tu propio perfil de tienda
        </h2>
        <button id="close-new-store-btn" class="text-slate-400 hover:text-slate-600 p-1 rounded-lg">
          <i data-lucide="x" class="w-5 h-5"></i>
        </button>
      </div>
      <form id="create-store-form" class="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div>
          <label class="block text-xs font-semibold text-slate-600 mb-1">Nombre de tu negocio *</label>
          <input type="text" id="new-store-name" required placeholder="Ej. Café Andino"
            class="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none" />
        </div>
        <div>
          <label class="block text-xs font-semibold text-slate-600 mb-1">WhatsApp de pedidos *</label>
          <input type="tel" id="new-store-whatsapp" required placeholder="Ej. 51987654321"
            class="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none" />
        </div>
        <div class="flex items-end">
          <button type="submit"
            class="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 px-4 rounded-xl text-sm transition shadow-sm">
            Crear y abrir mi panel
          </button>
        </div>
      </form>
    </div>
  </section>

  <!-- MAIN CONTENT AREA -->
  <main class="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 py-5">

    <!-- ===================================================================== -->
    <!-- VIEW 1: VISITOR / CUSTOMER VIEW (PUBLIC STOREFRONT)                   -->
    <!-- ===================================================================== -->
    <div id="visitor-view" class="space-y-6">

      <!-- Storefront Profile Header -->
      <div class="bg-white rounded-2xl shadow-sm border border-slate-200/80 overflow-hidden">
        <div id="store-cover-banner" class="h-24 sm:h-32 w-full transition-colors duration-300" style="background-color: #4f46e5;"></div>
        <div class="px-4 sm:px-8 pb-6 -mt-12 sm:-mt-14 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div class="flex flex-col sm:flex-row sm:items-end gap-4">
            <div class="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-white p-1.5 shadow-md border border-slate-100 shrink-0">
              <img id="public-store-logo" src="" alt="Logotipo del negocio"
                onerror="this.src='https://placehold.co/200x200/e2e8f0/475569?text=Logo'"
                class="w-full h-full object-cover rounded-xl" />
            </div>
            <div class="pb-1">
              <div class="flex items-center gap-2 flex-wrap">
                <h1 id="public-store-name" class="text-xl sm:text-2xl font-extrabold text-slate-900"></h1>
                <span class="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                  <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Tienda verificada
                </span>
                <span id="public-sheets-live-badge" class="hidden inline-flex items-center gap-1 text-xs font-medium px-2.5 py-0.5 rounded-full bg-teal-50 text-teal-700 border border-teal-200">
                  <i data-lucide="refresh-cw" class="w-3 h-3"></i> Sincronizado con inventario en vivo
                </span>
              </div>
              <p id="public-store-bio" class="text-sm text-slate-600 mt-1 max-w-2xl"></p>
            </div>
          </div>

          <!-- Share & Cart Quick Actions -->
          <div class="flex items-center gap-2.5 self-start sm:self-end">
            <button id="btn-copy-public-link"
              class="px-3.5 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition">
              <i data-lucide="share-2" class="w-4 h-4"></i>
              <span>Compartir</span>
            </button>
            <button id="btn-open-cart-top"
              class="px-4 py-2.5 rounded-xl text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 shadow-sm transition"
              style="background-color: #4f46e5;">
              <i data-lucide="shopping-bag" class="w-4 h-4"></i>
              <span>Carrito</span>
              <span id="cart-badge-top" class="bg-white/20 text-white px-2 py-0.5 rounded-full text-xs font-bold">0</span>
            </button>
          </div>
        </div>
      </div>

      <!-- Category Filter Pills & Search -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div id="public-category-tabs" class="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          <!-- Injected by JS -->
        </div>
        <div class="relative w-full sm:w-64 shrink-0">
          <i data-lucide="search" class="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"></i>
          <input type="text" id="public-search-input" placeholder="Buscar producto..."
            class="w-full pl-9 pr-3.5 py-2 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
        </div>
      </div>

      <!-- Product Catalog Grid -->
      <div id="public-products-grid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
        <!-- Product cards injected by JS -->
      </div>

      <!-- Empty Catalog State -->
      <div id="public-empty-state" class="hidden bg-white rounded-2xl border border-slate-200 p-10 text-center">
        <div class="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 mx-auto flex items-center justify-center mb-3">
          <i data-lucide="package-open" class="w-6 h-6"></i>
        </div>
        <h3 class="text-base font-bold text-slate-800">No hay productos en esta categoría</h3>
        <p class="text-sm text-slate-500 mt-1">Prueba seleccionando otra categoría o cambia a "Modo Dueño" para agregar artículos.</p>
      </div>
    </div>

    <!-- ===================================================================== -->
    <!-- VIEW 2: OWNER / ADMIN DASHBOARD                                       -->
    <!-- ===================================================================== -->
    <div id="owner-view" class="hidden space-y-6">

      <!-- Owner Header & Shareable URL -->
      <div class="bg-white rounded-2xl p-4 sm:p-6 border border-slate-200 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <span class="text-xs font-bold uppercase tracking-wider text-indigo-600">Panel de Administración</span>
          <h1 class="text-xl sm:text-2xl font-extrabold text-slate-900 mt-0.5">Gestiona tu tienda virtual</h1>
          <p class="text-sm text-slate-500">Configura tu identidad, ordena tus categorías y publica tus productos.</p>
        </div>

        <!-- Shareable Store Link Box -->
        <div class="bg-slate-50 border border-slate-200 rounded-xl p-3 flex flex-col sm:flex-row sm:items-center gap-2.5">
          <div class="text-xs">
            <span class="block text-slate-500 font-medium">Enlace público de tu tienda:</span>
            <code id="owner-share-url" class="text-indigo-700 font-semibold break-all"></code>
          </div>
          <button id="btn-copy-owner-link"
            class="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold px-3.5 py-2 rounded-lg inline-flex items-center justify-center gap-1.5 shrink-0 transition">
            <i data-lucide="copy" class="w-3.5 h-3.5"></i>
            <span>Copiar enlace</span>
          </button>
        </div>
      </div>

      <!-- Owner Navigation Tabs -->
      <div class="flex items-center gap-2 border-b border-slate-200 overflow-x-auto no-scrollbar">
        <button data-owner-tab="identity"
          class="owner-tab-btn px-4 py-3 text-sm font-semibold border-b-2 border-indigo-600 text-indigo-600 whitespace-nowrap flex items-center gap-2">
          <i data-lucide="palette" class="w-4 h-4"></i>
          1. Identidad y WhatsApp
        </button>
        <button data-owner-tab="categories"
          class="owner-tab-btn px-4 py-3 text-sm font-semibold border-b-2 border-transparent text-slate-500 hover:text-slate-800 whitespace-nowrap flex items-center gap-2">
          <i data-lucide="folder-tree" class="w-4 h-4"></i>
          2. Categorías
        </button>
        <button data-owner-tab="catalog"
          class="owner-tab-btn px-4 py-3 text-sm font-semibold border-b-2 border-transparent text-slate-500 hover:text-slate-800 whitespace-nowrap flex items-center gap-2">
          <i data-lucide="package-plus" class="w-4 h-4"></i>
          3. Catálogo e Inventario
        </button>
        <button data-owner-tab="sheets"
          class="owner-tab-btn px-4 py-3 text-sm font-semibold border-b-2 border-transparent text-slate-500 hover:text-slate-800 whitespace-nowrap flex items-center gap-2">
          <i data-lucide="table-2" class="w-4 h-4"></i>
          4. Google Sheets y Pedidos
        </button>
      </div>

      <!-- TAB 1: STORE IDENTITY & WHATSAPP SETTINGS -->
      <section id="tab-identity" class="owner-tab-panel bg-white rounded-2xl p-4 sm:p-6 border border-slate-200 shadow-sm">
        <form id="store-settings-form" class="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <!-- Drag & Drop Logo Zone -->
          <div class="lg:col-span-4 flex flex-col">
            <label class="block text-sm font-bold text-slate-800 mb-2">Logotipo del negocio</label>
            <div id="logo-dropzone"
              class="border-2 border-dashed border-slate-300 hover:border-indigo-500 rounded-2xl p-5 flex flex-col items-center justify-center text-center cursor-pointer transition bg-slate-50/70 flex-1 min-h-[210px]">
              <img id="admin-logo-preview" src="" alt="Vista previa logo"
                onerror="this.src='https://placehold.co/200x200/e2e8f0/475569?text=Logo'"
                class="w-24 h-24 rounded-2xl object-cover shadow-sm border border-slate-200 mb-3 bg-white" />
              <p class="text-sm font-semibold text-slate-700">Arrastra y suelta tu logo aquí</p>
              <p class="text-xs text-slate-500 mt-1">o haz clic para seleccionar imagen (PNG, JPG)</p>
              <input type="file" id="logo-file-input" accept="image/*" class="hidden" />
            </div>
          </div>

          <!-- Business Details -->
          <div class="lg:col-span-8 space-y-4">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-bold text-slate-800 mb-1.5">Nombre de la tienda *</label>
                <input type="text" id="admin-store-name" required
                  class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none" />
              </div>
              <div>
                <label class="block text-sm font-bold text-slate-800 mb-1.5">WhatsApp para pedidos (con código país) *</label>
                <input type="tel" id="admin-store-whatsapp" required placeholder="Ej. 51999888777"
                  class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none" />
                <p class="text-xs text-slate-500 mt-1">Solo números. Ej: 51 para Perú + 9 dígitos.</p>
              </div>
            </div>

            <div>
              <label class="block text-sm font-bold text-slate-800 mb-1.5">Descripción corta o lema</label>
              <input type="text" id="admin-store-bio" placeholder="Ej. Entregas rápidas en toda la ciudad. ¡Haz tu pedido!"
                class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none" />
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-bold text-slate-800 mb-1.5">Color principal de tu marca</label>
                <div class="flex items-center gap-3">
                  <input type="color" id="admin-store-color" value="#4f46e5"
                    class="w-12 h-11 rounded-xl border border-slate-300 cursor-pointer p-1 bg-white" />
                  <span id="admin-color-hex" class="text-sm font-mono text-slate-600">#4f46e5</span>
                </div>
              </div>
              <div>
                <label class="block text-sm font-bold text-slate-800 mb-1.5">Símbolo de moneda</label>
                <select id="admin-store-currency"
                  class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none bg-white">
                  <option value="S/">S/ (Soles - Perú)</option>
                  <option value="$">$ (Dólares / Pesos)</option>
                  <option value="€">€ (Euros)</option>
                </select>
              </div>
            </div>

            <div class="pt-2 flex justify-end">
              <button type="submit"
                class="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-2.5 rounded-xl text-sm inline-flex items-center gap-2 shadow-sm transition">
                <i data-lucide="save" class="w-4 h-4"></i>
                Guardar cambios de tienda
              </button>
            </div>
          </div>
        </form>
      </section>

      <!-- TAB 2: CATEGORIES MANAGEMENT (Create categories first) -->
      <section id="tab-categories" class="owner-tab-panel hidden bg-white rounded-2xl p-4 sm:p-6 border border-slate-200 shadow-sm space-y-5">
        <div class="max-w-xl">
          <h2 class="text-base font-bold text-slate-900">Organiza tus categorías de productos</h2>
          <p class="text-sm text-slate-500 mt-0.5">Crea primero las secciones de tu tienda (ej. Ofertas, Bebidas, Combos) para clasificar tu catálogo.</p>

          <form id="add-category-form" class="mt-4 flex gap-2">
            <input type="text" id="new-category-name" required placeholder="Nombre de nueva categoría..."
              class="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none" />
            <button type="submit"
              class="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-4 py-2.5 rounded-xl text-sm inline-flex items-center gap-1.5 shrink-0 transition">
              <i data-lucide="plus" class="w-4 h-4"></i>
              Agregar
            </button>
          </form>
        </div>

        <div>
          <h3 class="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Categorías actuales (puedes reordenarlas o eliminarlas)</h3>
          <div id="admin-categories-list" class="flex flex-wrap gap-2.5">
            <!-- Category badges injected by JS -->
          </div>
        </div>
      </section>

      <!-- TAB 3: CATALOG & INVENTORY MANAGEMENT -->
      <section id="tab-catalog" class="owner-tab-panel hidden space-y-6">
        <!-- Add Product Card -->
        <div class="bg-white rounded-2xl p-4 sm:p-6 border border-slate-200 shadow-sm">
          <h2 class="text-base font-bold text-slate-900 mb-4 flex items-center gap-2">
            <i data-lucide="plus-circle" class="w-5 h-5 text-indigo-600"></i>
            Agregar nuevo producto al catálogo
          </h2>

          <form id="add-product-form" class="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <!-- Left: Drag & Drop Photo + Visual AI Image Enhancer Controls -->
            <div class="lg:col-span-5 space-y-3">
              <label class="block text-sm font-bold text-slate-800">Fotografía del producto</label>
              <div id="product-dropzone"
                class="border-2 border-dashed border-slate-300 hover:border-indigo-500 rounded-2xl p-4 flex flex-col items-center justify-center text-center cursor-pointer transition bg-slate-50/70">
                <div class="w-full h-44 rounded-xl overflow-hidden bg-slate-200 mb-3 flex items-center justify-center relative">
                  <img id="product-image-preview"
                    src="https://placehold.co/600x400/e2e8f0/64748b?text=Arrastra+tu+foto+aquí"
                    alt="Vista previa producto"
                    class="w-full h-full object-cover transition-all duration-200" />
                </div>
                <p class="text-xs font-semibold text-slate-700">Arrastra una imagen o haz clic para subir</p>
                <input type="file" id="product-file-input" accept="image/*" class="hidden" />
              </div>

              <!-- Quick Image Enhancement Sliders (Brightness, Contrast, Sharpness/Saturation) -->
              <div class="bg-slate-50 p-3.5 rounded-xl border border-slate-200 space-y-2.5">
                <div class="flex items-center justify-between">
                  <span class="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                    <i data-lucide="wand-2" class="w-3.5 h-3.5 text-indigo-600"></i>
                    Mejora visual de fotografía
                  </span>
                  <button type="button" id="btn-auto-enhance-img"
                    class="text-xs font-semibold text-indigo-600 hover:text-indigo-800">
                    Auto-mejorar
                  </button>
                </div>
                <div class="grid grid-cols-3 gap-2 text-xs">
                  <div>
                    <label class="block text-slate-500 mb-0.5">Brillo</label>
                    <input type="range" id="img-brightness" min="70" max="140" value="100" class="w-full accent-indigo-600" />
                  </div>
                  <div>
                    <label class="block text-slate-500 mb-0.5">Contraste</label>
                    <input type="range" id="img-contrast" min="70" max="140" value="100" class="w-full accent-indigo-600" />
                  </div>
                  <div>
                    <label class="block text-slate-500 mb-0.5">Nitidez / Color</label>
                    <input type="range" id="img-saturate" min="70" max="150" value="100" class="w-full accent-indigo-600" />
                  </div>
                </div>
              </div>
            </div>

            <!-- Right: Product Info & AI Description Assistant -->
            <div class="lg:col-span-7 space-y-4">
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label class="block text-sm font-bold text-slate-800 mb-1">Nombre del producto *</label>
                  <input type="text" id="prod-name" required placeholder="Ej. Combo Hamburguesa Clásica"
                    class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none" />
                </div>
                <div>
                  <label class="block text-sm font-bold text-slate-800 mb-1">Categoría *</label>
                  <select id="prod-category" required
                    class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none bg-white">
                  </select>
                </div>
              </div>

              <div class="grid grid-cols-2 gap-4">
                <div>
                  <label class="block text-sm font-bold text-slate-800 mb-1">Precio *</label>
                  <input type="number" id="prod-price" step="0.10" min="0" required placeholder="25.00"
                    class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none" />
                </div>
                <div>
                  <label class="block text-sm font-bold text-slate-800 mb-1">Stock disponible *</label>
                  <input type="number" id="prod-stock" min="0" required placeholder="15"
                    class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none" />
                </div>
              </div>

              <div>
                <div class="flex items-center justify-between mb-1">
                  <label class="block text-sm font-bold text-slate-800">Descripción breve</label>
                  <button type="button" id="btn-ai-description"
                    class="inline-flex items-center gap-1.5 text-xs font-semibold bg-indigo-50 hover:bg-indigo-100 text-indigo-700 px-2.5 py-1 rounded-lg border border-indigo-200 transition">
                    <i data-lucide="sparkles" class="w-3.5 h-3.5"></i>
                    Mejorar descripción con IA
                  </button>
                </div>
                <textarea id="prod-description" rows="3" placeholder="Escribe detalles clave del producto o usa el botón de IA para redactarlo..."
                  class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"></textarea>
              </div>

              <div class="pt-1 flex justify-end">
                <button type="submit"
                  class="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-2.5 rounded-xl text-sm inline-flex items-center gap-2 shadow-sm transition">
                  <i data-lucide="plus" class="w-4 h-4"></i>
                  Publicar en el catálogo
                </button>
              </div>
            </div>
          </form>
        </div>

        <!-- Inventory & Price Management Table -->
        <div class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div class="p-4 sm:p-6 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 class="text-base font-bold text-slate-900">Inventario, Precios y Stock</h3>
              <p class="text-xs text-slate-500">Edita los precios o cantidades directamente; los cambios se reflejan al instante en la tienda.</p>
            </div>
            <span id="admin-product-count" class="text-xs font-semibold bg-slate-100 text-slate-700 px-3 py-1 rounded-full self-start sm:self-center">
              0 productos
            </span>
          </div>

          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse">
              <thead>
                <tr class="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider border-b border-slate-200">
                  <th class="py-3 px-4 font-semibold">Producto</th>
                  <th class="py-3 px-4 font-semibold">Categoría</th>
                  <th class="py-3 px-4 font-semibold">Precio</th>
                  <th class="py-3 px-4 font-semibold">Stock</th>
                  <th class="py-3 px-4 font-semibold text-right">Acciones</th>
                </tr>
              </thead>
              <tbody id="admin-products-tbody" class="divide-y divide-slate-100 text-sm">
                <!-- Rows injected by JS -->
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <!-- TAB 4: GOOGLE SHEETS & ORDERS LOG -->
      <section id="tab-sheets" class="owner-tab-panel hidden space-y-6">
        <!-- Connection Card -->
        <div class="bg-white rounded-2xl p-4 sm:p-6 border border-slate-200 shadow-sm space-y-5">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 class="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
                <i data-lucide="database" class="w-5 h-5 text-emerald-600"></i>
                Conectar con Google Sheets (Base de Datos y Pedidos)
              </h2>
              <p class="text-sm text-slate-500 mt-0.5">
                Registra automáticamente cada pedido en tu hoja de cálculo y actualiza precios y stock en tiempo real.
              </p>
            </div>
            <button type="button" id="btn-open-script-modal"
              class="bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-xl inline-flex items-center gap-2 shrink-0 transition shadow-xs">
              <i data-lucide="code-2" class="w-4 h-4 text-emerald-400"></i>
              <span>Ver Código Apps Script</span>
            </button>
          </div>

          <form id="sheets-url-form" class="space-y-3">
            <label class="block text-xs font-bold uppercase tracking-wider text-slate-600">
              URL de Aplicación Web (Google Apps Script)
            </label>
            <div class="flex flex-col sm:flex-row gap-2.5">
              <input type="url" id="admin-sheets-url"
                placeholder="https://script.google.com/macros/s/AKfycbx.../exec"
                class="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-mono focus:ring-2 focus:ring-emerald-500 focus:outline-none" />
              <button type="submit"
                class="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-5 py-2.5 rounded-xl text-sm inline-flex items-center justify-center gap-1.5 shrink-0 transition">
                <i data-lucide="save" class="w-4 h-4"></i>
                Guardar URL
              </button>
            </div>
          </form>

          <!-- Sync Actions -->
          <div class="pt-3 border-t border-slate-100 flex flex-wrap items-center gap-3">
            <button type="button" id="btn-sync-from-sheets"
              class="bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 font-semibold px-4 py-2.5 rounded-xl text-xs sm:text-sm inline-flex items-center gap-2 transition">
              <i data-lucide="download-cloud" class="w-4 h-4"></i>
              <span>Probar Conexión y Traer Precios/Stock de Sheets</span>
            </button>

            <button type="button" id="btn-push-to-sheets"
              class="bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 font-semibold px-4 py-2.5 rounded-xl text-xs sm:text-sm inline-flex items-center gap-2 transition">
              <i data-lucide="upload-cloud" class="w-4 h-4"></i>
              <span>Subir Catálogo Local a Sheets</span>
            </button>
          </div>
        </div>

        <!-- Order History Log Table -->
        <div class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div class="p-4 sm:p-6 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 class="text-base font-bold text-slate-900">Historial de Pedidos Recibidos</h3>
              <p class="text-xs text-slate-500">Registro automático de ventas enviadas por WhatsApp y sincronizadas con Google Sheets.</p>
            </div>
            <span id="admin-orders-count" class="text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 px-3 py-1 rounded-full self-start sm:self-center">
              0 pedidos
            </span>
          </div>

          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse">
              <thead>
                <tr class="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider border-b border-slate-200">
                  <th class="py-3 px-4 font-semibold">Código / Fecha</th>
                  <th class="py-3 px-4 font-semibold">Cliente</th>
                  <th class="py-3 px-4 font-semibold">Detalle del Pedido</th>
                  <th class="py-3 px-4 font-semibold">Total</th>
                  <th class="py-3 px-4 font-semibold">Estado Sync</th>
                </tr>
              </thead>
              <tbody id="admin-orders-tbody" class="divide-y divide-slate-100 text-sm">
                <!-- Orders injected by JS -->
              </tbody>
            </table>
          </div>
        </div>
      </section>

    </div>
  </main>

  <!-- MODAL: GOOGLE APPS SCRIPT SETUP & CODE -->
  <div id="script-modal-backdrop" class="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 hidden flex items-center justify-center p-3 sm:p-6">
    <div class="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
      <div class="p-4 sm:p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
        <div class="flex items-center gap-2">
          <span class="bg-emerald-600 text-white p-1.5 rounded-lg">
            <i data-lucide="file-code-2" class="w-4 h-4"></i>
          </span>
          <h3 class="text-base sm:text-lg font-extrabold text-slate-900">Script para Google Sheets (Code.gs)</h3>
        </div>
        <button id="btn-close-script-modal" class="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-200/70">
          <i data-lucide="x" class="w-5 h-5"></i>
        </button>
      </div>

      <div class="p-4 sm:p-6 overflow-y-auto space-y-4 text-sm">
        <div class="bg-indigo-50 border border-indigo-200 rounded-xl p-4 space-y-2 text-indigo-950">
          <p class="font-bold text-xs uppercase tracking-wider text-indigo-700">Instrucciones rápidas (3 pasos):</p>
          <ol class="list-decimal list-inside space-y-1 text-xs sm:text-sm">
            <li>Abre una hoja nueva en <strong>Google Sheets</strong> y ve al menú <strong>Extensiones &gt; Apps Script</strong>.</li>
            <li>Borra el contenido actual, pega el código de abajo y haz clic en <strong>Implementar &gt; Nueva implementación</strong>.</li>
            <li>Selecciona tipo <strong>Aplicación web</strong>, en "Quién tiene acceso" elige <strong>Cualquier usuario</strong>, copia la URL generada y pégala en tu tienda.</li>
          </ol>
        </div>

        <div class="relative">
          <button type="button" id="btn-copy-gas-code"
            class="absolute top-3 right-3 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-3 py-1.5 rounded-lg inline-flex items-center gap-1.5 shadow-sm transition">
            <i data-lucide="copy" class="w-3.5 h-3.5"></i>
            <span>Copiar Código</span>
          </button>
          <pre id="gas-code-block" class="bg-slate-900 text-emerald-300 p-4 pt-12 rounded-xl text-xs font-mono overflow-x-auto leading-relaxed"></pre>
        </div>
      </div>
    </div>
  </div>

  <!-- FLOATING MOBILE CART BUTTON (Visible only in Visitor mode when cart has items) -->
  <button id="floating-cart-btn"
    class="fixed bottom-5 right-5 z-30 hidden sm:hidden text-white font-bold px-4 py-3.5 rounded-2xl shadow-lg flex items-center gap-2.5 transition transform active:scale-95"
    style="background-color: #4f46e5;">
    <i data-lucide="shopping-cart" class="w-5 h-5"></i>
    <span id="floating-cart-count">0</span>
    <span>•</span>
    <span id="floating-cart-total">S/ 0.00</span>
  </button>

  <!-- SLIDE-OVER SHOPPING CART DRAWER -->
  <div id="cart-drawer-backdrop" class="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 hidden transition-opacity">
    <aside id="cart-drawer"
      class="fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl flex flex-col justify-between transform translate-x-full transition-transform duration-300">
      
      <!-- Cart Header -->
      <div class="p-4 sm:p-5 border-b border-slate-200 flex items-center justify-between">
        <div class="flex items-center gap-2">
          <i data-lucide="shopping-bag" class="w-5 h-5 text-indigo-600"></i>
          <h2 class="text-lg font-extrabold text-slate-900">Tu Pedido</h2>
        </div>
        <button id="btn-close-cart" class="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100">
          <i data-lucide="x" class="w-5 h-5"></i>
        </button>
      </div>

      <!-- Cart Items List -->
      <div id="cart-items-container" class="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3">
        <!-- Items injected by JS -->
      </div>

      <!-- Cart Footer & WhatsApp Checkout -->
      <div id="cart-footer" class="p-4 sm:p-5 border-t border-slate-200 bg-slate-50 space-y-3">
        <div class="space-y-2">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">Tu nombre *</label>
              <input type="text" id="customer-name" placeholder="Ej. María Gómez"
                class="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none" />
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">Tu celular / WhatsApp *</label>
              <input type="tel" id="customer-phone" placeholder="Ej. 987654321"
                class="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none" />
            </div>
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">Dirección de entrega o nota (opcional)</label>
            <input type="text" id="customer-note" placeholder="Ej. Av. Larco 450, pagaré con Yape"
              class="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none" />
          </div>
        </div>

        <div class="flex items-center justify-between pt-1">
          <span class="text-sm font-semibold text-slate-600">Total a pagar:</span>
          <span id="cart-total-amount" class="text-xl font-extrabold text-slate-900">S/ 0.00</span>
        </div>

        <button id="btn-checkout-whatsapp"
          class="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 px-4 rounded-xl text-sm flex items-center justify-center gap-2 shadow-md transition">
          <i data-lucide="message-circle" class="w-5 h-5"></i>
          <span>Realizar pedido por WhatsApp</span>
        </button>
        <p class="text-[11px] text-center text-slate-500">
          Al confirmar, tu pedido se registrará automáticamente y se abrirá WhatsApp.
        </p>
      </div>
    </aside>
  </div>

  <!-- FOOTER -->
  <footer class="border-t border-slate-200 bg-white mt-12 py-6 px-4 text-center text-xs text-slate-500">
    <p>Prototipo Fase 2 — Plataforma Multi-Tienda Virtual con integración Google Sheets & Apps Script lista para GitHub Pages.</p>
  </footer>

  <!-- APPLICATION LOGIC -->
  <script>
    /**
     * READY-TO-PASTE GOOGLE APPS SCRIPT TEMPLATE (Code.gs)
     */
    const GOOGLE_APPS_SCRIPT_TEMPLATE = `// ============================================================================
// CONECTOR GOOGLE SHEETS <-> TIENDA VIRTUAL (Code.gs)
// Crea automáticamente las hojas "Pedidos" y "Inventario"
// ============================================================================

function doGet(e) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var invSheet = getOrCreateSheet(ss, 'Inventario', ['ID', 'Producto', 'Categoria', 'Precio', 'Stock', 'Descripcion', 'Imagen']);
  var data = invSheet.getDataRange().getValues();
  var products = [];

  for (var i = 1; i < data.length; i++) {
    if (!data[i][0]) continue;
    products.push({
      id: String(data[i][0]),
      name: String(data[i][1]),
      category: String(data[i][2] || 'General'),
      price: Number(data[i][3]) || 0,
      stock: Number(data[i][4]) || 0,
      description: String(data[i][5] || ''),
      image: String(data[i][6] || '')
    });
  }

  return ContentService
    .createTextOutput(JSON.stringify({ status: 'ok', products: products }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var payload = JSON.parse(e.postData.contents);

  // Acción 1: Registrar un nuevo pedido y descontar stock
  if (payload.action === 'NEW_ORDER') {
    var orderSheet = getOrCreateSheet(ss, 'Pedidos', ['Codigo', 'Fecha', 'Cliente', 'Telefono', 'Direccion_Nota', 'Productos', 'Total', 'Estado']);
    var order = payload.order;
    orderSheet.appendRow([
      order.orderId,
      order.date,
      order.customerName,
      order.customerPhone,
      order.address,
      order.itemsText,
      order.total,
      'Pendiente'
    ]);

    // Descontar stock en la hoja Inventario si existe el producto
    var invSheet = getOrCreateSheet(ss, 'Inventario', ['ID', 'Producto', 'Categoria', 'Precio', 'Stock', 'Descripcion', 'Imagen']);
    var invData = invSheet.getDataRange().getValues();
    if (order.items && order.items.length) {
      order.items.forEach(function(item) {
        for (var i = 1; i < invData.length; i++) {
          if (String(invData[i][0]) === String(item.productId)) {
            var currentStock = Number(invData[i][4]) || 0;
            invSheet.getRange(i + 1, 5).setValue(Math.max(0, currentStock - item.qty));
          }
        }
      });
    }

    return ContentService
      .createTextOutput(JSON.stringify({ status: 'ok', message: 'Pedido registrado' }))
      .setMimeType(ContentService.MimeType.JSON);
  }

  // Acción 2: Subir o sincronizar catálogo local hacia Google Sheets
  if (payload.action === 'SYNC_CATALOG') {
    var invSheet = getOrCreateSheet(ss, 'Inventario', ['ID', 'Producto', 'Categoria', 'Precio', 'Stock', 'Descripcion', 'Imagen']);
    invSheet.clearContents();
    invSheet.appendRow(['ID', 'Producto', 'Categoria', 'Precio', 'Stock', 'Descripcion', 'Imagen']);

    (payload.products || []).forEach(function(p) {
      invSheet.appendRow([p.id, p.name, p.category, p.price, p.stock, p.description || '', p.image || '']);
    });

    return ContentService
      .createTextOutput(JSON.stringify({ status: 'ok', message: 'Catálogo sincronizado' }))
      .setMimeType(ContentService.MimeType.JSON);
  }

  return ContentService
    .createTextOutput(JSON.stringify({ status: 'error', message: 'Acción no reconocida' }))
    .setMimeType(ContentService.MimeType.JSON);
}

function getOrCreateSheet(ss, name, headers) {
  var sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
    sheet.appendRow(headers);
  }
  return sheet;
}`;

    /**
     * INITIAL DEMO DATA (Multi-store architecture ready for Firebase in Phase 3)
     */
    const DEFAULT_STORES = {
      'dulce-mordida': {
        id: 'dulce-mordida',
        name: 'Dulce Mordida Pastelería',
        bio: 'Postres artesanales horneados cada mañana. Entregas rápidas y pedidos personalizados.',
        whatsapp: '51987654321',
        sheetsUrl: '',
        color: '#e11d48',
        currency: 'S/',
        logo: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=300&q=80',
        categories: ['Tortas', 'Cupcakes', 'Bebidas', 'Ofertas'],
        orders: [],
        products: [
          {
            id: 'p1',
            name: 'Torta Tres Leches Clásica',
            category: 'Tortas',
            price: 45.00,
            stock: 8,
            description: 'Bizcochuelo esponjoso bañado en nuestra mezcla secreta de tres leches con crema chantilly y canela.',
            image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80',
            filters: { brightness: 105, contrast: 105, saturate: 110 }
          },
          {
            id: 'p2',
            name: 'Caja x6 Cupcakes Red Velvet',
            category: 'Cupcakes',
            price: 28.00,
            stock: 12,
            description: 'Suaves cupcakes de terciopelo rojo coronados con frosting cremoso de queso crema.',
            image: 'https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?auto=format&fit=crop&w=600&q=80',
            filters: { brightness: 100, contrast: 105, saturate: 115 }
          },
          {
            id: 'p3',
            name: 'Frappé de Caramelo y Café',
            category: 'Bebidas',
            price: 14.50,
            stock: 20,
            description: 'Café pasado frío batido con hielo, leche fresca y salsa artesanal de caramelo.',
            image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&q=80',
            filters: { brightness: 102, contrast: 104, saturate: 105 }
          },
          {
            id: 'p4',
            name: 'Combo Merienda para Dos',
            category: 'Ofertas',
            price: 34.00,
            stock: 0,
            description: '2 porciones de torta del día + 2 cafés americanos o frappés a elección.',
            image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80',
            filters: { brightness: 100, contrast: 100, saturate: 100 }
          }
        ]
      },
      'urban-tech': {
        id: 'urban-tech',
        name: 'UrbanTech Store Perú',
        bio: 'Gadgets, audio y accesorios minimalistas para potenciar tu espacio de trabajo.',
        whatsapp: '51912345678',
        sheetsUrl: '',
        color: '#2563eb',
        currency: 'S/',
        logo: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=300&q=80',
        categories: ['Audio', 'Accesorios', 'Ofertas'],
        orders: [],
        products: [
          {
            id: 't1',
            name: 'Audífonos Inalámbricos ANC Pro',
            category: 'Audio',
            price: 189.00,
            stock: 6,
            description: 'Cancelación activa de ruido, 30 horas de batería y almohadillas ultra cómodas.',
            image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80',
            filters: { brightness: 100, contrast: 108, saturate: 105 }
          },
          {
            id: 't2',
            name: 'Teclado Mecánico Compacto 65%',
            category: 'Accesorios',
            price: 220.00,
            stock: 4,
            description: 'Switches táctiles silenciosos, retroiluminación cálida y conexión Bluetooth multi-dispositivo.',
            image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=600&q=80',
            filters: { brightness: 105, contrast: 105, saturate: 100 }
          }
        ]
      }
    };

    /**
     * APPLICATION STATE
     */
    const STORAGE_KEY = 'tiendasocial_phase2_data_v1';
    let appState = {
      stores: {},
      activeStoreId: 'dulce-mordida',
      role: 'visitor', // 'visitor' | 'owner'
      selectedCategory: 'Todas',
      searchQuery: '',
      cart: [] // [{ productId, qty }]
    };

    // Temporary image holder for new product creation
    let tempProductImage = 'https://placehold.co/600x400/e2e8f0/64748b?text=Producto';
    let tempLogoImage = '';

    /**
     * INITIALIZATION & STORAGE
     */
    function loadState() {
      try {
        const saved = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('tiendasocial_phase1_data_v1');
        if (saved) {
          const parsed = JSON.parse(saved);
          appState.stores = parsed.stores || JSON.parse(JSON.stringify(DEFAULT_STORES));
          // Ensure Phase 2 fields exist on migrated stores
          Object.values(appState.stores).forEach(s => {
            if (typeof s.sheetsUrl === 'undefined') s.sheetsUrl = '';
            if (!Array.isArray(s.orders)) s.orders = [];
          });
          appState.activeStoreId = parsed.activeStoreId && appState.stores[parsed.activeStoreId]
            ? parsed.activeStoreId
            : Object.keys(appState.stores)[0];
        } else {
          appState.stores = JSON.parse(JSON.stringify(DEFAULT_STORES));
        }

        // Check URL param ?tienda=slug to simulate visiting a shared store link
        const urlParams = new URLSearchParams(window.location.search);
        const storeParam = urlParams.get('tienda');
        if (storeParam && appState.stores[storeParam]) {
          appState.activeStoreId = storeParam;
          appState.role = 'visitor';
        }
      } catch (err) {
        console.error('Error loading state:', err);
        appState.stores = JSON.parse(JSON.stringify(DEFAULT_STORES));
      }
    }

    function saveState() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({
          stores: appState.stores,
          activeStoreId: appState.activeStoreId
        }));
      } catch (err) {
        showBanner('No se pudo guardar en memoria local (posible imagen muy pesada). Usa imágenes más ligeras.', 'warning');
      }
    }

    function getCurrentStore() {
      return appState.stores[appState.activeStoreId];
    }

    /**
     * INLINE NOTIFICATION BANNER (No alert/confirm allowed)
     */
    let bannerTimeout = null;
    function showBanner(message, type = 'success', actionHtml = '') {
      const container = document.getElementById('inline-banner-container');
      const banner = document.getElementById('inline-banner');
      const textEl = document.getElementById('inline-banner-text');
      const actionsEl = document.getElementById('inline-banner-actions');
      const iconEl = document.getElementById('inline-banner-icon');

      const styles = {
        success: 'bg-emerald-50 border-emerald-200 text-emerald-900',
        info: 'bg-indigo-50 border-indigo-200 text-indigo-900',
        warning: 'bg-amber-50 border-amber-200 text-amber-900',
        error: 'bg-rose-50 border-rose-200 text-rose-900'
      };

      const icons = {
        success: 'check-circle-2',
        info: 'info',
        warning: 'alert-triangle',
        error: 'alert-circle'
      };

      banner.className = `rounded-xl p-3.5 border flex items-start sm:items-center justify-between gap-3 shadow-sm transition-all ${styles[type] || styles.info}`;
      iconEl.setAttribute('data-lucide', icons[type] || 'info');
      textEl.innerHTML = message;
      actionsEl.innerHTML = actionHtml + `
        <button onclick="hideBanner()" class="p-1 rounded-lg opacity-70 hover:opacity-100" aria-label="Cerrar notificación">
          <i data-lucide="x" class="w-4 h-4"></i>
        </button>
      `;

      container.classList.remove('hidden');
      lucide.createIcons();

      if (bannerTimeout) clearTimeout(bannerTimeout);
      if (!actionHtml) {
        bannerTimeout = setTimeout(hideBanner, 5500);
      }
    }

    function hideBanner() {
      document.getElementById('inline-banner-container').classList.add('hidden');
    }

    /**
     * CLIPBOARD HELPER (Uses document.execCommand('copy') for iFrame compatibility)
     */
    function copyToClipboard(text, successMsg) {
      const tempInput = document.createElement('textarea');
      tempInput.value = text;
      tempInput.style.position = 'fixed';
      tempInput.style.opacity = '0';
      document.body.appendChild(tempInput);
      tempInput.select();
      try {
        document.execCommand('copy');
        showBanner(successMsg, 'success');
      } catch (err) {
        showBanner('No se pudo copiar automáticamente. Selecciona el enlace manualmente.', 'warning');
      }
      document.body.removeChild(tempInput);
    }

    function getShareableUrl(storeId) {
      const baseUrl = window.location.href.split('?')[0];
      return `${baseUrl}?tienda=${storeId}`;
    }

    /**
     * IMAGE COMPRESSION & DRAG-AND-DROP HELPER
     */
    function processImageFile(file, maxWidth, callback) {
      if (!file || !file.type.startsWith('image/')) {
        showBanner('Por favor selecciona un archivo de imagen válido (JPG, PNG, WebP).', 'error');
        return;
      }
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          const scale = Math.min(1, maxWidth / img.width);
          canvas.width = img.width * scale;
          canvas.height = img.height * scale;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          // Compress as JPEG to keep localStorage fast and lightweight
          const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.82);
          callback(compressedDataUrl);
        };
        img.src = e.target.result;
      };
      reader.readAsDataURL(file);
    }

    /**
     * RENDERING FUNCTIONS
     */
    function renderStoreSelector() {
      const select = document.getElementById('store-selector');
      select.innerHTML = Object.values(appState.stores)
        .map(s => `<option value="${s.id}" ${s.id === appState.activeStoreId ? 'selected' : ''}>${s.name}</option>`)
        .join('');
    }

    function renderRoleUI() {
      const visitorBtn = document.getElementById('role-visitor-btn');
      const ownerBtn = document.getElementById('role-owner-btn');
      const visitorView = document.getElementById('visitor-view');
      const ownerView = document.getElementById('owner-view');

      if (appState.role === 'visitor') {
        visitorBtn.className = 'px-2.5 sm:px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold flex items-center gap-1.5 bg-indigo-600 text-white shadow-xs transition';
        ownerBtn.className = 'px-2.5 sm:px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold flex items-center gap-1.5 text-slate-300 hover:text-white transition';
        visitorView.classList.remove('hidden');
        ownerView.classList.add('hidden');
        renderVisitorStorefront();
      } else {
        ownerBtn.className = 'px-2.5 sm:px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold flex items-center gap-1.5 bg-indigo-600 text-white shadow-xs transition';
        visitorBtn.className = 'px-2.5 sm:px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold flex items-center gap-1.5 text-slate-300 hover:text-white transition';
        ownerView.classList.remove('hidden');
        visitorView.classList.add('hidden');
        renderOwnerDashboard();
      }
      updateCartUI();
      lucide.createIcons();
    }

    /**
     * VISITOR VIEW RENDERING
     */
    function renderVisitorStorefront() {
      const store = getCurrentStore();
      document.getElementById('store-cover-banner').style.backgroundColor = store.color;
      document.getElementById('public-store-logo').src = store.logo;
      document.getElementById('public-store-name').textContent = store.name;
      document.getElementById('public-store-bio').textContent = store.bio || '';
      document.getElementById('btn-open-cart-top').style.backgroundColor = store.color;
      document.getElementById('floating-cart-btn').style.backgroundColor = store.color;

      // Show "Sincronizado con inventario en vivo" badge if Sheets URL is configured
      const liveBadge = document.getElementById('public-sheets-live-badge');
      if (store.sheetsUrl && store.sheetsUrl.trim() !== '') {
        liveBadge.classList.remove('hidden');
      } else {
        liveBadge.classList.add('hidden');
      }

      // Render Category Filter Pills
      const tabsContainer = document.getElementById('public-category-tabs');
      const allCategories = ['Todas', ...store.categories];
      tabsContainer.innerHTML = allCategories.map(cat => {
        const isActive = appState.selectedCategory === cat;
        const activeStyle = isActive
          ? `background-color: ${store.color}; color: #ffffff; border-color: ${store.color};`
          : `background-color: #ffffff; color: #334155; border-color: #e2e8f0;`;
        return `
          <button onclick="selectPublicCategory('${cat.replace(/'/g, "\\'")}')"
            style="${activeStyle}"
            class="px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold border whitespace-nowrap transition shadow-2xs">
            ${cat}
          </button>
        `;
      }).join('');

      // Filter products
      const filteredProducts = store.products.filter(p => {
        const matchesCat = appState.selectedCategory === 'Todas' || p.category === appState.selectedCategory;
        const matchesSearch = p.name.toLowerCase().includes(appState.searchQuery.toLowerCase()) ||
                              (p.description && p.description.toLowerCase().includes(appState.searchQuery.toLowerCase()));
        return matchesCat && matchesSearch;
      });

      const grid = document.getElementById('public-products-grid');
      const emptyState = document.getElementById('public-empty-state');

      if (filteredProducts.length === 0) {
        grid.innerHTML = '';
        emptyState.classList.remove('hidden');
      } else {
        emptyState.classList.add('hidden');
        grid.innerHTML = filteredProducts.map(prod => {
          const outOfStock = prod.stock <= 0;
          const f = prod.filters || { brightness: 100, contrast: 100, saturate: 100 };
          const filterStyle = `filter: brightness(${f.brightness}%) contrast(${f.contrast}%) saturate(${f.saturate}%);`;

          return `
            <article class="bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-xs hover:shadow-md transition flex flex-col justify-between">
              <div>
                <div class="relative h-48 bg-slate-100 overflow-hidden">
                  <img src="${prod.image}" alt="${prod.name}"
                    style="${filterStyle}"
                    onerror="this.src='https://placehold.co/600x400/e2e8f0/64748b?text=Sin+Imagen'"
                    class="w-full h-full object-cover ${outOfStock ? 'opacity-60 grayscale' : ''}" />
                  <span class="absolute top-3 left-3 bg-white/95 backdrop-blur-xs text-slate-800 text-[11px] font-bold px-2.5 py-1 rounded-lg shadow-2xs">
                    ${prod.category}
                  </span>
                  ${outOfStock
                    ? `<span class="absolute top-3 right-3 bg-rose-600 text-white text-[11px] font-bold px-2.5 py-1 rounded-lg shadow-2xs">Agotado</span>`
                    : `<span class="absolute top-3 right-3 bg-slate-900/75 text-white text-[11px] font-medium px-2 py-0.5 rounded-lg">Stock: ${prod.stock}</span>`
                  }
                </div>
                <div class="p-4">
                  <h3 class="font-bold text-slate-900 text-base leading-snug">${prod.name}</h3>
                  <p class="text-xs text-slate-500 mt-1.5 line-clamp-2 leading-relaxed">${prod.description || 'Sin descripción adicional.'}</p>
                </div>
              </div>

              <div class="px-4 pb-4 pt-2 flex items-center justify-between gap-2 border-t border-slate-100 mt-2">
                <div>
                  <span class="text-[11px] text-slate-400 block">Precio</span>
                  <span class="text-lg font-extrabold text-slate-900">${store.currency} ${Number(prod.price).toFixed(2)}</span>
                </div>
                <button onclick="addToCart('${prod.id}')" ${outOfStock ? 'disabled' : ''}
                  style="${outOfStock ? '' : `background-color: ${store.color};`}"
                  class="px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition ${
                    outOfStock
                      ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                      : 'text-white hover:opacity-95 active:scale-95 shadow-xs'
                  }">
                  <i data-lucide="plus" class="w-4 h-4"></i>
                  <span>${outOfStock ? 'Sin stock' : 'Agregar'}</span>
                </button>
              </div>
            </article>
          `;
        }).join('');
      }
      lucide.createIcons();
    }

    function selectPublicCategory(cat) {
      appState.selectedCategory = cat;
      renderVisitorStorefront();
    }

    /**
     * OWNER DASHBOARD RENDERING
     */
    function renderOwnerDashboard() {
      const store = getCurrentStore();
      document.getElementById('owner-share-url').textContent = getShareableUrl(store.id);

      // Populate Identity form
      tempLogoImage = store.logo;
      document.getElementById('admin-logo-preview').src = store.logo;
      document.getElementById('admin-store-name').value = store.name;
      document.getElementById('admin-store-whatsapp').value = store.whatsapp;
      document.getElementById('admin-store-bio').value = store.bio || '';
      document.getElementById('admin-store-color').value = store.color;
      document.getElementById('admin-color-hex').textContent = store.color;
      document.getElementById('admin-store-currency').value = store.currency || 'S/';

      // Populate Google Sheets URL & Orders Log
      document.getElementById('admin-sheets-url').value = store.sheetsUrl || '';
      renderAdminOrders();

      // Populate Categories list & select dropdown
      renderAdminCategories();
      renderAdminProducts();
    }

    function renderAdminCategories() {
      const store = getCurrentStore();
      const listEl = document.getElementById('admin-categories-list');
      const selectEl = document.getElementById('prod-category');

      if (store.categories.length === 0) {
        listEl.innerHTML = `<p class="text-sm text-slate-500">Aún no tienes categorías. Crea una arriba para comenzar.</p>`;
        selectEl.innerHTML = `<option value="">-- Crea una categoría primero --</option>`;
      } else {
        listEl.innerHTML = store.categories.map((cat, idx) => `
          <div class="inline-flex items-center gap-1.5 bg-slate-100 border border-slate-200 px-3 py-2 rounded-xl text-sm font-semibold text-slate-800">
            <button type="button" onclick="moveCategory(${idx}, -1)" ${idx === 0 ? 'disabled' : ''}
              class="text-slate-400 hover:text-indigo-600 disabled:opacity-30 p-0.5" title="Mover izquierda">
              <i data-lucide="chevron-left" class="w-3.5 h-3.5"></i>
            </button>
            <span class="px-1">${cat}</span>
            <button type="button" onclick="moveCategory(${idx}, 1)" ${idx === store.categories.length - 1 ? 'disabled' : ''}
              class="text-slate-400 hover:text-indigo-600 disabled:opacity-30 p-0.5" title="Mover derecha">
              <i data-lucide="chevron-right" class="w-3.5 h-3.5"></i>
            </button>
            <span class="text-slate-300">|</span>
            <button type="button" onclick="deleteCategory('${cat.replace(/'/g, "\\'")}')"
              class="text-slate-400 hover:text-rose-600 transition p-0.5" title="Eliminar categoría">
              <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
            </button>
          </div>
        `).join('');

        selectEl.innerHTML = store.categories
          .map(cat => `<option value="${cat}">${cat}</option>`)
          .join('');
      }
      lucide.createIcons();
    }

    function moveCategory(index, direction) {
      const store = getCurrentStore();
      const targetIdx = index + direction;
      if (targetIdx < 0 || targetIdx >= store.categories.length) return;
      const temp = store.categories[index];
      store.categories[index] = store.categories[targetIdx];
      store.categories[targetIdx] = temp;
      saveState();
      renderAdminCategories();
    }

    function renderAdminProducts() {
      const store = getCurrentStore();
      const tbody = document.getElementById('admin-products-tbody');
      document.getElementById('admin-product-count').textContent = `${store.products.length} producto(s)`;

      if (store.products.length === 0) {
        tbody.innerHTML = `
          <tr>
            <td colspan="5" class="py-8 text-center text-slate-500 text-sm">
              No hay productos registrados en esta tienda todavía.
            </td>
          </tr>
        `;
        return;
      }

      tbody.innerHTML = store.products.map(prod => `
        <tr class="hover:bg-slate-50/80 transition">
          <td class="py-3 px-4">
            <div class="flex items-center gap-3">
              <img src="${prod.image}" alt="${prod.name}"
                onerror="this.src='https://placehold.co/100x100/e2e8f0/64748b?text=Img'"
                class="w-11 h-11 rounded-xl object-cover border border-slate-200 shrink-0" />
              <div class="min-w-0">
                <p class="font-bold text-slate-900 truncate max-w-[180px] sm:max-w-[240px]">${prod.name}</p>
                <p class="text-xs text-slate-500 truncate max-w-[180px] sm:max-w-[240px]">${prod.description || ''}</p>
              </div>
            </div>
          </td>
          <td class="py-3 px-4">
            <span class="bg-slate-100 text-slate-700 text-xs font-semibold px-2.5 py-1 rounded-lg">${prod.category}</span>
          </td>
          <td class="py-3 px-4">
            <div class="flex items-center gap-1">
              <span class="text-xs text-slate-400">${store.currency}</span>
              <input type="number" step="0.10" min="0" value="${Number(prod.price).toFixed(2)}"
                onchange="updateProductField('${prod.id}', 'price', this.value)"
                aria-label="Precio de ${prod.name}"
                class="w-20 px-2 py-1 rounded-lg border border-slate-300 text-sm font-semibold focus:ring-2 focus:ring-indigo-500 focus:outline-none" />
            </div>
          </td>
          <td class="py-3 px-4">
            <input type="number" min="0" value="${prod.stock}"
              onchange="updateProductField('${prod.id}', 'stock', this.value)"
              aria-label="Stock de ${prod.name}"
              class="w-16 px-2 py-1 rounded-lg border border-slate-300 text-sm font-semibold focus:ring-2 focus:ring-indigo-500 focus:outline-none ${prod.stock === 0 ? 'border-rose-300 bg-rose-50 text-rose-700' : ''}" />
          </td>
          <td class="py-3 px-4 text-right">
            <button onclick="deleteProduct('${prod.id}')"
              class="text-rose-600 hover:bg-rose-50 p-2 rounded-lg transition inline-flex items-center gap-1 text-xs font-semibold"
              title="Eliminar producto">
              <i data-lucide="trash-2" class="w-4 h-4"></i>
              <span class="hidden sm:inline">Eliminar</span>
            </button>
          </td>
        </tr>
      `).join('');
      lucide.createIcons();
    }

    function renderAdminOrders() {
      const store = getCurrentStore();
      const tbody = document.getElementById('admin-orders-tbody');
      const orders = store.orders || [];
      document.getElementById('admin-orders-count').textContent = `${orders.length} pedido(s)`;

      if (orders.length === 0) {
        tbody.innerHTML = `
          <tr>
            <td colspan="5" class="py-8 text-center text-slate-500 text-sm">
              Aún no se han registrado pedidos. Cuando un cliente compre por WhatsApp, aparecerá aquí y en tu Google Sheet.
            </td>
          </tr>
        `;
        return;
      }

      tbody.innerHTML = orders.map(ord => {
        const isSynced = ord.syncStatus === 'Enviado a Google Sheets';
        const badgeClass = isSynced
          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
          : 'bg-amber-50 text-amber-700 border-amber-200';
        return `
          <tr class="hover:bg-slate-50/80 transition">
            <td class="py-3 px-4 whitespace-nowrap">
              <span class="font-bold text-slate-900 block">${ord.orderId}</span>
              <span class="text-xs text-slate-400">${ord.date}</span>
            </td>
            <td class="py-3 px-4">
              <span class="font-semibold text-slate-800 block">${ord.customerName}</span>
              <span class="text-xs text-slate-500 block">${ord.customerPhone || 'Sin teléfono'}</span>
              ${ord.address ? `<span class="text-[11px] text-slate-400 block truncate max-w-[180px]">${ord.address}</span>` : ''}
            </td>
            <td class="py-3 px-4">
              <p class="text-xs text-slate-700 whitespace-pre-line max-w-xs">${ord.itemsText}</p>
            </td>
            <td class="py-3 px-4 whitespace-nowrap font-extrabold text-slate-900">
              ${store.currency} ${Number(ord.total).toFixed(2)}
            </td>
            <td class="py-3 px-4 whitespace-nowrap">
              <span class="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full border ${badgeClass}">
                <span class="w-1.5 h-1.5 rounded-full ${isSynced ? 'bg-emerald-500' : 'bg-amber-500'}"></span>
                ${ord.syncStatus}
              </span>
            </td>
          </tr>
        `;
      }).join('');
    }

    /**
     * GOOGLE SHEETS SYNC FUNCTIONS (GET & POST)
     */
    async function syncCatalogFromSheets() {
      const store = getCurrentStore();
      const url = (store.sheetsUrl || '').trim();
      if (!url) {
        showBanner('Pega y guarda primero la URL de tu Google Apps Script.', 'warning');
        return;
      }

      showBanner('Conectando con Google Sheets y descargando precios/stock...', 'info');
      try {
        const response = await fetch(url);
        if (!response.ok) throw new Error('HTTP ' + response.status);
        const data = await response.json();

        if (data.status === 'ok' && Array.isArray(data.products)) {
          if (data.products.length === 0) {
            showBanner('Conexión exitosa, pero la hoja "Inventario" aún está vacía. Usa "Subir Catálogo Local a Sheets".', 'info');
            return;
          }

          // Merge or replace products from Google Sheets
          data.products.forEach(sheetProd => {
            const existing = store.products.find(p => p.id === sheetProd.id || p.name.toLowerCase() === sheetProd.name.toLowerCase());
            if (existing) {
              existing.price = Number(sheetProd.price) || existing.price;
              existing.stock = Number(sheetProd.stock) >= 0 ? Number(sheetProd.stock) : existing.stock;
              if (sheetProd.category) existing.category = sheetProd.category;
              if (sheetProd.description) existing.description = sheetProd.description;
            } else {
              store.products.push({
                id: sheetProd.id || ('prod-' + Date.now() + Math.random()),
                name: sheetProd.name,
                category: sheetProd.category || (store.categories[0] || 'General'),
                price: Number(sheetProd.price) || 0,
                stock: Number(sheetProd.stock) || 0,
                description: sheetProd.description || '',
                image: sheetProd.image || 'https://placehold.co/600x400/e2e8f0/64748b?text=Producto',
                filters: { brightness: 100, contrast: 100, saturate: 100 }
              });
              if (sheetProd.category && !store.categories.includes(sheetProd.category)) {
                store.categories.push(sheetProd.category);
              }
            }
          });

          saveState();
          renderAdminCategories();
          renderAdminProducts();
          showBanner(`¡Sincronización exitosa! ${data.products.length} producto(s) actualizados desde Google Sheets.`, 'success');
        } else {
          throw new Error('Formato de respuesta inesperado');
        }
      } catch (err) {
        console.error('Error syncing from Sheets:', err);
        showBanner('No se pudo leer desde Google Sheets. Verifica que la implementación tenga acceso para "Cualquier usuario".', 'error');
      }
    }

    async function pushCatalogToSheets() {
      const store = getCurrentStore();
      const url = (store.sheetsUrl || '').trim();
      if (!url) {
        showBanner('Pega y guarda primero la URL de tu Google Apps Script.', 'warning');
        return;
      }

      showBanner('Subiendo catálogo actual a la hoja "Inventario" de Google Sheets...', 'info');
      // Avoid sending huge base64 data URLs to Sheets cells (Sheets has a 50k char limit per cell)
      const sanitizedProducts = store.products.map(p => ({
        id: p.id,
        name: p.name,
        category: p.category,
        price: p.price,
        stock: p.stock,
        description: p.description || '',
        image: p.image && p.image.startsWith('http') ? p.image : ''
      }));

      try {
        await fetch(url, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({
            action: 'SYNC_CATALOG',
            storeName: store.name,
            products: sanitizedProducts
          })
        });
        showBanner('Catálogo enviado a Google Sheets. Revisa la pestaña "Inventario" en tu hoja de cálculo.', 'success');
      } catch (err) {
        console.error('Error pushing catalog:', err);
        showBanner('Ocurrió un error al enviar el catálogo a Google Sheets.', 'error');
      }
    }

    async function sendOrderToGoogleSheets(sheetsUrl, orderRecord) {
      if (!sheetsUrl) return false;
      try {
        await fetch(sheetsUrl, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({
            action: 'NEW_ORDER',
            order: orderRecord
          })
        });
        return true;
      } catch (err) {
        console.error('Error sending order to Sheets:', err);
        return false;
      }
    }

    /**
     * OWNER ACTIONS
     */
    function deleteCategory(catName) {
      const store = getCurrentStore();
      store.categories = store.categories.filter(c => c !== catName);
      saveState();
      renderAdminCategories();
      showBanner(`Categoría "${catName}" eliminada.`, 'info');
    }

    function updateProductField(prodId, field, rawValue) {
      const store = getCurrentStore();
      const prod = store.products.find(p => p.id === prodId);
      if (!prod) return;

      if (field === 'price') {
        prod.price = Math.max(0, parseFloat(rawValue) || 0);
      } else if (field === 'stock') {
        prod.stock = Math.max(0, parseInt(rawValue, 10) || 0);
      }
      saveState();
      showBanner(`Actualizado: ${prod.name} (${field === 'price' ? 'precio' : 'stock'}).`, 'success');
    }

    function deleteProduct(prodId) {
      const store = getCurrentStore();
      const target = store.products.find(p => p.id === prodId);
      store.products = store.products.filter(p => p.id !== prodId);
      appState.cart = appState.cart.filter(item => item.productId !== prodId);
      saveState();
      renderAdminProducts();
      showBanner(`Producto "${target ? target.name : ''}" eliminado del catálogo.`, 'info');
    }

    /**
     * AI DESCRIPTION ASSISTANT (Smart commercial copywriter)
     */
    function generateEnhancedDescription() {
      const name = document.getElementById('prod-name').value.trim();
      const category = document.getElementById('prod-category').value;
      const currentDesc = document.getElementById('prod-description').value.trim();

      if (!name) {
        showBanner('Escribe primero el nombre del producto para que la IA redacte su descripción.', 'warning');
        return;
      }

      const templates = [
        `✨ ¡Descubre ${name}! Seleccionado especialmente dentro de nuestra línea de ${category || 'productos destacados'}. ${currentDesc ? currentDesc + '.' : 'Elaborado con estándares superiores para brindarte una experiencia inolvidable.'} ¡Pídelo hoy mismo por WhatsApp con atención inmediata!`,
        `🔥 ${name}: calidad, estilo y el mejor valor en ${category || 'nuestra tienda'}. ${currentDesc ? currentDesc + '.' : 'Ideal para disfrutar o regalar en cualquier ocasión.'} Stock limitado, ¡asegura el tuyo ahora!`,
        `⭐ Lleva tu experiencia al siguiente nivel con ${name}. ${currentDesc ? currentDesc + '.' : 'Diseñado pensando en cada detalle para superar tus expectativas.'} Disponible para entrega rápida.`
      ];

      const chosen = templates[Math.floor(Math.random() * templates.length)];
      document.getElementById('prod-description').value = chosen;
      showBanner('Descripción optimizada comercialmente con IA.', 'success');
    }

    /**
     * SHOPPING CART & WHATSAPP ORDERING
     */
    function addToCart(productId) {
      const store = getCurrentStore();
      const product = store.products.find(p => p.id === productId);
      if (!product || product.stock <= 0) return;

      const existing = appState.cart.find(item => item.productId === productId);
      if (existing) {
        if (existing.qty >= product.stock) {
          showBanner(`Solo quedan ${product.stock} unidades disponibles de "${product.name}".`, 'warning');
          return;
        }
        existing.qty += 1;
      } else {
        appState.cart.push({ productId, qty: 1 });
      }

      updateCartUI();
      showBanner(`Agregaste "${product.name}" al carrito.`, 'success');
    }

    function changeCartQty(productId, delta) {
      const store = getCurrentStore();
      const product = store.products.find(p => p.id === productId);
      const itemIndex = appState.cart.findIndex(i => i.productId === productId);
      if (itemIndex === -1 || !product) return;

      const newQty = appState.cart[itemIndex].qty + delta;
      if (newQty <= 0) {
        appState.cart.splice(itemIndex, 1);
      } else if (newQty > product.stock) {
        showBanner(`Stock máximo alcanzado (${product.stock} und.) para "${product.name}".`, 'warning');
        return;
      } else {
        appState.cart[itemIndex].qty = newQty;
      }
      updateCartUI();
    }

    function updateCartUI() {
      const store = getCurrentStore();
      // Filter out items that might belong to another store if user switched stores
      appState.cart = appState.cart.filter(item => store.products.some(p => p.id === item.productId));

      const totalItems = appState.cart.reduce((sum, item) => sum + item.qty, 0);
      let totalAmount = 0;

      const container = document.getElementById('cart-items-container');
      const footer = document.getElementById('cart-footer');

      if (appState.cart.length === 0) {
        container.innerHTML = `
          <div class="h-full flex flex-col items-center justify-center text-center py-12">
            <div class="w-14 h-14 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mb-3">
              <i data-lucide="shopping-bag" class="w-7 h-7"></i>
            </div>
            <p class="font-bold text-slate-800">Tu carrito está vacío</p>
            <p class="text-xs text-slate-500 mt-1 max-w-[220px]">Explora el catálogo y agrega tus productos favoritos para pedir por WhatsApp.</p>
          </div>
        `;
        footer.classList.add('hidden');
      } else {
        footer.classList.remove('hidden');
        container.innerHTML = appState.cart.map(item => {
          const prod = store.products.find(p => p.id === item.productId);
          const subtotal = prod.price * item.qty;
          totalAmount += subtotal;
          return `
            <div class="flex items-center gap-3 bg-slate-50 p-3 rounded-xl border border-slate-200/80">
              <img src="${prod.image}" alt="${prod.name}"
                onerror="this.src='https://placehold.co/100x100/e2e8f0/64748b?text=Img'"
                class="w-14 h-14 rounded-xl object-cover shrink-0 bg-white border border-slate-200" />
              <div class="flex-1 min-w-0">
                <h4 class="text-sm font-bold text-slate-900 truncate">${prod.name}</h4>
                <p class="text-xs font-semibold text-slate-500">${store.currency} ${Number(prod.price).toFixed(2)} c/u</p>
                <div class="flex items-center gap-2 mt-1.5">
                  <button onclick="changeCartQty('${prod.id}', -1)"
                    class="w-7 h-7 rounded-lg bg-white border border-slate-300 flex items-center justify-center text-slate-700 hover:bg-slate-100 font-bold">
                    -
                  </button>
                  <span class="text-xs font-bold w-5 text-center">${item.qty}</span>
                  <button onclick="changeCartQty('${prod.id}', 1)"
                    class="w-7 h-7 rounded-lg bg-white border border-slate-300 flex items-center justify-center text-slate-700 hover:bg-slate-100 font-bold">
                    +
                  </button>
                </div>
              </div>
              <div class="text-right">
                <span class="text-sm font-extrabold text-slate-900">${store.currency} ${subtotal.toFixed(2)}</span>
              </div>
            </div>
          `;
        }).join('');
      }

      document.getElementById('cart-badge-top').textContent = totalItems;
      document.getElementById('cart-total-amount').textContent = `${store.currency} ${totalAmount.toFixed(2)}`;

      // Mobile floating button visibility
      const floatingBtn = document.getElementById('floating-cart-btn');
      if (totalItems > 0 && appState.role === 'visitor') {
        floatingBtn.classList.remove('hidden');
        document.getElementById('floating-cart-count').textContent = `${totalItems} item(s)`;
        document.getElementById('floating-cart-total').textContent = `${store.currency} ${totalAmount.toFixed(2)}`;
      } else {
        floatingBtn.classList.add('hidden');
      }

      lucide.createIcons();
    }

    function openCartDrawer() {
      const backdrop = document.getElementById('cart-drawer-backdrop');
      const drawer = document.getElementById('cart-drawer');
      backdrop.classList.remove('hidden');
      requestAnimationFrame(() => {
        drawer.classList.remove('translate-x-full');
      });
    }

    function closeCartDrawer() {
      const backdrop = document.getElementById('cart-drawer-backdrop');
      const drawer = document.getElementById('cart-drawer');
      drawer.classList.add('translate-x-full');
      setTimeout(() => {
        backdrop.classList.add('hidden');
      }, 280);
    }

    async function checkoutViaWhatsApp() {
      const store = getCurrentStore();
      if (appState.cart.length === 0) return;

      const customerName = document.getElementById('customer-name').value.trim();
      const customerPhone = document.getElementById('customer-phone').value.trim();
      const customerNote = document.getElementById('customer-note').value.trim();

      if (!customerName) {
        showBanner('Por favor ingresa tu nombre antes de enviar el pedido.', 'warning');
        document.getElementById('customer-name').focus();
        return;
      }

      if (!customerPhone) {
        showBanner('Por favor ingresa tu número de celular / WhatsApp.', 'warning');
        document.getElementById('customer-phone').focus();
        return;
      }

      // Build order lines and deduct local stock
      let total = 0;
      const orderItems = [];
      const lines = appState.cart.map(item => {
        const prod = store.products.find(p => p.id === item.productId);
        const subtotal = prod.price * item.qty;
        total += subtotal;
        prod.stock = Math.max(0, prod.stock - item.qty);
        orderItems.push({
          productId: prod.id,
          name: prod.name,
          qty: item.qty,
          price: prod.price,
          subtotal
        });
        return `• ${item.qty}x ${prod.name} (${store.currency} ${subtotal.toFixed(2)})`;
      });

      const orderCode = 'PED-' + Math.floor(1000 + Math.random() * 9000);
      const nowStr = new Date().toLocaleString('es-PE', { dateStyle: 'short', timeStyle: 'short' });
      const itemsText = lines.join('\n');

      const hasSheets = Boolean(store.sheetsUrl && store.sheetsUrl.trim());
      const orderRecord = {
        orderId: orderCode,
        date: nowStr,
        customerName,
        customerPhone,
        address: customerNote,
        items: orderItems,
        itemsText,
        total: Number(total.toFixed(2)),
        syncStatus: hasSheets ? 'Enviado a Google Sheets' : 'Registrado localmente'
      };

      // Send to Google Sheets in background if configured
      if (hasSheets) {
        const sent = await sendOrderToGoogleSheets(store.sheetsUrl.trim(), orderRecord);
        if (!sent) orderRecord.syncStatus = 'Registrado localmente';
      }

      if (!Array.isArray(store.orders)) store.orders = [];
      store.orders.unshift(orderRecord);

      const message = [
        `Hola *${store.name}*, quisiera realizar el siguiente pedido:`,
        ``,
        `*Código:* ${orderCode}`,
        `*Cliente:* ${customerName}`,
        `*Teléfono:* ${customerPhone}`,
        customerNote ? `*Entrega / Nota:* ${customerNote}` : null,
        ``,
        `*Detalle del pedido:*`,
        ...lines,
        ``,
        `*TOTAL A PAGAR: ${store.currency} ${total.toFixed(2)}*`
      ].filter(Boolean).join('\n');

      const cleanPhone = (store.whatsapp || '').replace(/\D/g, '');
      const waUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;

      // Clear cart, persist updated stock & refresh UI
      appState.cart = [];
      saveState();
      closeCartDrawer();
      renderVisitorStorefront();
      updateCartUI();

      // Show confirmation banner with direct link (works both automatically and if popup blocker intervenes)
      const syncMsg = hasSheets ? ' y enviado a Google Sheets' : '';
      showBanner(
        `<strong>¡Pedido ${orderCode} registrado${syncMsg}!</strong> Stock actualizado y listo para enviar por WhatsApp.`,
        'success',
        `<a href="${waUrl}" target="_blank" rel="noopener noreferrer"
            class="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-3.5 py-2 rounded-lg inline-flex items-center gap-1.5 shadow-xs">
            <i data-lucide="external-link" class="w-3.5 h-3.5"></i> Abrir WhatsApp
         </a>`
      );

      // Attempt opening WhatsApp automatically
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    }

    /**
     * EVENT LISTENERS SETUP
     */
    function bindEvents() {
      // Role Switcher
      document.getElementById('role-visitor-btn').addEventListener('click', () => {
        appState.role = 'visitor';
        renderRoleUI();
      });
      document.getElementById('role-owner-btn').addEventListener('click', () => {
        appState.role = 'owner';
        renderRoleUI();
      });

      // Store Switcher
      document.getElementById('store-selector').addEventListener('change', (e) => {
        appState.activeStoreId = e.target.value;
        appState.selectedCategory = 'Todas';
        appState.cart = [];
        saveState();
        renderRoleUI();
        showBanner(`Cambiaste al perfil de "${getCurrentStore().name}".`, 'info');
      });

      // New Store Panel Toggle & Creation
      document.getElementById('btn-new-store').addEventListener('click', () => {
        document.getElementById('new-store-panel').classList.remove('hidden');
        document.getElementById('new-store-name').focus();
      });
      document.getElementById('close-new-store-btn').addEventListener('click', () => {
        document.getElementById('new-store-panel').classList.add('hidden');
      });
      document.getElementById('create-store-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('new-store-name').value.trim();
        const whatsapp = document.getElementById('new-store-whatsapp').value.trim().replace(/\D/g, '');
        if (!name || !whatsapp) return;

        const slug = name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-') + '-' + Math.floor(100 + Math.random() * 899);
        appState.stores[slug] = {
          id: slug,
          name,
          bio: '¡Bienvenidos a nuestra tienda virtual! Haz tu pedido fácil y rápido.',
          whatsapp,
          sheetsUrl: '',
          color: '#4f46e5',
          currency: 'S/',
          logo: `https://placehold.co/200x200/4f46e5/ffffff?text=${encodeURIComponent(name.substring(0, 2).toUpperCase())}`,
          categories: ['Destacados', 'Ofertas'],
          orders: [],
          products: []
        };

        appState.activeStoreId = slug;
        appState.role = 'owner';
        appState.selectedCategory = 'Todas';
        saveState();

        document.getElementById('create-store-form').reset();
        document.getElementById('new-store-panel').classList.add('hidden');
        renderStoreSelector();
        renderRoleUI();
        showBanner(`¡Tienda "${name}" creada! Ya puedes arrastrar tu logo y agregar productos.`, 'success');
      });

      // Public Search
      document.getElementById('public-search-input').addEventListener('input', (e) => {
        appState.searchQuery = e.target.value;
        renderVisitorStorefront();
      });

      // Copy Shareable Links
      document.getElementById('btn-copy-public-link').addEventListener('click', () => {
        copyToClipboard(getShareableUrl(appState.activeStoreId), 'Enlace de la tienda copiado al portapapeles.');
      });
      document.getElementById('btn-copy-owner-link').addEventListener('click', () => {
        copyToClipboard(getShareableUrl(appState.activeStoreId), 'Enlace público copiado. ¡Compártelo en tus redes!');
      });

      // Owner Tabs Navigation
      document.querySelectorAll('.owner-tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const targetTab = btn.dataset.ownerTab;
          document.querySelectorAll('.owner-tab-btn').forEach(b => {
            b.classList.remove('border-indigo-600', 'text-indigo-600');
            b.classList.add('border-transparent', 'text-slate-500');
          });
          btn.classList.add('border-indigo-600', 'text-indigo-600');
          btn.classList.remove('border-transparent', 'text-slate-500');

          document.querySelectorAll('.owner-tab-panel').forEach(panel => panel.classList.add('hidden'));
          document.getElementById(`tab-${targetTab}`).classList.remove('hidden');
        });
      });

      // Google Sheets Tab Actions & Script Modal
      document.getElementById('sheets-url-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const store = getCurrentStore();
        store.sheetsUrl = document.getElementById('admin-sheets-url').value.trim();
        saveState();
        showBanner(
          store.sheetsUrl
            ? 'URL de Google Sheets guardada. Los pedidos ahora se registrarán automáticamente.'
            : 'URL de Google Sheets eliminada.',
          'success'
        );
      });

      document.getElementById('btn-sync-from-sheets').addEventListener('click', syncCatalogFromSheets);
      document.getElementById('btn-push-to-sheets').addEventListener('click', pushCatalogToSheets);

      const scriptBackdrop = document.getElementById('script-modal-backdrop');
      document.getElementById('gas-code-block').textContent = GOOGLE_APPS_SCRIPT_TEMPLATE;
      document.getElementById('btn-open-script-modal').addEventListener('click', () => {
        scriptBackdrop.classList.remove('hidden');
        lucide.createIcons();
      });
      document.getElementById('btn-close-script-modal').addEventListener('click', () => {
        scriptBackdrop.classList.add('hidden');
      });
      scriptBackdrop.addEventListener('click', (e) => {
        if (e.target.id === 'script-modal-backdrop') scriptBackdrop.classList.add('hidden');
      });
      document.getElementById('btn-copy-gas-code').addEventListener('click', () => {
        copyToClipboard(GOOGLE_APPS_SCRIPT_TEMPLATE, 'Código Apps Script copiado. Pégalo en Extensiones > Apps Script de tu Google Sheet.');
      });

      // Logo Drag & Drop + File Input
      const logoDropzone = document.getElementById('logo-dropzone');
      const logoInput = document.getElementById('logo-file-input');
      logoDropzone.addEventListener('click', () => logoInput.click());
      logoDropzone.addEventListener('dragover', (e) => {
        e.preventDefault();
        logoDropzone.classList.add('border-indigo-500', 'bg-indigo-50/50');
      });
      logoDropzone.addEventListener('dragleave', () => {
        logoDropzone.classList.remove('border-indigo-500', 'bg-indigo-50/50');
      });
      logoDropzone.addEventListener('drop', (e) => {
        e.preventDefault();
        logoDropzone.classList.remove('border-indigo-500', 'bg-indigo-50/50');
        const file = e.dataTransfer.files[0];
        processImageFile(file, 300, (dataUrl) => {
          tempLogoImage = dataUrl;
          document.getElementById('admin-logo-preview').src = dataUrl;
        });
      });
      logoInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        processImageFile(file, 300, (dataUrl) => {
          tempLogoImage = dataUrl;
          document.getElementById('admin-logo-preview').src = dataUrl;
        });
      });

      // Brand Color Live Hex Preview
      document.getElementById('admin-store-color').addEventListener('input', (e) => {
        document.getElementById('admin-color-hex').textContent = e.target.value;
      });

      // Save Store Settings Form
      document.getElementById('store-settings-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const store = getCurrentStore();
        store.name = document.getElementById('admin-store-name').value.trim();
        store.whatsapp = document.getElementById('admin-store-whatsapp').value.trim().replace(/\D/g, '');
        store.bio = document.getElementById('admin-store-bio').value.trim();
        store.color = document.getElementById('admin-store-color').value;
        store.currency = document.getElementById('admin-store-currency').value;
        if (tempLogoImage) store.logo = tempLogoImage;

        saveState();
        renderStoreSelector();
        showBanner('Configuración de tu tienda guardada correctamente.', 'success');
      });

      // Add Category Form
      document.getElementById('add-category-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const input = document.getElementById('new-category-name');
        const catName = input.value.trim();
        if (!catName) return;

        const store = getCurrentStore();
        if (store.categories.some(c => c.toLowerCase() === catName.toLowerCase())) {
          showBanner('Esa categoría ya existe en tu tienda.', 'warning');
          return;
        }
        store.categories.push(catName);
        input.value = '';
        saveState();
        renderAdminCategories();
        showBanner(`Categoría "${catName}" agregada.`, 'success');
      });

      // Product Image Drag & Drop + Visual Filter Sliders
      const prodDropzone = document.getElementById('product-dropzone');
      const prodInput = document.getElementById('product-file-input');
      const prodPreview = document.getElementById('product-image-preview');

      function updatePreviewFilters() {
        const b = document.getElementById('img-brightness').value;
        const c = document.getElementById('img-contrast').value;
        const s = document.getElementById('img-saturate').value;
        prodPreview.style.filter = `brightness(${b}%) contrast(${c}%) saturate(${s}%)`;
      }

      ['img-brightness', 'img-contrast', 'img-saturate'].forEach(id => {
        document.getElementById(id).addEventListener('input', updatePreviewFilters);
      });

      document.getElementById('btn-auto-enhance-img').addEventListener('click', () => {
        document.getElementById('img-brightness').value = 106;
        document.getElementById('img-contrast').value = 110;
        document.getElementById('img-saturate').value = 115;
        updatePreviewFilters();
        showBanner('Ajuste automático de iluminación y nitidez aplicado.', 'info');
      });

      prodDropzone.addEventListener('click', () => prodInput.click());
      prodDropzone.addEventListener('dragover', (e) => {
        e.preventDefault();
        prodDropzone.classList.add('border-indigo-500', 'bg-indigo-50/50');
      });
      prodDropzone.addEventListener('dragleave', () => {
        prodDropzone.classList.remove('border-indigo-500', 'bg-indigo-50/50');
      });
      prodDropzone.addEventListener('drop', (e) => {
        e.preventDefault();
        prodDropzone.classList.remove('border-indigo-500', 'bg-indigo-50/50');
        const file = e.dataTransfer.files[0];
        processImageFile(file, 650, (dataUrl) => {
          tempProductImage = dataUrl;
          prodPreview.src = dataUrl;
        });
      });
      prodInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        processImageFile(file, 650, (dataUrl) => {
          tempProductImage = dataUrl;
          prodPreview.src = dataUrl;
        });
      });

      // AI Description Button
      document.getElementById('btn-ai-description').addEventListener('click', generateEnhancedDescription);

      // Add Product Form Submit
      document.getElementById('add-product-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const store = getCurrentStore();
        const category = document.getElementById('prod-category').value;
        if (!category) {
          showBanner('Debes crear y seleccionar una categoría antes de agregar productos.', 'warning');
          return;
        }

        const newProd = {
          id: 'prod-' + Date.now(),
          name: document.getElementById('prod-name').value.trim(),
          category,
          price: parseFloat(document.getElementById('prod-price').value) || 0,
          stock: parseInt(document.getElementById('prod-stock').value, 10) || 0,
          description: document.getElementById('prod-description').value.trim(),
          image: tempProductImage,
          filters: {
            brightness: parseInt(document.getElementById('img-brightness').value, 10),
            contrast: parseInt(document.getElementById('img-contrast').value, 10),
            saturate: parseInt(document.getElementById('img-saturate').value, 10)
          }
        };

        store.products.unshift(newProd);
        saveState();

        // Reset form
        e.target.reset();
        tempProductImage = 'https://placehold.co/600x400/e2e8f0/64748b?text=Producto';
        prodPreview.src = 'https://placehold.co/600x400/e2e8f0/64748b?text=Arrastra+tu+foto+aquí';
        prodPreview.style.filter = 'none';

        renderAdminProducts();
        showBanner(`Producto "${newProd.name}" publicado en tu catálogo.`, 'success');
      });

      // Cart Drawer Controls
      document.getElementById('btn-open-cart-top').addEventListener('click', openCartDrawer);
      document.getElementById('floating-cart-btn').addEventListener('click', openCartDrawer);
      document.getElementById('btn-close-cart').addEventListener('click', closeCartDrawer);
      document.getElementById('cart-drawer-backdrop').addEventListener('click', (e) => {
        if (e.target.id === 'cart-drawer-backdrop') closeCartDrawer();
      });
      document.getElementById('btn-checkout-whatsapp').addEventListener('click', checkoutViaWhatsApp);
    }

    // Boot Application
    window.addEventListener('DOMContentLoaded', () => {
      loadState();
      bindEvents();
      renderStoreSelector();
      renderRoleUI();
    });
  </script>
</body>
</html>