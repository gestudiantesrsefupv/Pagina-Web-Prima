// js/actividades.js
// ============================================================================
// DATOS DE TODAS LAS ACTIVIDADES
//
// Campos de cada actividad:
//   year:        "2026-27" o "2025-26"
//   status:      "por-hacer" o "hecha"
//   size:        "grande" (tarjeta ancha destacada) o "pequeno" (tarjeta compacta)
//   tag:         Etiqueta visible ("Gran evento", "Visita", "Concurso", "Charla"...)
//   title:       Título del evento
//   date:        Fecha que aparece en la tarjeta y en la página del evento
//   excerpt:     Resumen corto de 1 o 2 líneas para la tarjeta
//   description: Texto largo en párrafos <p>...</p> para la página individual
//   images:      Lista de rutas de fotos (la primera es la portada de la tarjeta)
// ============================================================================
const activitiesData = {
    // ==================== CURSO 2026-27 ====================
    "spectrum": {
        year: "2026-27",
        status: "por-hacer",
        size: "grande",
        tag: "Gran evento",
        title: "Charla: The spectrum of Science",
        date: "Próximamente (curso 2026-27)",
        excerpt: "Descubre la profundidad de la ciencia pasando por todas sus etapas",
        description: "<p>Una charla fascinante donde exploraremos la profundidad de la ciencia pasando por todas sus etapas.</p>",
        images: ["./images/activities/SPECTRUM.jpg"]
    },
    "feria-2026": {
        year: "2026-27",
        status: "hecha",
        size: "grande",
        tag: "Gran evento",
        title: "Feria Científica II",
        date: "3 de diciembre de 2026",
        excerpt: "Nueva edición de nuestra feria en la escuela, con experimentos nuevos, divulgación y buen ambiente.",
        description: "<p>El pasado jueves 3 de diciembre de 2026 celebramos la segunda edición de nuestra Feria Científica, volviendo a sacar la física de las aulas para compartirla con toda la escuela.</p><p>En esta nueva edición repetimos la experiencia del curso pasado incorporando nuevos experimentos y demostraciones para acercar la física de una forma práctica y cercana. Fue un placer ver de nuevo los pasillos llenos de gente curioseando, preguntando y disfrutando de la jornada.</p><p>Queremos agradecer al profesorado su confianza y apoyo al cedernos material y experimentos, así como a la Escuela Técnica Superior de Ingeniería de Telecomunicación por facilitarnos de nuevo el espacio y las mesas para montar los puestos.</p><p>Y, por supuesto, gracias a todo el equipo de colaboradores y a quienes os pasasteis a vernos: sin vuestro entusiasmo y participación esta segunda edición no habría sido posible. ¡Seguimos trabajando para que la física se viva y se comparta en la UPV!</p>",
        // TEMPORAL: sustituye esta ruta cuando metas las fotos nuevas en images/activities/
        images: ["./images/activities/feria-ii-1.jpg"]
    },

    // ==================== CURSO 2025-26 ====================
    "eureka": {
        year: "2025-26",
        status: "hecha",
        size: "grande",
        tag: "Gran evento",
        title: "Eureka Spain",
        date: "Del 27 al 30 de abril de 2026",
        excerpt: "Semana de actividades, ponencias y talleres en relación a la física española.",
        description: "<p>Eureka Spain será una semana dedicada a celebrar y dar a conocer la ciencia española. Del 27 al 30 de abril, llenaremos la escuela de talleres, actividades y una mesa redonda que esperamos sea de todo vuestro interés. ¡Esperamos veros por los pasillos!</p>",
        images: ["./images/activities/EUREKA.jpg"]
    },
    "astronomica": {
        year: "2025-26",
        status: "hecha",
        size: "grande",
        tag: "Gran evento",
        title: "Salida Astronómica",
        date: "20 y 21 de febrero de 2026",
        excerpt: "Excursión para ver las estrellas y aprender sobre astronomía.",
        description: "<p>La pasada noche del 20 al 21 de febrero, nuestra delegación junto a la de la UV hospedó una fantástica jornada en el Tossal de la Verge, Villalonga.</p><p>Los más de 50 participantes empezaron a llegar sobre las 20:00, para después cenar y escuchar a la fantástica Asociación de Astronomía de la UV, quienes nos explicaron qué veríamos esta noche de una manera sencilla pero llamativa.</p><p>Mientras los diferentes grupos de personas subían a la terraza a hacer la observación, ¡los demás se divertían en una Gymkana tematizada para la ocasión! La noche fue estupenda, llena de buenos momentos, nuevos compañeros y grandes recuerdos.</p><p>A la mañana siguiente desayunamos con las riquísimas rosquilletas de Velarte, y se hizo una ruta por la Senda dels Cocons para disfrutar de la naturaleza que se echa de menos en la ciudad. Sin embargo, esta ruta nos dejaría hambrientos, pero por suerte pudimos contar con la paella de El Mosset para saciarnos, ¡y qué buena estaba!</p><p>Gracias a tod@s por venir, fue una experiencia estupenda.</p>",
        images: ["./images/activities/ASTRONOMICA 1.jpeg", "./images/activities/ASTRONOMICA 2.jpeg", "./images/activities/ASTRONOMICA 3.jpeg", "./images/activities/ASTRONOMICA 4.jpeg"]
    },
    "feria": {
        year: "2025-26",
        status: "hecha",
        size: "grande",
        tag: "Gran evento",
        title: "Feria Científica",
        date: "20 de noviembre de 2025",
        excerpt: "Experimentos, charlas y buen ambiente.",
        description: "<p>El pasado 20 de noviembre de 2025 celebramos nuestra Feria Científica con el propósito claro de abrir las puertas de la delegación a toda la facultad y compartir nuestra pasión por lo que estudiamos cada día.</p><p>Muchas gracias a todos los asistentes, realmente esperamos que hayáis disfrutado de la feria, concursos y comida. Ha sido increíble ver los pasillos llenos de gente curioseando y disfrutando con los experimentos que con tanto cariño preparamos para esta jornada.</p><p>Nuestra más sincera gratitud al profesorado por confiar en nosotros y prestarnos tanto el material como los experimentos ya que su apoyo académico es la base sobre la cual podemos divulgar ciencia de calidad. También extendemos nuestro agradecimiento a la Escuela Técnica Superior de Ingeniería de Telecomunicación por su generosidad al facilitarnos las mesas necesarias para montar los puestos pues esta interconexión entre escuelas es lo que realmente hace grande a la UPV.</p><p>Y por supuesto, nada de esto habría sido posible sin nuestro equipo de colaboradores que ha sido el auténtico motor de la feria dedicando su tiempo y energía para explicar cada concepto con entusiasmo. ¡Esta jornada ha sido solo el primer paso para darnos a conocer y seguiremos trabajando para que la física no se quede solo en los apuntes, sino que se viva y se comparta!</p>",
        images: ["./images/activities/FERIA 5.jpg", "./images/activities/FERIA 1.jpg", "./images/activities/FERIA 4.jpg", "./images/activities/FERIA 3.jpg"]
    },
    "postales": {
        year: "2025-26",
        status: "hecha",
        size: "pequeno",
        tag: "Concurso",
        title: "Concurso Postales Navideñas",
        date: "15 de diciembre de 2025",
        excerpt: "Concurso de postales navideñas en nuestro Instagram.",
        description: "<p>Para despedir el año con alegría, la delegación ha organizado un concurso de postales navideñas con temática friki, ¡cómo no!</p><p>La verdad es que el talento nos sorprendió. Muchas de las postales candidatas podían ser perfectas ganadoras; desde la originalidad, gracia y sorpresa hasta la belleza de las imágenes, el cariño de nuestros participantes abarcó todo el abanico de emociones.</p><p>Tras recibir las 8 propuestas y unas largas jornadas de votación por nuestras redes, ¡la postal de Adriana Vilanova Alabau se hizo la ganadora! ¡Enhorabuena!</p>",
        images: ["./images/activities/POSTALES-TODAS.png", "./images/activities/GANADORA.png", "./images/activities/VOTOS.png"]
    },
    "anecoica": {
        year: "2025-26",
        status: "hecha",
        size: "pequeno",
        tag: "Visita",
        title: "Visita Cámara semi-anecoica - CMT",
        date: "11 de diciembre de 2025",
        excerpt: "Visita guiada a las instalaciones con más de 20 años del CMT.",
        description: "<p>Gracias a nuestro profesor Antonio Torregrosa, la delegación tuvo la oportunidad de visitar la Cámara Anecoica Acústica de la Universitat Politècnica de València.</p><p>Pudimos disfrutar de un acercamiento a la ingeniería acústica que se desenvuelve en nuestro entorno, más allá de la teoría del aula.</p><p>Muchas gracias a Antonio por la oportunidad y a todos los asistentes por su interés y participación.</p>",
        images: ["./images/activities/ANECOICA 1.jpeg", "./images/activities/ANECOICA 2.jpeg", "./images/activities/ANECOICA 3.jpeg", "./images/activities/ANECOICA 4.jpeg"]
    }
};

// ============================================================================
// MOTOR DE LA PÁGINA (NO HACE FALTA TOCAR NADA DE AQUÍ HACIA ABAJO)
// ============================================================================
(function () {
    // ------------------------------------------------------------------------
    // 1. PÁGINA DE LISTADO (actividades.html)
    // ------------------------------------------------------------------------
    const listContainer = document.getElementById('actividades-contenido');

    if (listContainer) {
        function createCardHTML(id, item) {
            const isLarge = item.size === 'grande';
            const cover = (item.images && item.images.length > 0) ? item.images[0] : './images/logo.png';
            // Los eventos grandes van limpios sin etiqueta; los pequeños mantienen su tipo (Visita, Concurso...)
            const badgeHTML = isLarge
                ? ''
                : `<span class="evento-badge badge-pequeno">${item.tag || 'Actividad'}</span>`;

            return `
                <a href="./actividad.html?id=${encodeURIComponent(id)}" class="evento-card ${isLarge ? 'evento-card-grande' : 'evento-card-pequeno'}">
                    <div class="evento-img-wrap">
                        <img src="${cover}" alt="${item.title}" loading="lazy" decoding="async" />
                        ${badgeHTML}
                    </div>
                    <div class="evento-body">
                        <span class="evento-fecha">${item.date}</span>
                        <h3 class="evento-titulo">${item.title}</h3>
                        <p class="evento-resumen">${item.excerpt}</p>
                        <div class="evento-footer">
                            <span class="evento-enlace">Ver detalles →</span>
                        </div>
                    </div>
                </a>
            `;
        }

        function createSectionHTML(title, subtitle, accentColor, items, emptyText) {
            let bodyHTML = '';

            if (items.length === 0) {
                bodyHTML = `
                    <div class="estado-vacio">
                        <p>${emptyText}</p>
                    </div>
                `;
            } else {
                const grandes = items.filter(([, item]) => item.size === 'grande');
                const pequenos = items.filter(([, item]) => item.size !== 'grande');

                if (grandes.length > 0) {
                    bodyHTML += `<div class="grid-grandes">${grandes.map(([id, item]) => createCardHTML(id, item)).join('')}</div>`;
                }

                if (grandes.length > 0 && pequenos.length > 0) {
                    bodyHTML += `<div class="subseparador"><span>Otras actividades</span></div>`;
                }

                if (pequenos.length > 0) {
                    bodyHTML += `<div class="grid-pequenos">${pequenos.map(([id, item]) => createCardHTML(id, item)).join('')}</div>`;
                }
            }

            return `
                <section class="bloque-seccion">
                    <div class="bloque-cabecera">
                        <h2>${title}</h2>
                        <div class="bloque-linea" style="background-color: ${accentColor};"></div>
                        <p>${subtitle}</p>
                    </div>
                    ${bodyHTML}
                </section>
            `;
        }

        function renderYear(year) {
            const entries = Object.entries(activitiesData).filter(([, item]) => item.year === year);
            const porHacer = entries.filter(([, item]) => item.status === 'por-hacer');
            const hechas = entries.filter(([, item]) => item.status === 'hecha');

            const seccionPorHacer = createSectionHTML(
                'Por hacer',
                '¡No te las pierdas! Reserva la fecha.',
                '#2563eb',
                porHacer,
                `¡Todas las actividades del curso ${year} han sido completadas!`
            );

            const seccionHechas = createSectionHTML(
                'Hechas',
                'Recuerdos de nuestros mejores momentos.',
                '#059669',
                hechas,
                `Aún no hay actividades realizadas en el curso ${year}.`
            );

            listContainer.innerHTML = porHacer.length > 0
                ? `${seccionPorHacer}<hr class="separador-bloques" />${seccionHechas}`
                : `${seccionHechas}<hr class="separador-bloques" />${seccionPorHacer}`;

            document.querySelectorAll('.year-tab').forEach((tab) => {
                if (tab.getAttribute('data-year') === year) {
                    tab.classList.add('activa');
                } else {
                    tab.classList.remove('activa');
                }
            });
        }

        document.querySelectorAll('.year-tab').forEach((tab) => {
            tab.addEventListener('click', () => {
                const year = tab.getAttribute('data-year');
                if (year) renderYear(year);
            });
        });

        // Si venimos del botón "Volver" de un evento, abrimos su curso; si no, 2026-27
        const listParams = new URLSearchParams(window.location.search);
        const requestedYear = listParams.get('year');
        const availableYears = Array.from(document.querySelectorAll('.year-tab'))
            .map((tab) => tab.getAttribute('data-year'));
        const initialYear = availableYears.includes(requestedYear) ? requestedYear : '2026-27';

        renderYear(initialYear);
    }

    // ------------------------------------------------------------------------
    // 2. PÁGINA INDIVIDUAL DE CADA ACTIVIDAD (actividad.html)
    // ------------------------------------------------------------------------
    const detailContainer = document.getElementById('actividad-detalle');
    if (!detailContainer) return;

    const notFoundContainer = document.getElementById('actividad-no-encontrada');
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    const data = id ? activitiesData[id] : null;

    if (!data) {
        detailContainer.style.display = 'none';
        if (notFoundContainer) notFoundContainer.style.display = 'block';
        return;
    }

    // Hacer que el botón "← Volver a Actividades" devuelva al curso de este evento
    const backBtn = document.getElementById('boton-volver');
    if (backBtn && data.year) {
        backBtn.href = `./actividades.html?year=${encodeURIComponent(data.year)}`;
    }

    document.title = `${data.title} | Delegación Física UPV`;
    document.getElementById('actividad-fecha').textContent = data.date;
    document.getElementById('actividad-titulo').textContent = data.title;
    document.getElementById('actividad-descripcion').innerHTML = data.description;

    const imgEl = document.getElementById('galeria-img');
    const prevBtn = document.getElementById('galeria-prev');
    const nextBtn = document.getElementById('galeria-next');
    const counterEl = document.getElementById('galeria-contador');
    const thumbsContainer = document.getElementById('galeria-miniaturas');
    const galleryBlock = document.getElementById('galeria-bloque');

    const images = data.images || [];
    let currentIndex = 0;

    if (images.length === 0) {
        galleryBlock.style.display = 'none';
        return;
    }

    function renderGallery() {
        imgEl.src = images[currentIndex];
        imgEl.alt = `${data.title} - foto ${currentIndex + 1}`;

        if (images.length > 1) {
            prevBtn.style.display = 'flex';
            nextBtn.style.display = 'flex';
            counterEl.style.display = 'inline-block';
            counterEl.textContent = `${currentIndex + 1} / ${images.length}`;

            thumbsContainer.innerHTML = '';
            images.forEach((src, idx) => {
                const thumb = document.createElement('img');
                thumb.src = src;
                thumb.alt = `Miniatura ${idx + 1}`;
                thumb.className = `galeria-miniatura ${idx === currentIndex ? 'activa' : ''}`;
                thumb.addEventListener('click', () => {
                    currentIndex = idx;
                    renderGallery();
                });
                thumbsContainer.appendChild(thumb);
            });
        } else {
            prevBtn.style.display = 'none';
            nextBtn.style.display = 'none';
            counterEl.style.display = 'none';
            thumbsContainer.innerHTML = '';
        }
    }

    prevBtn.addEventListener('click', () => {
        currentIndex = (currentIndex - 1 + images.length) % images.length;
        renderGallery();
    });

    nextBtn.addEventListener('click', () => {
        currentIndex = (currentIndex + 1) % images.length;
        renderGallery();
    });

    document.addEventListener('keydown', (e) => {
        if (images.length <= 1) return;
        if (e.key === 'ArrowLeft') {
            currentIndex = (currentIndex - 1 + images.length) % images.length;
            renderGallery();
        } else if (e.key === 'ArrowRight') {
            currentIndex = (currentIndex + 1) % images.length;
            renderGallery();
        }
    });

    renderGallery();
})();