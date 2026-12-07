// js/actividades.js

// DATOS DE LAS ACTIVIDADES (EDITABLE)
// Cada clave (por ejemplo "feria") debe coincidir con el data-id de la tarjeta.

const activitiesData = {
    "spectrum": {
        title: "Charla: The spectrum of Science",
        date: "Próximamente (curso 2026-27)",
        description: "<p>Una charla fascinante donde exploraremos la profundidad de la ciencia pasando por todas sus etapas.</p>",
        images: ["./images/activities/SPECTRUM.jpg"]
    },
    "eureka": {
        title: "Eureka Spain",
        date: "Del 27 al 31 de Abril de 2026",
        description: "<p>Eureka Spain será una semana dedicada a celebrar y dar a conocer la ciencia española. Del 27 al 30 de abril, llenaremos la escuela de talleres, actividades y una mesa redonda que esperamos sea de todo vuestro interés. ¡Esperamos veros por los pasillos!</p>",
        images: ["./images/activities/EUREKA.jpg"]
    },
    "anecoica": {
        title: "Visita Cámara semi-anecoica - CMT",
        date: "11 de diciembre de 2025",
        description: "<p>Gracias a nuestro profesor Antonio Torregosa, la delegación tuvo la oportunidad de visitar la Cámara Anecóica Acústica de la Universidad de Politécnica de Valencia.</p><p>Pudimos disfrutar de un acercamiento a la ingeniería acústica que se desenvuelve en nuestro entorno, más allá de la teoría del aula.</p><p>Muchas gracias a Antonio por la oportunidad y a todos los asistentes por su interés y participación.</p>",
        images: ["./images/activities/ANECOICA 1.jpeg", "./images/activities/ANECOICA 2.jpeg", "./images/activities/ANECOICA 3.jpeg", "./images/activities/ANECOICA 4.jpeg"]
    },
    "feria": {
        title: "Feria Científica",
        date: "20 de noviembre de 2025",
        description: "<p>El pasado 20 de noviembre de 2025 celebramos nuestra Feria Científica con el propósito claro de abrir las puertas de la delegación a toda la facultad y compartir nuestra pasión por lo que estudiamos cada día.</p><p>Muchas gracias a todos los asistentes, realmente esperamos que hayáis disfrutado de la feria, concursos y comida. Ha sido increíble ver los pasillos llenos de gente curioseando y disfrutando con los experimentos que con tanto cariño preparamos para esta jornada.</p><p>Nuestra más sincera gratitud al profesorado por confiar en nosotros y prestarnos tanto el material como los experimentos ya que su apoyo académico es la base sobre la cual podemos divulgar ciencia de calidad. También extendemos nuestro agradecimiento a la Escuela Técnica Superior de Ingeniería de Telecomunicación por su generosidad al facilitarnos las mesas necesarias para montar los puestos pues esta interconexión entre escuelas es lo que realmente hace grande a la UPV.</p><p>Y por supuesto, nada de esto habría sido posible sin nuestro equipo de colaboradores que ha sido el auténtico motor de la feria dedicando su tiempo y energía para explicar cada concepto con entusiasmo. ¡Esta jornada ha sido solo el primer paso para darnos a conocer y seguiremos trabajando para que la física no se quede solo en los apuntes, sino que se viva y se comparta!</p>",
        images: ["./images/activities/FERIA 5.jpg", "./images/activities/FERIA 1.jpg", "./images/activities/FERIA 4.jpg", "./images/activities/FERIA 3.jpg"]
    },
    "postales": {
        title: "Concurso Postales Navideñas",
        date: "15 de diciembre de 2025",
        description: "<p>Para despedir el año con alegría, la delegación ha organizado un concurso de postales navideñas con temática friki, ¡cómo no!</p><p>La verdad es que el talento nos sorprendió. Muchas de las postales candidatas podían ser perfectas ganadoras; desde la originalidad, gracia y sorpresa hasta la belleza de las imágenes, el cariño de nuestros participantes abarco todo el abanico de emociones.</p><p>Tras recibir las 8 propuestas y unas largas jornadas de votación por nuestras redes, ¡la postal de Adriana Vilanova Alabau se hizo la ganadora! ¡Enhorabuena!</p>",
        images: ["./images/activities/POSTALES-TODAS.png", "./images/activities/GANADORA.png", "./images/activities/VOTOS.png"]
    },
    "astronomica": {
        title: "Salida Astronómica",
        date: "20 y 21 de febrero de 2026",
        description: "<p>La pasada noche del 20 al 21 de febrero, nuestra delegación junto a la de la UV hospedó una fantástica jornada en el Tossal de la Verge, Villalonga.</p><p>Los más de 50 participantes empezaron a llegar sobre las 20 de la tarde, para después cenar y escuchar a la fantástica Asociación de Astronomía de la UV, quienes nos explicaron qué veríamos esta noche de una manera sencilla pero llamativa.</p><p>Mientras los diferentes grupos de personas subían a la terraza a hacer la observación, ¡los demás se divertían en una Gymkana tematizada para la ocasión! La noche fue estupenda, llena de buenos momentos, nuevos compañeros y grandes recuerdos.</p><p>A la mañana siguiente desayunamos con las riquísimas rosquilletas de Velarte, y se hizo una ruta por la Senda dels cocons para disfrutar de la naturaleza que se echa de menos en la ciudad. Sin embargo, esta ruta nos dejaría hambrientos, pero por suerte pudimos contar con la paella de El mosset para saciarnos, ¡y qué buenas estaban!</p><p>Gracias a tod@s por venir, fue una experiencia estupenda.</p>",
        images: ["./images/activities/ASTRONOMICA 1.jpeg", "./images/activities/ASTRONOMICA 2.jpeg", "./images/activities/ASTRONOMICA 3.jpeg", "./images/activities/ASTRONOMICA 4.jpeg"]
    }
};

(function () {
    // 1. SI ESTAMOS EN actividades.html: al clicar una tarjeta, abrimos su página propia
    const activityCards = document.querySelectorAll('[data-id]');
    activityCards.forEach((card) => {
        card.addEventListener('click', () => {
            const dataId = card.getAttribute('data-id');
            if (dataId) {
                window.location.href = `./actividad.html?id=${encodeURIComponent(dataId)}`;
            }
        });
    });

    // 2. SI ESTAMOS EN actividad.html: leemos el ?id=... de la URL y rellenamos la página
    const detailContainer = document.getElementById('actividad-detalle');
    if (!detailContainer) return;

    const notFoundContainer = document.getElementById('actividad-no-encontrada');
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    const data = id ? activitiesData[id] : null;

    // Si la dirección no coincide con ningún evento, mostramos el aviso de error
    if (!data) {
        detailContainer.style.display = 'none';
        if (notFoundContainer) notFoundContainer.style.display = 'block';
        return;
    }

    // Rellenamos pestaña del navegador, fecha, título y descripción
    document.title = `${data.title} | Delegación Física UPV`;
    document.getElementById('actividad-fecha').textContent = data.date;
    document.getElementById('actividad-titulo').textContent = data.title;
    document.getElementById('actividad-descripcion').innerHTML = data.description;

    // Configuramos la galería de imágenes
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

    // Permitir pasar fotos con las flechas del teclado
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