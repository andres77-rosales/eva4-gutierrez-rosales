const TICKET = "AC3A098B-4CD0-41AF-81A5-41284248419B";
let listaCompleta = [];
let paginaActual = 1;
const registrosPorPagina = 10;

document.getElementById('formLicitaciones').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const fecha = document.getElementById('fecha').value.trim();
    const estado = document.getElementById('estado').value;
    let valido = true;

    
    document.getElementById('errorFecha').style.display = 'none';
    document.getElementById('errorEstado').style.display = 'none';
    document.getElementById('mensajeErrorGlobal').style.display = 'none';

    if (!validarFecha(fecha)) {
        document.getElementById('errorFecha').style.display = 'block';
        valido = false;
    }
    if (estado === "") {
        document.getElementById('errorEstado').style.display = 'block';
        valido = false;
    }

    if (!valido) return;

    
    document.getElementById('loader').style.display = 'block';
    document.getElementById('tablaResultados').style.display = 'none';
    document.getElementById('controlesPaginacion').style.setProperty('display', 'none', 'important');
    document.getElementById('btnBuscar').disabled = true;

    try {
        const url = `https://api.mercadopublico.cl/servicios/v1/publico/licitaciones.json?fecha=${fecha}&estado=${estado}&ticket=${TICKET}`;
        const respuesta = await fetch(url);
        
        if (!respuesta.ok) throw new Error("Error en el servidor");
        
        const datos = await respuesta.json();
        
        if (!datos.Listado || datos.Listado.length === 0) {
            throw new Error("No se encontraron licitaciones con esos filtros.");
        }

        listaCompleta = datos.Listado;
        paginaActual = 1;
        mostrarPagina();

    } catch (error) {
        const errorDiv = document.getElementById('mensajeErrorGlobal');
        errorDiv.innerText = error.message;
        errorDiv.style.display = 'block';
    } finally {
        document.getElementById('loader').style.display = 'none';
        document.getElementById('btnBuscar').disabled = false;
    }
});

function mostrarPagina() {
    const inicio = (paginaActual - 1) * registrosPorPagina;
    const fin = inicio + registrosPorPagina;
    const fragmento = listaCompleta.slice(inicio, fin);
    
    const tbody = document.getElementById('cuerpoTabla');
    tbody.innerHTML = '';

    fragmento.forEach(licitacion => {
        
        tbody.innerHTML += `
            <tr>
                <td>${licitacion.CodigoExterno || "--"}</td>
                <td>${licitacion.Nombre || "--"}</td>
                <td>${licitacion.Estado || "--"}</td>
                <td>
                    <a href="detalle.html?codigo=${licitacion.CodigoExterno}" class="btn btn-sm btn-info text-white" aria-label="Ver detalle de licitación ${licitacion.CodigoExterno}">Ver Detalle</a>
                </td>
            </tr>
        `;
    });

    document.getElementById('tablaResultados').style.display = 'table';
    actualizarPaginacion();
}

function actualizarPaginacion() {
    document.getElementById('controlesPaginacion').style.setProperty('display', 'flex', 'important');
    document.getElementById('infoPagina').innerText = `Página ${paginaActual}`;
    
    document.getElementById('btnAnterior').disabled = paginaActual === 1;
    document.getElementById('btnSiguiente').disabled = (paginaActual * registrosPorPagina) >= listaCompleta.length;
}

document.getElementById('btnAnterior').addEventListener('click', () => {
    if (paginaActual > 1) { paginaActual--; mostrarPagina(); }
});

document.getElementById('btnSiguiente').addEventListener('click', () => {
    if ((paginaActual * registrosPorPagina) < listaCompleta.length) { paginaActual++; mostrarPagina(); }
});