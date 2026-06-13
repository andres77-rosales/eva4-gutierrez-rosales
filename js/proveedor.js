const TICKET = "AC3A098B-4CD0-41AF-81A5-41284248419B";

document.getElementById('formProveedor').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const rut = document.getElementById('rut').value.trim();
    const errorDiv = document.getElementById('errorRut');
    const resultadoDiv = document.getElementById('resultadoProveedor');
    
    errorDiv.style.display = 'none';
    resultadoDiv.innerHTML = '';

    if (!validarRut(rut)) {
        errorDiv.style.display = 'block';
        return;
    }

    document.getElementById('loader').style.display = 'block';
    document.getElementById('btnProveedor').disabled = true;

    try {
        const url = `https://api.mercadopublico.cl/servicios/v1/Publico/Empresas/BuscarProveedor?rutempresaproveedor=${rut}&ticket=${TICKET}`;
        const respuesta = await fetch(url);
        
        if (!respuesta.ok) throw new Error("Error al contactar Mercado Público");
        
        const datos = await respuesta.json();

        if (!datos.listaEmpresas || datos.listaEmpresas.length === 0) {
            resultadoDiv.innerHTML = `<div class="alert alert-warning">Proveedor no encontrado o RUT no registrado.</div>`;
            return;
        }

        const empresa = datos.listaEmpresas[0];
        
        resultadoDiv.innerHTML = `
            <div class="card border-success">
                <div class="card-header bg-success text-white">Resultado de Búsqueda</div>
                <div class="card-body">
                    <h5 class="card-title">${empresa.NombreEmpresa || "--"}</h5>
                    <p class="card-text"><strong>RUT:</strong> ${rut}</p>
                    <p class="card-text"><strong>Código Empresa:</strong> ${empresa.CodigoEmpresa || "--"}</p>
                </div>
            </div>
        `;

    } catch (error) {
        resultadoDiv.innerHTML = `<div class="alert alert-danger">Error: Intente más tarde. (${error.message})</div>`;
    } finally {
        document.getElementById('loader').style.display = 'none';
        document.getElementById('btnProveedor').disabled = false;
    }
});