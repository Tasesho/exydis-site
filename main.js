// --- Lógica de Pestañas Generales ---
function openTab(evt, tabName) {
    let i, tabContent, allButtons;

    tabContent = document.getElementsByClassName("tab-content");
    for (i = 0; i < tabContent.length; i++) {
        tabContent[i].classList.remove("show");
        tabContent[i].style.display = "none";
    }

    allButtons = document.querySelectorAll(".header-right button, .tab-btn, .nav-link");
    allButtons.forEach(btn => {
        btn.classList.remove("active");
    });

    const activeTab = document.getElementById(tabName);
    activeTab.style.display = "block";

    setTimeout(() => {
        activeTab.classList.add("show");
    }, 10);

    evt.currentTarget.classList.add("active");
}

// --- Lógica de Slider de Artistas (Módulo JSON) ---
let currentSlide = 0;
let artistasData = [];

async function cargarArtistas() {
    try {
        const response = await fetch('artists.json');
        if (!response.ok) throw new Error("No se pudo cargar el JSON");
        artistasData = await response.json();
        renderArtistas();
        // Inicializamos el slider después de renderizar
        updateSlider();
    } catch (error) {
        console.error("Error cargando artistas:", error);
    }
}

function renderArtistas() {
    const container = document.getElementById('artist-track');
    container.innerHTML = artistasData.map((artista) => `
        <div class="artist-slide">
            <div class="artist-image">
                <img src="${artista.imagen}" alt="${artista.nombre}">
            </div>
            <div class="artist-info">
                <h2>${artista.nombre}</h2>
                <p class="description">${artista.descripcion}</p>
                
                <div class="artist-links">
                    ${artista.links.spotify ? `<a href="${artista.links.spotify}" target="_blank" class="link-btn"><i class="fa-brands fa-spotify"></i></a>` : ''}
                    ${artista.links.soundcloud ? `<a href="${artista.links.soundcloud}" target="_blank" class="link-btn"><i class="fa-brands fa-soundcloud"></i></a>` : ''}
                    ${artista.links.instagram ? `<a href="${artista.links.instagram}" target="_blank" class="link-btn"><i class="fa-brands fa-instagram"></i></a>` : ''}
                    ${artista.links.x ? `<a href="${artista.links.x}" target="_blank" class="link-btn"><i class="fa-brands fa-x-twitter"></i></a>` : ''}
                </div>

                <div class="releases">
                    <h3>RELEASES</h3>
                    <ul>
                        ${artista.releases.map(rel => `
                            <li>
                                ${rel.titulo} (${rel.año}) 
                                <span class="release-id">— ${rel.id_tienda}</span>
                            </li>
                        `).join('')}
                    </ul>
                </div>
            </div>
        </div>
    `).join('');
}

function updateSlider() {
    const slides = document.querySelectorAll('.artist-slide');
    if (slides.length === 0) return;

    // Mantener visible el total de grupos en el contador.
    document.getElementById('total-slides').textContent =
        artistasData.length.toString().padStart(2, '0');

    // 1. Limpieza rápida
    slides.forEach((slide) => {
        slide.classList.remove('active');
        slide.style.display = 'none'; // Cortamos el display de inmediato para liberar memoria
    });

    // 2. Preparar el slide actual
    const activeSlide = slides[currentSlide];
    activeSlide.style.display = 'flex';

    // 3. Trigger casi instantáneo (10ms es suficiente en la mayoría de monitores)
    setTimeout(() => {
        activeSlide.classList.add('active');
    }, 10); 

    // 4. Actualizar contador
    document.getElementById('current-index').textContent = 
        (currentSlide + 1).toString().padStart(2, '0');
}

function nextSlide() {
    if (artistasData.length === 0) return;
    currentSlide = (currentSlide + 1) % artistasData.length;
    updateSlider();
}

function prevSlide() {
    if (artistasData.length === 0) return;
    currentSlide = (currentSlide - 1 + artistasData.length) % artistasData.length;
    updateSlider();
}

// Iniciar carga
cargarArtistas();

// Autoscroll cada 10 segundos
setInterval(nextSlide, 30000);
