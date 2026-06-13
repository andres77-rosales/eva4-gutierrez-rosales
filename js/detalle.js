const TICKET = "AC3A098B-4CD0-41AF-81A5-41284248419B";

document.addEventListener('DOMContentLoaded', async () => {
    const parametros = new URLSearchParams(window.location.search);
    const codigo = parametros.get("codigo");

    if (!codigo) {
        mostrarError("No se proporcionó un código de licitación válido.");
        return;
    }

    const url = `https://api.mercadopublico.cl/servicios/v1/publico/licitaciones.json?codigo=${codigo}&ticket=${TICKET}`;

    try {
        const respuesta = await fetch(url);
        if (!respuesta.ok) throw new Error("Error HTTP al obtener el detalle.");
        
        const datos = await respuesta.json();
        if (!datos.Listado || datos.Listado.length === 0) throw new Error("Licitación no encontrada.");

        const licitacion = datos.Listado[0];

       
        document.getElementById('tituloCodigo').innerText = `Código: ${licitacion.CodigoExterno || "--"}`;
        document.getElementById('lblNombre').innerText = licitacion.Nombre || "--";
        document.getElementById('lblEstado').innerText = licitacion.Estado || "--";
        document.getElementById('lblMonto').innerText = licitacion.MontoEstimado || "--";
        document.getElementById('lblFecha').innerText = licitacion.FechaCierre || "--";
        
        if(licitacion.Comprador) {
            document.getElementById('lblOrganismo').innerText = licitacion.Comprador.NombreOrganismo || "--";
        }

        document.getElementById('tarjetaDetalle').style.display = 'block';

    } catch (error) {
        mostrarError("Error al cargar detalles de la licitación. Intente más tarde.");
    } finally {
        document.getElementById('loader').style.display = 'none';
    }
});

function mostrarError(mensaje) {
    const div = document.getElementById('errorDetalle');
    div.innerText = mensaje;
    div.style.display = 'block';
}