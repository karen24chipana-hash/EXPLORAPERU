/* ==========================================================================
   DATOS INICIALES DE EXPLORA PERU (DESTINOS, OFERTAS B2B, FAQ Y RESEÑAS)
   ========================================================================== */

const destinosData = [
  {
    id: 1,
    nombre: "Machu Picchu & Valle Sagrado",
    region: "Cusco",
    categoria: "cultura",
    masVisitado: true,
    esPaquete: true,
    precio: 490,
    duracion: "3 Días / 2 Noches",
    actividad: "Trekking arqueológico y tren panorámico",
    descripcion: "Explora la ciudadela inca, Ollantaytambo y Maras con guías oficiales certificados y entradas incluidas.",
    icono: "fa-landmark"
  },
  {
    id: 2,
    nombre: "Reserva Nacional de Paracas & Huacachina",
    region: "Ica",
    categoria: "aventura",
    masVisitado: true,
    esPaquete: true,
    precio: 165,
    duracion: "Full Day",
    actividad: "Tubulares en dunas, sandboarding e Islas Ballestas",
    descripcion: "Aventura extrema en el desierto costero, paseo en deslizador hacia fauna marina y cata de piscos.",
    icono: "fa-sun"
  },
  {
    id: 3,
    nombre: "Laguna 69 & Cordillera Blanca",
    region: "Áncash",
    categoria: "aventura",
    masVisitado: true,
    esPaquete: false,
    precio: 120,
    duracion: "1 Día",
    actividad: "Senderismo de alta montaña (4,600 m s. n. m.)",
    descripcion: "Caminata escénica rodeada de nevados hacia una de las lagunas turquesas más impresionantes de los Andes.",
    icono: "fa-mountain"
  },
  {
    id: 4,
    nombre: "Catarata de Gocta & Fortaleza de Kuélap",
    region: "Amazonas",
    categoria: "cultura",
    masVisitado: true,
    esPaquete: true,
    precio: 380,
    duracion: "3 Días / 2 Noches",
    actividad: "Teleférico, bosque de neblina y arqueología Chachapoya",
    descripcion: "Descubre la cultura milenaria del norte amazónico con traslados, alojamiento boutique y alimentación.",
    icono: "fa-water"
  },
  {
    id: 5,
    nombre: "Río Amazonas & Reserva Pacaya Samiria",
    region: "Loreto",
    categoria: "aventura",
    masVisitado: false,
    esPaquete: true,
    precio: 540,
    duracion: "4 Días / 3 Noches",
    actividad: "Avistamiento de delfines rosados y navegación nocturna",
    descripcion: "Inmersión ecológica en eco-lodges sostenibles con expediciones guiadas por naturalistas locales.",
    icono: "fa-tree"
  },
  {
    id: 6,
    nombre: "Cañón del Colca & Ruta del Sillar",
    region: "Arequipa",
    categoria: "cultura",
    masVisitado: true,
    esPaquete: false,
    precio: 145,
    duracion: "2 Días / 1 Noche",
    actividad: "Avistamiento del cóndor andino y baños termales",
    descripcion: "Recorre la ciudad blanca, miradores naturales y pueblos tradicionales con gastronomía arequipeña.",
    icono: "fa-feather-pointed"
  }
];

let empresaOffers = [
  {
    tipo: "Paquete Turístico",
    titulo: "Expedición Cusco Imperial 4D/3N",
    region: "Cusco",
    precio: 620,
    desc: "Incluye hotel 3 estrellas, traslados aeropuerto, City Tour, Valle Sagrado y Machu Picchu."
  },
  {
    tipo: "Nueva Ruta",
    titulo: "Ruta del Café y Cataratas en Chanchamayo",
    region: "Junín",
    precio: 210,
    desc: "Recorrido vivencial por fincas cafetaleras orgánicas y comunidades nativas Asháninkas."
  },
  {
    tipo: "Promoción Especial",
    titulo: "2x1 Full Day Lunahuaná Canotaje y Canopy",
    region: "Lima Provincias",
    precio: 130,
    desc: "Promoción válida de lunes a viernes con equipo de seguridad certificado incluido."
  }
];

const faqData = [
  {
    pregunta: "¿Cómo aplica EXPLORA PERU los principios de Interacción Humano-Computador (IHC)?",
    respuesta: "Utilizamos jerarquía visual clara con el título principal dominante, navegación persistente por segmentos, retroalimentación inmediata en formularios y la regla cromática 60-30-10 (verde claro dominante, celeste secundario y azul para acciones clave) para reducir la fatiga visual."
  },
  {
    pregunta: "¿Qué diferencia la experiencia del Turista frente a la Empresa?",
    respuesta: "El segmento Turista prioriza el descubrimiento visual, filtros rápidos ('Lugares más visitados') y precios transparentes. El segmento Empresa ofrece herramientas de gestión B2B para publicar paquetes, rutas, promociones y analizar métricas frente a la competencia."
  },
  {
    pregunta: "¿Cómo se garantiza la seguridad y confiabilidad de los servicios turísticos?",
    respuesta: "Todas las empresas operadoras pasan por validación documental y cuentan con distintivos de verificación. Además, la interfaz protege la entrada de datos y mantiene consistencia visual en todo el recorrido."
  },
  {
    pregunta: "¿La plataforma es adaptable a dispositivos móviles y tablets?",
    respuesta: "Sí, la arquitectura CSS emplea CSS Grid, Flexbox y unidades relativas (clamp) para adaptarse fluidamente desde pantallas de escritorio hasta teléfonos móviles."
  }
];

let reviewsData = [
  {
    autor: "Dra. Elena Paredes (Auditora UX)",
    estrellas: 5,
    comentario: "Excelente aplicación de la regla de tres colores. El contraste entre el fondo verde claro, tarjetas celestes y botones azules guía la mirada intuitivamente."
  },
  {
    autor: "Ing. Javier Torres (Consultor Turístico)",
    estrellas: 5,
    comentario: "La separación por segmentos permite que tanto el viajero como el operador turístico encuentren exactamente lo que necesitan sin saturación de información."
  }
];

let currentTuristaFilter = "mas-visitados";
let selectedStars = 5;

/* ==========================================================================
   NAVEGACIÓN ENTRE SEGMENTOS (TURISTA / EMPRESA / ENTREVISTADOR)
   ========================================================================== */
function switchSegment(segmentName) {
  // Actualizar botones de navegación
  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.segment === segmentName);
  });

  // Mostrar la sección correspondiente
  document.querySelectorAll(".segment-view").forEach(view => {
    view.classList.remove("active");
  });
  document.getElementById(`view-${segmentName}`).classList.add("active");

  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ==========================================================================
   LÓGICA DEL SEGMENTO 1: TURISTA
   ========================================================================== */
function setTuristaFilter(filterType, buttonElement) {
  currentTuristaFilter = filterType;
  document.querySelectorAll(".filter-chip").forEach(chip => chip.classList.remove("active"));
  buttonElement.classList.add("active");

  const titles = {
    "mas-visitados": "Lugares más visitados del Perú",
    "todos": "Todos los Destinos y Experiencias",
    "aventura": "Actividades Recreativas y Aventura",
    "cultura": "Turismo Cultural e Histórico",
    "paquetes": "Paquetes Promocionales Todo Incluido"
  };
  document.getElementById("turista-grid-title").textContent = titles[filterType];
  filterTuristaContent();
}

function filterTuristaContent() {
  const query = document.getElementById("search-turista").value.toLowerCase().trim();
  const grid = document.getElementById("turista-cards-grid");

  const filtered = destinosData.filter(item => {
    const matchesSearch =
      item.nombre.toLowerCase().includes(query) ||
      item.region.toLowerCase().includes(query) ||
      item.actividad.toLowerCase().includes(query) ||
      item.descripcion.toLowerCase().includes(query);

    if (!matchesSearch) return false;

    if (currentTuristaFilter === "mas-visitados") return item.masVisitado;
    if (currentTuristaFilter === "paquetes") return item.esPaquete;
    if (currentTuristaFilter === "aventura" || currentTuristaFilter === "cultura") {
      return item.categoria === currentTuristaFilter;
    }
    return true;
  });

  document.getElementById("turista-count").textContent = `${filtered.length} resultados disponibles`;

  if (filtered.length === 0) {
    grid.innerHTML = `<p style="grid-column: 1/-1; text-align:center; padding:2rem;">No se encontraron destinos con "${query}". Intenta con otra palabra clave.</p>`;
    return;
  }

  grid.innerHTML = filtered.map(dest => `
    <article class="dest-card">
      <div class="card-visual-header">
        <div class="card-badges">
          ${dest.masVisitado ? '<span class="badge-popular"><i class="fa-solid fa-star"></i> Más Visitado</span>' : '<span></span>'}
          <span class="badge-region"><i class="fa-solid fa-location-dot"></i> ${dest.region}</span>
        </div>
        <i class="fa-solid ${dest.icono} card-icon-large"></i>
      </div>
      <div class="card-body">
        <h3>${dest.nombre}</h3>
        <p>${dest.descripcion}</p>
        <div class="card-meta">
          <span><i class="fa-regular fa-clock"></i> ${dest.duracion}</span>
          <span><i class="fa-solid fa-person-walking"></i> ${dest.actividad}</span>
        </div>
        <div class="card-footer">
          <div class="price-tag">S/ ${dest.precio} <small>/ persona</small></div>
          <button class="btn-accent" onclick="reservarDestino('${dest.nombre}')">
            Explorar <i class="fa-solid fa-arrow-right"></i>
          </button>
        </div>
      </div>
    </article>
  `).join("");
}

function reservarDestino(nombre) {
  showToast(`¡Excelente elección! Preparando itinerario para: ${nombre}`);
}

/* ==========================================================================
   LÓGICA DEL SEGMENTO 2: EMPRESA
   ========================================================================== */
function renderEmpresaOffers(list = empresaOffers) {
  const container = document.getElementById("empresa-offers-list");
  if (list.length === 0) {
    container.innerHTML = `<p>No hay novedades que coincidan con tu búsqueda.</p>`;
    return;
  }

  container.innerHTML = list.map(offer => `
    <div class="offer-item-card">
      <div>
        <span class="offer-type-pill">${offer.tipo}</span>
        <h4>${offer.titulo}</h4>
        <p style="font-size:0.85rem; color:var(--text-muted); margin: 0.4rem 0;">${offer.desc}</p>
      </div>
      <div style="display:flex; justify-content:space-between; align-items:center; margin-top:0.8rem; padding-top:0.6rem; border-top:1px solid var(--border-dominant);">
        <span style="font-size:0.82rem; font-weight:600;"><i class="fa-solid fa-map-pin"></i> ${offer.region}</span>
        <strong style="color:var(--accent-blue);">S/ ${offer.precio}</strong>
      </div>
    </div>
  `).join("");
}

function filterEmpresaOffers() {
  const query = document.getElementById("search-empresa").value.toLowerCase().trim();
  const filtered = empresaOffers.filter(o =>
    o.titulo.toLowerCase().includes(query) ||
    o.region.toLowerCase().includes(query) ||
    o.tipo.toLowerCase().includes(query)
  );
  renderEmpresaOffers(filtered);
}

function openOfferModal(type) {
  document.getElementById("offer-type").value = type;
  document.getElementById("offer-modal-title").textContent = `Agregar ${type}`;
  document.getElementById("offer-modal").classList.add("open");
}

function saveNewOffer(event) {
  event.preventDefault();
  const nuevo = {
    tipo: document.getElementById("offer-type").value,
    titulo: document.getElementById("offer-title").value,
    region: document.getElementById("offer-region").value,
    precio: document.getElementById("offer-price").value,
    desc: document.getElementById("offer-desc").value
  };

  empresaOffers.unshift(nuevo);
  renderEmpresaOffers();
  event.target.reset();
  closeModals();
  showToast(`¡${nuevo.tipo} publicado exitosamente en EXPLORA PERU!`);
}

/* ==========================================================================
   LÓGICA DEL SEGMENTO 3: ENTREVISTADOR (FAQ Y CALIFICACIÓN EN ESTRELLAS)
   ========================================================================== */
function renderFAQ(list = faqData) {
  const container = document.getElementById("faq-container");
  container.innerHTML = list.map((item, idx) => `
    <div class="faq-item ${idx === 0 ? "open" : ""}">
      <button class="faq-question" onclick="this.parentElement.classList.toggle('open')">
        <span>${item.pregunta}</span>
        <i class="fa-solid fa-chevron-down"></i>
      </button>
      <div class="faq-answer">${item.respuesta}</div>
    </div>
  `).join("");
}

function initStarWidget() {
  const stars = document.querySelectorAll("#star-widget i");
  const labels = ["1.0 - Deficiente", "2.0 - Regular", "3.0 - Bueno", "4.0 - Muy Bueno", "5.0 - Excelente"];

  stars.forEach(star => {
    star.addEventListener("click", () => {
      selectedStars = parseInt(star.dataset.value, 10);
      stars.forEach(s => {
        s.classList.toggle("active", parseInt(s.dataset.value, 10) <= selectedStars);
      });
      document.getElementById("rating-text").textContent = labels[selectedStars - 1];
    });
  });
}

function renderReviews(list = reviewsData) {
  const container = document.getElementById("reviews-list");
  container.innerHTML = list.map(rev => `
    <div class="review-card">
      <div class="review-top">
        <strong style="font-size:0.9rem;">${rev.autor}</strong>
        <span class="review-stars">${"★".repeat(rev.estrellas)}${"☆".repeat(5 - rev.estrellas)}</span>
      </div>
      <p style="font-size:0.86rem; color:var(--text-muted);">${rev.comentario}</p>
    </div>
  `).join("");

  const avg = (reviewsData.reduce((acc, r) => acc + r.estrellas, 0) / reviewsData.length).toFixed(1);
  document.getElementById("avg-rating-badge").textContent = `Promedio: ${avg} ★`;
}

function submitReview(event) {
  event.preventDefault();
  const autor = document.getElementById("reviewer-name").value;
  const comentario = document.getElementById("reviewer-comment").value;

  reviewsData.unshift({
    autor,
    estrellas: selectedStars,
    comentario
  });

  renderReviews();
  event.target.reset();
  showToast("¡Gracias! Tu calificación y comentario han sido registrados.");
}

function filterEntrevistadorContent() {
  const query = document.getElementById("search-entrevistador").value.toLowerCase().trim();
  const filteredFaq = faqData.filter(f =>
    f.pregunta.toLowerCase().includes(query) || f.respuesta.toLowerCase().includes(query)
  );
  const filteredReviews = reviewsData.filter(r =>
    r.autor.toLowerCase().includes(query) || r.comentario.toLowerCase().includes(query)
  );
  renderFAQ(filteredFaq);
  renderReviews(filteredReviews);
}

/* ==========================================================================
   MODALES DE CONTACTO Y NOTIFICACIONES
   ========================================================================== */
function openContactModal(recipient) {
  document.getElementById("contact-modal-title").textContent = `Contactar con ${recipient}`;
  document.getElementById("contact-modal").classList.add("open");
}

function submitContact(event) {
  event.preventDefault();
  event.target.reset();
  closeModals();
  showToast("Solicitud enviada. Un representante se comunicará contigo a la brevedad.");
}

function closeModals() {
  document.querySelectorAll(".modal-backdrop").forEach(m => m.classList.remove("open"));
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3500);
}

/* ==========================================================================
   INICIALIZACIÓN AL CARGAR LA PÁGINA
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  filterTuristaContent();
  renderEmpresaOffers();
  renderFAQ();
  initStarWidget();
  renderReviews();
});