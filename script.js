
/* =====================================
   SAN MATEO JOVEN
   Directorio de recursos municipales
===================================== */

const categorias = {

    "Ocio": {
        titulo: "Ocio y cultura",
        descripcion: "Espacios y recursos para disfrutar de tu tiempo libre.",
        recursos: [
            {
                nombre: "Casa de la Juventud",
                descripcion: "Espacio municipal dedicado a la juventud y sus actividades.",
                direccion: "Alameda de Santa Ana, 3",
                telefono: "928 661 350",
                email: "juventud@vegadesanmateo.org",
                horario: "Lunes a jueves: 16:00-19:45. Viernes: 16:00-20:00.",
                enlace: "https://www.vegadesanmateo.es/instalacion/casadelajuventud"
            }
        ]
    },

    "Empleo": {
        titulo: "Empleo",
        descripcion: "Recursos para encontrar trabajo y desarrollar tu futuro profesional.",
        recursos: [
            {
                nombre: "Agencia de Empleo y Desarrollo Local",
                descripcion: "Orientación laboral, formación, bolsa de empleo y asesoramiento para emprendedores.",
                direccion: "Alameda de Santa Ana, 3",
                telefono: "928 661 350",
                email: "adl@vegadesanmateo.org",
                enlace: "https://vegadesanmateo.es/instalacion/agencia-de-empleo-y-desarrollo-local"
            }
        ]
    },

    "Estudios": {
        titulo: "Estudios",
        descripcion: "Espacios y recursos para apoyar tu formación.",
        recursos: [
            {
                nombre: "Biblioteca Municipal",
                descripcion: "Espacio público de consulta, lectura y préstamo de libros.",
                direccion: "Calle del Agua, s/n",
                telefono: "928 661 892",
                email: "biblioteca@vegadesanmateo.org",
                enlace: "https://vegadesanmateo.es/instalaciones"
            }
        ]
    },

    
    "Deporte": {
        titulo: "Deporte",
        descripcion: "Descubre las instalaciones, clubes y actividades deportivas de Vega de San Mateo.",
        recursos: [

            {
                nombre: "Servicio Municipal de Deportes",
                descripcion: "Servicio encargado de la gestión y promoción de las actividades deportivas municipales.",
                direccion: "Alameda de Santa Ana, 3. Vega de San Mateo",
                telefono: "928 660 261",
                email: "deportes@vegadesanmateo.org",
                horario: "Lunes a viernes de 07:00 a 14:00. Sábados de 09:00 a 14:00.",
                enlace: "https://www.vegadesanmateo.es/instalacion/servicio-municipal-de-deportes"
            },

            {
                nombre: "Gimnasio Municipal",
                descripcion: "Instalación deportiva con máquinas para entrenamiento funcional, aeróbico y anaeróbico.",
                telefono: "928 660 261",
                email: "sum@vegadesanmateo.org",
                horario: "Lunes a viernes de 07:00 a 14:00 y de 16:00 a 22:00. Sábados de 09:00 a 14:00.",
                enlace: "https://www.vegadesanmateo.es/instalacion/gimnasio-municipal"
            },

            {
                nombre: "Piscina Municipal",
                descripcion: "Instalación acuática municipal con servicios de natación y espacios de ocio acuático.",
                telefono: "928 660 261",
                email: "sum@vegadesanmateo.org",
                enlace: "https://www.vegadesanmateo.es/instalaciones/deportes"
            }
            
            ,
            {
                nombre: "Club de Fútbol Panadería Pulido",
                descripcion: "Club deportivo vinculado al fútbol en Vega de San Mateo.",
                enlace: "https://www.vegadesanmateo.es/asociaciones-y-clubes"
            }


        ]
    },

    "Asociaciones": {
        titulo: "Asociaciones y colectivos",
        descripcion: "Conoce las asociaciones y colectivos que contribuyen a la vida social, cultural y juvenil del municipio.",
        recursos: [

            {
                nombre: "Asociación Jóvenes de La Caldereta",
                descripcion: "Asociación fundada en 2019 por jóvenes del municipio, en colaboración con la Concejalía de Juventud, para impulsar la dinamización juvenil.",
                enlace: "https://www.vegadesanmateo.es/asociaciones-y-clubes"
            },

            {
                nombre: "Asociación de la Mujer Rural (ASOMUR Canarias)",
                descripcion: "Colectivo relacionado con la participación y el asociacionismo de las mujeres rurales.",
                enlace: "https://www.vegadesanmateo.es/asociaciones-y-clubes"
            },

            {
                nombre: "Agrupación Folclórica Sombras de Medianías",
                descripcion: "Agrupación dedicada a la conservación y difusión de la cultura y el folclore tradicional.",
                enlace: "https://www.vegadesanmateo.es/asociaciones-y-clubes"
            },

            {
                nombre: "Unión Musical Vega de San Mateo",
                descripcion: "Asociación musical vinculada a la actividad cultural y musical del municipio.",
                enlace: "https://www.vegadesanmateo.es/asociaciones-y-clubes"
            },

            {
                nombre: "Coral Voces de Venus",
                descripcion: "Colectivo coral que participa en la actividad musical y cultural local.",
                enlace: "https://www.vegadesanmateo.es/asociaciones-y-clubes"
            }

        ]
    },

    "Servicios municipales": {
        titulo: "Servicios municipales",
        descripcion: "Encuentra los principales servicios públicos y recursos de atención ciudadana de Vega de San Mateo.",
        recursos: [

            {
                nombre: "Ayuntamiento de Vega de San Mateo",
                descripcion: "Administración municipal. Información general, atención ciudadana y gestión de servicios públicos.",
                direccion: "Alameda de Santa Ana, 3. Vega de San Mateo",
                telefono: "928 661 381",
                email: "info@vegadesanmateo.org",
                horario: "Lunes a viernes de 08:00 a 14:00.",
                enlace: "https://www.vegadesanmateo.es/instalaciones"
            },

            {
                nombre: "Servicios Sociales",
                descripcion: "Servicio municipal de información, orientación y atención social a la ciudadanía.",
                direccion: "Calle del Agua, edificio de Servicios Sociales.",
                telefono: "928 660 358 / 59 / 60",
                email: "ssociales@vegadesanmateo.org",
                horario: "Lunes a viernes de 08:00 a 15:00.",
                enlace: "https://www.vegadesanmateo.es/instalaciones"
            },

            {
                nombre: "Policía Local",
                descripcion: "Servicio municipal de seguridad ciudadana y atención a la población.",
                telefono: "928 661 844",
                email: "policia@vegadesanmateo.org",
                enlace: "https://www.vegadesanmateo.es/instalaciones"
            },

            {
                nombre: "Protección Civil",
                descripcion: "Agrupación local que colabora en la prevención y atención de emergencias.",
                telefono: "928 660 215",
                email: "pc@vegadesanmateo.org",
                enlace: "https://www.vegadesanmateo.es/instalaciones"
            },

            {
                nombre: "Oficina de Turismo",
                descripcion: "Punto de información sobre el patrimonio, los lugares de interés y los recursos turísticos del municipio.",
                telefono: "928 661 860",
                email: "turismo@vegadesanmateo.org",
                horario: "Martes a sábado de 09:00 a 14:00.",
                enlace: "https://www.vegadesanmateo.es/instalaciones"
            }

        ]
    },


};


/* MOSTRAR CATEGORÍAS */

function mostrarCategoria(categoria) {

    const datos = categorias[categoria];

    if (!datos) return;

    const resultados = document.getElementById("resultados");
    const titulo = document.getElementById("tituloCategoria");
    const texto = document.getElementById("textoCategoria");
    const listado = document.getElementById("listaRecursos");

    titulo.textContent = datos.titulo;
    texto.textContent = datos.descripcion;

    listado.innerHTML = "";

    if (datos.recursos.length === 0) {

        const aviso = document.createElement("p");

        aviso.textContent =
            "Estamos recopilando recursos de esta categoría.";

        listado.appendChild(aviso);

    } else {

        datos.recursos.forEach(recurso => {

            const tarjeta = document.createElement("article");
            tarjeta.className = "recurso-card";

            const nombre = document.createElement("h3");
            nombre.textContent = recurso.nombre;

            const descripcion = document.createElement("p");
            descripcion.textContent = recurso.descripcion;

            tarjeta.appendChild(nombre);
            tarjeta.appendChild(descripcion);

            // Crear los datos de contacto

            const datosContacto = [
                ["Dirección", recurso.direccion],
                ["Teléfono", recurso.telefono],
                ["Correo", recurso.email],
                ["Horario", recurso.horario]
            ];

            datosContacto.forEach(([etiqueta, valor]) => {

                if (!valor) return;

                const dato = document.createElement("p");
                dato.textContent = etiqueta + ": " + valor;

                tarjeta.appendChild(dato);

            });

            // Enlace a la página oficial

            if (recurso.enlace) {

                const enlace = document.createElement("a");

                enlace.href = recurso.enlace;
                enlace.textContent = "Consultar información oficial";
                enlace.target = "_blank";
                enlace.rel = "noopener noreferrer";

                tarjeta.appendChild(enlace);

            }

            listado.appendChild(tarjeta);

        });

    }

    resultados.style.display = "block";

    resultados.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
    });

}


/* BUZÓN DE SUGERENCIAS */

function enviarPropuesta() {

    const campo = document.getElementById("propuesta");
    const mensaje = document.getElementById("mensaje");

    const propuesta = campo.value.trim();

    if (propuesta === "") {

        mensaje.textContent = "Escribe una propuesta primero.";
        return;

    }

    if (propuesta.length < 10) {

        mensaje.textContent =
            "Cuéntanos un poco más sobre tu propuesta.";

        return;

    }

    mensaje.textContent =
        "¡Gracias por participar! La propuesta está preparada, " +
        "pero todavía no se ha enviado al Ayuntamiento.";

    campo.value = "";

}


console.log("SAN MATEO JOVEN: directorio cargado correctamente.");

/* =====================================
   BUSCADOR GENERAL DE SAN MATEO JOVEN
===================================== */


function normalizar(texto) {
    return texto
        .toLocaleLowerCase("es")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim();
}

function buscarRecursos() {

    const textoOriginal = document.getElementById("busqueda").value.trim();
    const texto = normalizar(textoOriginal);

    const filtro = document.getElementById("filtroCategoria").value;

    const resultados = document.getElementById("resultados");
    const titulo = document.getElementById("tituloCategoria");
    const descripcion = document.getElementById("textoCategoria");
    const listado = document.getElementById("listaRecursos");
    const mensaje = document.getElementById("mensajeBusqueda");

    // Palabras relacionadas con cada categoría

    const sinonimos = {
        "Ocio": ["ocio", "cultura", "eventos", "actividades", "talleres"],
        "Empleo": ["empleo", "trabajo", "ofertas", "laboral", "orientacion"],
        "Estudios": ["estudios", "becas", "formacion", "educacion", "biblioteca"],
        "Deporte": ["deporte", "futbol", "fútbol", "ajedrez", "clubes", "gimnasio"],
        "Asociaciones": ["asociaciones", "colectivos", "voluntariado", "participacion"],
        "Servicios municipales": ["ayuntamiento", "servicios", "ayudas", "tramites"]
    };

    let encontrados = [];

    Object.entries(categorias).forEach(([categoria, datos]) => {

        if (filtro !== "Todas" && filtro !== categoria) {
            return;
        }

        const palabrasCategoria = sinonimos[categoria] || [];

        const coincideCategoria = texto !== "" &&
            palabrasCategoria.some(palabra =>
                normalizar(palabra).includes(texto) ||
                texto.includes(normalizar(palabra))
            );

        datos.recursos.forEach(recurso => {

            const contenido = [
                recurso.nombre,
                recurso.descripcion,
                recurso.direccion,
                recurso.telefono,
                recurso.email,
                categoria
            ].filter(Boolean).join(" ");

            const coincideTexto =
                texto === "" ||
                normalizar(contenido).includes(texto) ||
                coincideCategoria;

            if (coincideTexto) {
                encontrados.push({
                    ...recurso,
                    categoria: categoria
                });
            }

        });

    });

    titulo.textContent = "Resultados de búsqueda";

    descripcion.textContent = textoOriginal
        ? "Resultados relacionados con: " + textoOriginal
        : "Recursos disponibles.";

    listado.innerHTML = "";

    if (encontrados.length === 0) {

        const aviso = document.createElement("p");
        aviso.textContent =
            "No hemos encontrado recursos. Prueba con otra palabra.";

        listado.appendChild(aviso);
        mensaje.textContent = "No se encontraron resultados.";

    } else {

        encontrados.forEach(recurso => {

            const tarjeta = document.createElement("article");
            tarjeta.className = "recurso-card";

            const categoria = document.createElement("small");
            categoria.textContent = recurso.categoria;

            const nombre = document.createElement("h3");
            nombre.textContent = recurso.nombre;

            const descripcion = document.createElement("p");
            descripcion.textContent = recurso.descripcion;

            tarjeta.appendChild(categoria);
            tarjeta.appendChild(nombre);
            tarjeta.appendChild(descripcion);

            const campos = [
                ["Dirección", recurso.direccion],
                ["Teléfono", recurso.telefono],
                ["Correo", recurso.email],
                ["Horario", recurso.horario]
            ];

            campos.forEach(([etiqueta, valor]) => {

                if (!valor) return;

                const dato = document.createElement("p");
                dato.textContent = etiqueta + ": " + valor;

                tarjeta.appendChild(dato);

            });

            if (recurso.enlace) {

                const enlace = document.createElement("a");

                enlace.href = recurso.enlace;
                enlace.textContent = "Consultar página oficial";
                enlace.target = "_blank";
                enlace.rel = "noopener noreferrer";

                tarjeta.appendChild(enlace);

            }

            listado.appendChild(tarjeta);

        });

        mensaje.textContent =
            "Hemos encontrado " + encontrados.length + " recurso(s).";

        if (texto.includes("beca")) {
            mensaje.textContent +=
                " Estos son recursos educativos relacionados; todavía falta incorporar información específica sobre convocatorias de becas.";
        }

    }

    resultados.style.display = "block";

    resultados.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
    });

}



/* BUSCAR TAMBIÉN PULSANDO ENTER */

document.getElementById("busqueda").addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        buscarRecursos();
    }

});
