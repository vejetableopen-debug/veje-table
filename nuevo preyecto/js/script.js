/* ===================================
   VEJE TABLET OPEN - LÓGICA PRINCIPAL
   =================================== */

// Variable global para almacenar el contenido
let contenido = {};

/* ===================================
   CARGAR CONTENIDO JSON
   =================================== */

// Función para cargar el archivo JSON
async function cargarContenido() {
    try {
        const response = await fetch('data/contenido.json');
        contenido = await response.json();
        console.log('Contenido cargado correctamente:', contenido);
        
        // Inicializar el contenido en la página
        inicializarContenido();
    } catch (error) {
        console.error('Error al cargar el contenido:', error);
    }
}

/* ===================================
   INICIALIZAR CONTENIDO
   =================================== */

function inicializarContenido() {
    // Cargar información de BioProtect
    llenarBioProtect();
    
    // Cargar información de BioTerra
    llenarBioTerra();
    
    // Cargar sección BioHuerto
    llenarBioHuerto();
    
    // Configurar eventos de botones
    configurarEventosBotones();
}

/* ===================================
   LLENAR INFORMACIÓN DE BIOPROTECT
   =================================== */

function llenarBioProtect() {
    const data = contenido.bioprotect;
    
    // Llenar materiales
    const materialesList = document.getElementById('bioprotect-materials');
    if (materialesList && data.materiales) {
        materialesList.innerHTML = '';
        data.materiales.forEach(material => {
            const li = document.createElement('li');
            li.textContent = material;
            materialesList.appendChild(li);
        });
    }
    
    // Llenar instrucciones
    const instructionsGrid = document.getElementById('bioprotect-instructions');
    if (instructionsGrid && data.instrucciones) {
        instructionsGrid.innerHTML = '';
        data.instrucciones.forEach(instruccion => {
            const div = document.createElement('div');
            div.className = 'instruction-card';
            div.innerHTML = `
                <span class="instruction-number">${instruccion.numero}</span>
                <p class="instruction-text">${instruccion.paso}</p>
            `;
            instructionsGrid.appendChild(div);
        });
    }
    
    // Llenar beneficios
    const beneficiosList = document.getElementById('bioprotect-benefits');
    if (beneficiosList && data.beneficios) {
        beneficiosList.innerHTML = '';
        data.beneficios.forEach(beneficio => {
            const li = document.createElement('li');
            li.textContent = beneficio;
            beneficiosList.appendChild(li);
        });
    }
    
    // Llenar nota importante
    const noteBox = document.getElementById('bioprotect-note');
    if (noteBox && data.nota) {
        noteBox.textContent = data.nota;
    }
}

/* ===================================
   LLENAR INFORMACIÓN DE BIOTERRA
   =================================== */

function llenarBioTerra() {
    const data = contenido.bioterra;
    
    // Llenar materiales
    const materialesList = document.getElementById('bioterra-materials');
    if (materialesList && data.materiales) {
        materialesList.innerHTML = '';
        data.materiales.forEach(material => {
            const li = document.createElement('li');
            li.textContent = material;
            materialesList.appendChild(li);
        });
    }
    
    // Llenar instrucciones
    const instructionsGrid = document.getElementById('bioterra-instructions');
    if (instructionsGrid && data.instrucciones) {
        instructionsGrid.innerHTML = '';
        data.instrucciones.forEach(instruccion => {
            const div = document.createElement('div');
            div.className = 'instruction-card';
            div.innerHTML = `
                <span class="instruction-number">${instruccion.numero}</span>
                <p class="instruction-text">${instruccion.paso}</p>
            `;
            instructionsGrid.appendChild(div);
        });
    }
    
    // Llenar beneficios
    const beneficiosList = document.getElementById('bioterra-benefits');
    if (beneficiosList && data.beneficios) {
        beneficiosList.innerHTML = '';
        data.beneficios.forEach(beneficio => {
            const li = document.createElement('li');
            li.textContent = beneficio;
            beneficiosList.appendChild(li);
        });
    }
}

/* ===================================
   LLENAR SECCIÓN BIOHUERTO
   =================================== */

function llenarBioHuerto() {
    const grid = document.getElementById('biohuerto-grid');
    
    if (grid && contenido.biohuerto && Array.isArray(contenido.biohuerto)) {
        grid.innerHTML = '';
        
        contenido.biohuerto.forEach(categoria => {
            const card = document.createElement('div');
            card.className = 'biohuerto-card';
            
            // Crear etiquetas para ejemplos
            const ejemplosHTML = categoria.ejemplos
                .map(ejemplo => `<span class="example-tag">${ejemplo}</span>`)
                .join('');
            
            card.innerHTML = `
                <img src="${categoria.imagen}" alt="${categoria.tipo}" class="biohuerto-image">
                <div class="biohuerto-content">
                    <h3 class="biohuerto-title">${categoria.tipo}</h3>
                    <p class="biohuerto-description">${categoria.descripcion}</p>
                    <div class="biohuerto-examples">
                        ${ejemplosHTML}
                    </div>
                </div>
            `;
            
            grid.appendChild(card);
        });
    }
}

/* ===================================
   CONFIGURAR EVENTOS DE BOTONES
   =================================== */

function configurarEventosBotones() {
    // Obtener todos los botones "Ver información"
    const botones = document.querySelectorAll('.btn-primary[data-product]');
    
    botones.forEach(boton => {
        boton.addEventListener('click', function() {
            const product = this.getAttribute('data-product');
            mostrarSeccionDetalle(product);
        });
    });
}

/* ===================================
   MOSTRAR SECCIÓN DE DETALLES
   =================================== */

function mostrarSeccionDetalle(producto) {
    // Ocultar todas las secciones de detalle
    const detailSections = document.querySelectorAll('.detail-section');
    detailSections.forEach(section => {
        section.classList.add('hidden');
    });
    
    // Mostrar la sección solicitada
    const seccion = document.getElementById(producto);
    if (seccion) {
        seccion.classList.remove('hidden');
        
        // Desplazar al inicio de la sección con scroll suave
        seccion.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

/* ===================================
   CERRAR SECCIÓN DE DETALLES
   =================================== */

function closeDetailSection() {
    // Ocultar todas las secciones de detalle
    const detailSections = document.querySelectorAll('.detail-section');
    detailSections.forEach(section => {
        section.classList.add('hidden');
    });
    
    // Desplazar a la sección de productos
    const productsSection = document.querySelector('.products-section');
    if (productsSection) {
        productsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

/* ===================================
   SCROLL SUAVE PARA ENLACES DE NAVEGACIÓN
   =================================== */

document.addEventListener('DOMContentLoaded', function() {
    // Cargar el contenido JSON primero
    cargarContenido();
    
    // Configurar smooth scroll para todos los enlaces de navegación
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Si el enlace es un ancla (#)
            if (href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    // Cerrar cualquier sección de detalles abierta
                    if (targetId === 'bioprotect' || targetId === 'bioterra') {

        // Ocultar todas las secciones de detalle
        document.querySelectorAll('.detail-section').forEach(section => {
            section.classList.add('hidden');
        });

        // Mostrar la sección seleccionada
        targetElement.classList.remove('hidden');

    } else {
                        closeDetailSection();
                    }
                    
                    // Pequeño delay para que la sección se cierre primero
                    setTimeout(() => {
                        targetElement.scrollIntoView({
                            behavior: 'smooth',
                            block: 'start'
                        });
                    }, 100);
                }
            }
        });
    });
});

/* ===================================
   EFECTOS ADICIONALES
   =================================== */

// Agregar efecto de carga a los botones
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('btn')) {
        const btn = e.target;
        
        // Agregar efecto de ripple
        const ripple = document.createElement('span');
        const rect = btn.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
    }
});

/* ===================================
   OBSERVADOR DE INTERSECCIÓN PARA ANIMACIONES
   =================================== */

// Configurar Intersection Observer para animar elementos cuando aparecen en viewport
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observar todas las tarjetas de producto
document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.product-card, .biohuerto-card, .info-card');
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
});

/* ===================================
   VALIDACIÓN DE CONTENIDO
   =================================== */

// Función para verificar que los datos se hayan cargado correctamente
function verificarContenido() {
    if (!contenido || Object.keys(contenido).length === 0) {
        console.warn('Advertencia: El contenido no se ha cargado correctamente');
        return false;
    }
    return true;
}

/* ===================================
   MODO DE DESARROLLO
   =================================== */

// Para desarrollo: mostrar contenido en la consola
console.log('Veje Tablet Open - Lógica cargada correctamente');
