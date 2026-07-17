/**
 * app.js - Lógica para el Formulario de Registro de La Gente del Petróleo
 * 
 * Este archivo maneja la carga de datos geográficos, la validación de campos,
 * la visualización condicional de campos según el país y el envío asíncrono
 * de los datos a la bandeja de correo correo@test.com utilizando Web3Forms.
 */

// ==========================================================================
// CONFIGURACIÓN DE CORREO
// ==========================================================================
// IMPORTANTE: Para que el formulario envíe los datos al correo correcto,
// debes colocar aquí tu clave de acceso (Access Key) provista por Web3Forms.
// 1. Ve a https://web3forms.com
// 2. Ingresa tu correo electrónico: correo@test.com
// 3. Recibirás una clave en tu bandeja de entrada.
// 4. Copia y pega esa clave entre las comillas a continuación:
const WEB3FORMS_ACCESS_KEY = "3e1e92d7-840e-40b4-8d16-132fbc4ceb1a";

// ==========================================================================
// LISTAS DE DATOS (PAÍSES Y ESTADOS DE VENEZUELA)
// ==========================================================================
const POPULAR_COUNTRIES = [
    "Venezuela",
    "Estados Unidos",
    "España",
    "Colombia",
    "Chile",
    "Argentina",
    "Perú",
    "Ecuador",
    "Panamá",
    "Canadá",
    "Reino Unido",
    "Italia",
    "Portugal",
    "Brasil",
    "México"
];

const OTHER_COUNTRIES = [
    "Alemania", "Andorra", "Angola", "Antigua y Barbuda", "Arabia Saudita", "Argelia", "Australia",
    "Austria", "Bahamas", "Barbados", "Bélgica", "Belice", "Bolivia", "Canadá", "China", "Chipre",
    "Costa Rica", "Croacia", "Cuba", "Dinamarca", "Dominica", "El Salvador", "Emiratos Árabes Unidos",
    "Francia", "Grecia", "Guatemala", "Guyana", "Haití", "Honduras", "Irlanda", "Islandia", "Israel",
    "Jamaica", "Japón", "Marruecos", "Noruega", "Nueva Zelanda", "Países Bajos", "Paraguay",
    "República Dominicana", "Rusia", "Suecia", "Suiza", "Trinidad y Tobago", "Uruguay"
].sort();

const VENEZUELAN_STATES = [
    "Amazonas", "Anzoátegui", "Apure", "Aragua", "Barinas", "Bolívar", "Carabobo", "Cojedes", 
    "Delta Amacuro", "Dependencias Federales", "Distrito Capital", "Falcón", "Guárico", "Lara", 
    "Mérida", "Miranda", "Monagas", "Nueva Esparta", "Portuguesa", "Sucre", "Táchira", 
    "Trujillo", "Vargas (La Guaira)", "Yaracuy", "Zulia"
];

const PROFESSIONS = {
    "Ingenierías": [
        "Ingeniería de Petróleo",
        "Ingeniería de Gas",
        "Ingeniería Química",
        "Ingeniería Geológica",
        "Ingeniería Geofísica",
        "Ingeniería de Yacimientos",
        "Ingeniería de Perforación",
        "Ingeniería de Producción",
        "Ingeniería Mecánica",
        "Ingeniería Eléctrica",
        "Ingeniería Industrial",
        "Ingeniería de Mantenimiento",
        "Ingeniería de Sistemas / Informática",
        "Ingeniería Civil",
        "Ingeniería Metalúrgica",
        "Ingeniería Ambiental"
    ],
    "Licenciaturas": [
        "Licenciatura en Geología",
        "Licenciatura en Geofísica",
        "Licenciatura en Química",
        "Licenciatura en Administración de Empresas",
        "Licenciatura en Contaduría Pública",
        "Licenciatura en Recursos Humanos",
        "Licenciatura en Relaciones Industriales",
        "Licenciatura en Economía",
        "Licenciatura en Derecho / Abogado",
        "Licenciatura en Comunicación Social",
        "Licenciatura en Seguridad, Higiene y Ambiente"
    ],
    "Técnicos Superiores (T.S.U.)": [
        "T.S.U. en Hidrocarburos / Petróleo",
        "T.S.U. en Química / Procesos Industriales",
        "T.S.U. en Mantenimiento Industrial",
        "T.S.U. en Instrumentación / Control",
        "T.S.U. en Higiene y Seguridad Industrial"
    ],
    "Otras Áreas": [
        "Otra profesión"
    ]
};

// ==========================================================================
// INICIALIZACIÓN Y EVENTOS
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("professional-form");
    const countrySelect = document.getElementById("country");
    const stateSelect = document.getElementById("state");
    const stateWrapper = document.getElementById("state-wrapper");
    const nationalIdInput = document.getElementById("national-id");
    const successScreen = document.getElementById("success-screen");
    const adminNotice = document.getElementById("admin-notice");
    const resetBtn = document.getElementById("reset-btn");
    const submitBtn = document.getElementById("submit-btn");
    
    // Selectores para Profesiones
    const professionSelect = document.getElementById("profession");
    const otherProfessionWrapper = document.getElementById("other-profession-wrapper");
    const otherProfessionInput = document.getElementById("other-profession");

    // Verificar si se ha configurado la clave de Web3Forms
    if (!WEB3FORMS_ACCESS_KEY || WEB3FORMS_ACCESS_KEY === "YOUR_ACCESS_KEY_HERE" || WEB3FORMS_ACCESS_KEY.trim() === "") {
        adminNotice.style.display = "flex";
        console.warn("La Gente del Petróleo: Web3Forms Access Key no configurada.");
    }

    // Poblar dropdown de Países
    populateCountries(countrySelect);

    // Poblar dropdown de Profesiones
    populateProfessions(professionSelect);

    // Escuchar cambio de Profesión
    professionSelect.addEventListener("change", (e) => {
        if (e.target.value === "Otra profesión") {
            otherProfessionWrapper.style.display = "flex";
            otherProfessionInput.focus();
        } else {
            otherProfessionWrapper.style.display = "none";
            otherProfessionInput.value = "";
            const group = otherProfessionInput.closest(".form-group");
            if (group) group.classList.remove("has-error");
        }
    });

    // Escuchar cambio de País
    countrySelect.addEventListener("change", (e) => {
        if (e.target.value === "Venezuela") {
            stateWrapper.style.display = "flex";
            populateStates(stateSelect);
        } else {
            stateWrapper.style.display = "none";
            stateSelect.innerHTML = '<option value="" disabled selected>Seleccione un estado</option>';
            stateSelect.value = "";
        }
    });

    // Validar entrada numérica en Cédula de Identidad
    nationalIdInput.addEventListener("input", (e) => {
        // Remover cualquier caracter que no sea un número
        e.target.value = e.target.value.replace(/\D/g, "");
    });

    // Validaciones en tiempo real (limpieza de errores al escribir)
    const inputsToValidate = form.querySelectorAll("input, select, textarea");
    inputsToValidate.forEach(input => {
        input.addEventListener("input", () => {
            const group = input.closest(".form-group");
            if (group && group.classList.contains("has-error")) {
                group.classList.remove("has-error");
            }
        });

        // Manejar selects de forma inmediata
        if (input.tagName === "SELECT") {
            input.addEventListener("change", () => {
                const group = input.closest(".form-group");
                if (group && group.classList.contains("has-error")) {
                    group.classList.remove("has-error");
                }
            });
        }
    });

    // Manejar envío de Formulario
    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        // Limpiar errores previos
        clearErrors(form);

        // Validar campos
        const isValid = validateForm(form);
        if (!isValid) {
            // Enfocar el primer elemento con error
            const firstError = form.querySelector(".form-group.has-error input, .form-group.has-error select");
            if (firstError) firstError.focus();
            return;
        }

        // Si falta la clave de Web3Forms, alertar y no proceder (solo en producción, o permitir simulación si es localhost)
        if (!WEB3FORMS_ACCESS_KEY || WEB3FORMS_ACCESS_KEY === "YOUR_ACCESS_KEY_HERE") {
            alert("Error: La clave de envío (Web3Forms Access Key) no está configurada en app.js. Por favor, contacte al administrador.");
            return;
        }

        // Iniciar estado de carga del botón
        setLoading(submitBtn, true);

        // Preparar los datos estructurados para el correo
        const formData = new FormData(form);
        const data = {};

        // Agregar propiedades de Web3Forms
        data["access_key"] = WEB3FORMS_ACCESS_KEY;

        // Asunto del correo estructurado de forma legible
        const fullName = `${formData.get("first-name")} ${formData.get("last-name")}`;
        const selectedProfession = formData.get("profession");
        const finalProfession = selectedProfession === "Otra profesión" ? (formData.get("other-profession") || "Otra") : selectedProfession;
        data["subject"] = `Censo: ${fullName} - ${finalProfession}`;
        data["from_name"] = "Registro Gente del Petróleo";

        // Mapear campos en español limpio para el cuerpo del correo
        data["Nombre Completo"] = `${formData.get("first-name")} ${formData.get("second-name") || ""} ${formData.get("last-name")} ${formData.get("second-last-name") || ""}`.replace(/\s+/g, ' ').trim();

        const ciVal = formData.get("national-id");
        data["Cédula de Identidad"] = ciVal ? `${formData.get("id-type")}-${ciVal}` : "No provista";

        data["Profesión / Especialidad"] = finalProfession;
        data["Fecha de Graduación"] = formatDate(formData.get("grad-date"));

        data["Perfil de LinkedIn"] = formData.get("linkedin") || "No provisto";
        data["¿Ejerce Actualmente?"] = document.getElementById("currently-practicing").checked ? "Sí" : "No";

        data["País de Residencia"] = formData.get("country") || "No provisto";
        if (formData.get("country") === "Venezuela") {
            data["Estado de Residencia"] = formData.get("state") || "No provisto";
        }

        data["Experiencia en Venezuela"] = formData.get("experience") || "No provista";

        try {
            // Realizar llamada API a Web3Forms
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify(data)
            });

            const result = await response.json();

            if (response.status === 200 && result.success) {
                // Éxito: Ocultar formulario, mostrar pantalla de éxito
                form.style.display = "none";
                successScreen.style.display = "block";
                form.reset();
                stateWrapper.style.display = "none";
                otherProfessionWrapper.style.display = "none";
            } else {
                // Error reportado por el servidor
                throw new Error(result.message || "Error al procesar el formulario.");
            }

        } catch (error) {
            console.error("Error al enviar formulario:", error);
            alert(`Ocurrió un inconveniente al enviar su registro: ${error.message || "Por favor intente nuevamente en unos minutos o contacte a soporte@test.com"}`);
        } finally {
            // Finalizar estado de carga
            setLoading(submitBtn, false);
        }
    });

    // Resetear Formulario (Registrar otro profesional)
    resetBtn.addEventListener("click", () => {
        successScreen.style.display = "none";
        form.style.display = "block";
    });
});

// ==========================================================================
// FUNCIONES AUXILIARES
// ==========================================================================

/**
 * Llena el select de países con los más populares arriba y luego el resto
 */
function populateCountries(selectElement) {
    // Agregar países populares
    POPULAR_COUNTRIES.forEach(country => {
        const opt = document.createElement("option");
        opt.value = country;
        opt.textContent = country;
        selectElement.appendChild(opt);
    });

    // Separador visual
    const separator = document.createElement("option");
    separator.disabled = true;
    separator.textContent = "────────────────────";
    selectElement.appendChild(separator);

    // Agregar otros países en orden alfabético
    OTHER_COUNTRIES.forEach(country => {
        if (!POPULAR_COUNTRIES.includes(country)) {
            const opt = document.createElement("option");
            opt.value = country;
            opt.textContent = country;
            selectElement.appendChild(opt);
        }
    });
}

/**
 * Llena el select de estados venezolanos
 */
function populateStates(selectElement) {
    // Si ya está poblado, no repetir
    if (selectElement.options.length > 1) return;

    VENEZUELAN_STATES.forEach(state => {
        const opt = document.createElement("option");
        opt.value = state;
        opt.textContent = state;
        selectElement.appendChild(opt);
    });
}

/**
 * Valida que los campos requeridos y formatos sean correctos
 */
function validateForm(form) {
    let isValid = true;

    // 1. Validar Primer Nombre
    const firstName = document.getElementById("first-name");
    if (!firstName.value.trim()) {
        showFieldError(firstName, "El primer nombre es obligatorio");
        isValid = false;
    }

    // 2. Validar Primer Apellido
    const lastName = document.getElementById("last-name");
    if (!lastName.value.trim()) {
        showFieldError(lastName, "El primer apellido es obligatorio");
        isValid = false;
    }

    // 3. Validar Cédula de Identidad (si tiene algún valor, debe ser numérico)
    const nationalId = document.getElementById("national-id");
    if (nationalId.value.trim() && !/^\d+$/.test(nationalId.value.trim())) {
        showFieldError(nationalId, "La cédula debe contener solo números");
        isValid = false;
    }

    // 4. Validar Profesión
    const profession = document.getElementById("profession");
    if (!profession.value) {
        showFieldError(profession, "La profesión es obligatoria");
        isValid = false;
    } else if (profession.value === "Otra profesión") {
        const otherProfession = document.getElementById("other-profession");
        if (!otherProfession.value.trim()) {
            showFieldError(otherProfession, "Por favor especifique su profesión");
            isValid = false;
        }
    }

    // 5. Validar Fecha de Graduación
    const gradDate = document.getElementById("grad-date");
    if (!gradDate.value) {
        showFieldError(gradDate, "La fecha de graduación es obligatoria");
        isValid = false;
    } else {
        // Verificar que la fecha de graduación no sea en el futuro lejano
        const selectedDate = new Date(gradDate.value);
        const today = new Date();
        // Permitir hasta un año en el futuro por si se gradúa pronto, pero no más
        today.setFullYear(today.getFullYear() + 1);
        if (selectedDate > today) {
            showFieldError(gradDate, "La fecha de graduación no es válida");
            isValid = false;
        }
    }

    // 6. Validar LinkedIn URL (si está llena)
    const linkedin = document.getElementById("linkedin");
    if (linkedin.value.trim()) {
        // Expresión regular simple para URL válida
        const urlPattern = /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([\/\w .-]*)*\/?$/i;
        if (!urlPattern.test(linkedin.value.trim())) {
            showFieldError(linkedin, "Ingrese una URL válida (ej. https://linkedin.com/in/usuario)");
            isValid = false;
        }
    }

    return isValid;
}

/**
 * Muestra el estado de error en un campo
 */
function showFieldError(inputElement, message) {
    const group = inputElement.closest(".form-group");
    if (group) {
        group.classList.add("has-error");
        const errorSpan = group.querySelector(".error-message");
        if (errorSpan) {
            errorSpan.textContent = message;
        }
    }
}

/**
 * Limpia todos los estilos de error del formulario
 */
function clearErrors(form) {
    const errorGroups = form.querySelectorAll(".form-group.has-error");
    errorGroups.forEach(group => {
        group.classList.remove("has-error");
    });
}

/**
 * Controla el spinner de carga en el botón de envío
 */
function setLoading(buttonElement, isLoading) {
    const btnText = buttonElement.querySelector(".btn-text");
    const btnLoader = buttonElement.querySelector(".btn-loader");

    if (isLoading) {
        buttonElement.disabled = true;
        btnText.style.visibility = "hidden";
        btnLoader.style.display = "block";
    } else {
        buttonElement.disabled = false;
        btnText.style.visibility = "visible";
        btnLoader.style.display = "none";
    }
}

/**
 * Convierte fechas del formato AAAA-MM-DD a DD/MM/AAAA
 */
function formatDate(dateString) {
    if (!dateString) return "";
    const parts = dateString.split("-");
    if (parts.length === 3) {
        return `${parts[2]}/${parts[1]}/${parts[0]}`;
    }
    return dateString;
}

/**
 * Llena el select de profesiones agrupándolas en optgroups
 */
function populateProfessions(selectElement) {
    for (const [category, list] of Object.entries(PROFESSIONS)) {
        const optgroup = document.createElement("optgroup");
        optgroup.label = category;
        
        list.forEach(prof => {
            const opt = document.createElement("option");
            opt.value = prof;
            opt.textContent = prof;
            optgroup.appendChild(opt);
        });
        
        selectElement.appendChild(optgroup);
    }
}
