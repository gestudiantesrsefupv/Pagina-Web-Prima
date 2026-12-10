// js/miembros.js
const juntaDirectiva = [
    {
        name: "Lucas M. Conde",
        role: "Presidente",
        image: "./images/members/icon.png",
        achievements: [
            "Coordinación general de la delegación y actividades anuales",
            "Organización de encuentros estudiantiles y divulgación científica"
        ],
        linkedin: "https://www.linkedin.com/",
        email: "lucas.conde@ejemplo.es"
    },
    {
        name: "Lucas Castelló",
        role: "Secretario",
        image: "./images/members/icon.png",
        achievements: [
            "Gestión de actas, documentación y coordinación interna"
        ],
        linkedin: "",
        email: ""
    },
    {
        name: "Belén Carreres",
        role: "Vicepresidenta",
        image: "./images/members/icon.png",
        achievements: [
            "Representación en eventos y participación en encuentros internacionales"
        ],
        linkedin: "https://www.linkedin.com/",
        email: "belen.carreres@ejemplo.es"
    },
    {
        name: "Rocío Sanchis",
        role: "Tesorera",
        image: "./images/members/icon.png",
        achievements: [
            "Supervisión del presupuesto y recursos de actividades"
        ],
        linkedin: "",
        email: "rocio.sanchis@ejemplo.es"
    }
];

const colaboradores = [
    {
        name: "Mario Jiménez",
        role: "Colaborador",
        image: "./images/members/icon.png",
        achievements: [],
        linkedin: "",
        email: ""
    },
    {
        name: "Patricia Michilot",
        role: "Colaboradora",
        image: "./images/members/icon.png",
        achievements: [],
        linkedin: "",
        email: ""
    },
    {
        name: "Juan José Scallan",
        role: "Colaborador",
        image: "./images/members/icon.png",
        achievements: [],
        linkedin: "",
        email: ""
    },
    {
        name: "Diana Valiullina",
        role: "Colaboradora",
        image: "./images/members/icon.png",
        achievements: [],
        linkedin: "",
        email: ""
    },
    {
        name: "Jorge Alcácer Saez",
        role: "Colaborador",
        image: "./images/members/icon.png",
        achievements: ["Uno de los organizadores principales de la Eureka Week", "Organizador de un viaje al CERN junto con la delegación nacional", "Participa en el desarrollo de la web", "Experto en ser sexy"],
        linkedin: "https://www.linkedin.com/in/jorge-alc%C3%A1cer-27b12839b?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
        email: "alcacerjorge12@gmail.com"
    },
    {
        name: "Aurora García Lloret",
        role: "Colaboradora",
        image: "./images/members/icon.png",
        achievements: [],
        linkedin: "",
        email: ""
    },
    {
        name: "Ester García Hernández",
        role: "Colaboradora",
        image: "./images/members/icon.png",
        achievements: [],
        linkedin: "",
        email: ""
    },
    {
        name: "Júlia Montagud Payà",
        role: "Colaboradora",
        image: "./images/members/icon.png",
        achievements: [],
        linkedin: "",
        email: ""
    },
    {
        name: "Ana López Neyra",
        role: "Colaboradora",
        image: "./images/members/icon.png",
        achievements: [],
        linkedin: "",
        email: ""
    },
    {
        name: "Pau Pastor Fort",
        role: "Colaborador",
        image: "./images/members/icon.png",
        achievements: [],
        linkedin: "",
        email: ""
    },
    {
        name: "Candela Prats Castellanos",
        role: "Colaboradora",
        image: "./images/members/icon.png",
        achievements: [],
        linkedin: "",
        email: ""
    },
    {
        name: "Rafael Rodríguez Blanes",
        role: "Colaborador",
        image: "./images/members/icon.png",
        achievements: [],
        linkedin: "",
        email: ""
    },
    {
        name: "Marcos Rodríguez Rodríguez",
        role: "Colaborador",
        image: "./images/members/icon.png",
        achievements: [],
        linkedin: "",
        email: ""
    }
];

(function() {
    const modalHTML = `
    <div id="member-modal" class="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6" style="display:none;" role="dialog" aria-modal="true" aria-labelledby="member-modal-name">
        <div id="member-modal-backdrop" class="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity"></div>
        <div class="relative w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white text-gray-900 shadow-2xl p-6 sm:p-8 z-10">
            <button id="member-modal-close" type="button" aria-label="Cerrar ficha" class="absolute right-4 top-4 rounded-full bg-gray-100 p-2 text-gray-600 hover:bg-gray-200 hover:text-gray-900 transition-colors cursor-pointer">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
            </button>

            <div class="flex flex-col sm:flex-row items-center gap-5 pb-6 border-b border-gray-100">
                <img id="member-modal-img" src="" alt="" class="w-24 h-24 rounded-2xl object-cover bg-gray-100 flex-shrink-0 shadow-sm">
                <div class="text-center sm:text-left">
                    <span id="member-modal-role" class="inline-block text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-3 py-1 rounded-full"></span>
                    <h2 id="member-modal-name" class="text-2xl font-bold text-gray-900 mt-2"></h2>
                </div>
            </div>

            <div id="member-modal-achievements-box" class="mt-6">
                <h3 class="text-sm font-bold uppercase tracking-wider text-gray-500 mb-3">Logros y aportaciones</h3>
                <ul id="member-modal-achievements" class="space-y-2 text-gray-700 text-sm list-disc pl-5"></ul>
            </div>

            <div id="member-modal-links" class="mt-6 pt-5 border-t border-gray-100 flex flex-wrap gap-3">
                <a id="member-modal-linkedin" href="#" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 transition-colors" style="display:none;">
                    <span>LinkedIn</span>
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path>
                    </svg>
                </a>
                <a id="member-modal-email" href="#" class="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors" style="display:none;">
                    <span>Enviar correo</span>
                    <span id="member-modal-email-text" class="text-emerald-100 font-normal hidden sm:inline"></span>
                </a>
            </div>
        </div>
    </div>
    `;
    document.body.insertAdjacentHTML("beforeend", modalHTML);

    const modal = document.getElementById("member-modal");
    const backdrop = document.getElementById("member-modal-backdrop");
    const closeBtn = document.getElementById("member-modal-close");
    const imgEl = document.getElementById("member-modal-img");
    const nameEl = document.getElementById("member-modal-name");
    const roleEl = document.getElementById("member-modal-role");
    const achBox = document.getElementById("member-modal-achievements-box");
    const achList = document.getElementById("member-modal-achievements");
    const linksBox = document.getElementById("member-modal-links");
    const linkedinEl = document.getElementById("member-modal-linkedin");
    const emailEl = document.getElementById("member-modal-email");
    const emailTextEl = document.getElementById("member-modal-email-text");

    function openMemberModal(member) {
        imgEl.src = member.image || "./images/members/icon.png";
        imgEl.alt = member.name;
        nameEl.textContent = member.name;
        roleEl.textContent = member.role;

        const achievements = Array.isArray(member.achievements) ? member.achievements.filter(Boolean) : [];
        if (achievements.length > 0) {
            achList.innerHTML = achievements.map(item => `<li>${item}</li>`).join("");
            achBox.style.display = "block";
        } else {
            achList.innerHTML = "";
            achBox.style.display = "none";
        }

        const hasLinkedin = Boolean(member.linkedin && member.linkedin.trim());
        const hasEmail = Boolean(member.email && member.email.trim());

        if (hasLinkedin) {
            linkedinEl.href = member.linkedin.trim();
            linkedinEl.style.display = "inline-flex";
        } else {
            linkedinEl.style.display = "none";
        }

        if (hasEmail) {
            const cleanEmail = member.email.trim();
            emailEl.href = `mailto:${cleanEmail}`;
            emailTextEl.textContent = `(${cleanEmail})`;
            emailEl.style.display = "inline-flex";
        } else {
            emailEl.style.display = "none";
        }

        linksBox.style.display = (hasLinkedin || hasEmail) ? "flex" : "none";

        modal.style.display = "flex";
        document.body.style.overflow = "hidden";
    }

    function closeMemberModal() {
        modal.style.display = "none";
        document.body.style.overflow = "";
    }

    backdrop.addEventListener("click", closeMemberModal);
    closeBtn.addEventListener("click", closeMemberModal);
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modal.style.display === "flex") {
            closeMemberModal();
        }
    });

    function renderMembers(containerId, list) {
        const container = document.getElementById(containerId);
        if (!container) return;

        container.innerHTML = "";

        list.forEach(member => {
            const card = document.createElement("div");
            card.className = "flex flex-col h-full overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1 cursor-pointer";
            card.innerHTML = `
                <div class="relative h-64 w-full overflow-hidden bg-gray-100">
                    <img alt="${member.name}" loading="lazy" decoding="async" data-nimg="fill" class="object-cover" style="position:absolute;height:100%;width:100%;left:0;top:0;right:0;bottom:0;color:transparent" src="${member.image || "./images/members/icon.png"}"/>
                </div>
                <div class="flex flex-col flex-grow text-center p-6">
                    <h2 class="font-bold text-gray-900 mb-1 text-xl">${member.name}</h2>
                    <p class="font-medium text-blue-600 text-sm">${member.role}</p>
                </div>
            `;
            card.addEventListener("click", () => openMemberModal(member));
            container.appendChild(card);
        });
    }

    renderMembers("junta-grid", juntaDirectiva);
    renderMembers("colaboradores-grid", colaboradores);
})();
