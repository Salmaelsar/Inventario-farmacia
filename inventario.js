// Funcionalidad básica para el inventario de farmacia
// Conectado con backend Python (Flask) y base de datos SQLite

const API_URL = "/api/medicamentos"; // Misma URL que el servidor Flask

const DIAS_AVISO_CADUCIDAD = 30; // Avisar cuando falten 30 días o menos

// ============ FUNCIÓN PARA CREAR UNA FILA DE TABLA ============
function crearFilaMedicamento(med) {
    const tr = document.createElement("tr");
    tr.dataset.id = med.id;
    tr.dataset.proveedor = med.proveedor || "";
    tr.innerHTML = `
        <td>${med.nombre}</td>
        <td>${med.principio_activo || "-"}</td>
        <td>${med.cantidad}</td>
        <td>${med.precio || "-"}</td>
        <td>${med.lote || "-"}</td>
        <td>${med.caducidad || "-"}</td>
        <td>${med.ubicacion || "-"}</td>
        <td>
            <button class="btn-icono btn-editar" title="Editar">✎</button>
            <button class="btn-icono btn-eliminar" title="Eliminar">✕</button>
        </td>
    `;
    return tr;
}

// ============ CARGAR MEDICAMENTOS DESDE LA BASE DE DATOS ============
async function cargarMedicamentos() {
    const cuerpoTabla = document.getElementById("cuerpo-tabla");
    cuerpoTabla.innerHTML = "";

    try {
        const respuesta = await fetch(API_URL);
        if (!respuesta.ok) throw new Error("Error al cargar medicamentos");

        const medicamentos = await respuesta.json();

        medicamentos.forEach(function (med) {
            cuerpoTabla.appendChild(crearFilaMedicamento(med));
        });

        verificarCaducidad();
    } catch (error) {
        console.error(error);
        cuerpoTabla.innerHTML = '<tr><td colspan="8" style="text-align:center; color:#dc2626;">No se pudo conectar con el servidor. ¿Está ejecutándose Python?</td></tr>';
    }
}

// ============ VERIFICAR CADUCIDAD ============
function verificarCaducidad() {
    const cuerpoTabla = document.getElementById("cuerpo-tabla");
    const filas = cuerpoTabla.querySelectorAll("tr");
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);

    const porVencer = [];
    const vencidos = [];

    filas.forEach(function (fila) {
        const celdas = fila.querySelectorAll("td");
        if (celdas.length < 6) return;

        const nombre = celdas[0].textContent.trim();
        const caducidadTexto = celdas[5].textContent.trim();

        if (!caducidadTexto || caducidadTexto === "-") return;

        const [anio, mes, dia] = caducidadTexto.split("-").map(Number);
        const fechaCaducidad = new Date(anio, mes - 1, dia);
        fechaCaducidad.setHours(0, 0, 0, 0);

        const diasRestantes = Math.ceil((fechaCaducidad - hoy) / (1000 * 60 * 60 * 24));

        if (diasRestantes < 0) {
            vencidos.push({ nombre, dias: Math.abs(diasRestantes) });
            fila.classList.add("vencido");
            fila.classList.remove("por-vencer");
        } else if (diasRestantes <= DIAS_AVISO_CADUCIDAD) {
            porVencer.push({ nombre, dias: diasRestantes });
            fila.classList.add("por-vencer");
            fila.classList.remove("vencido");
        } else {
            fila.classList.remove("por-vencer", "vencido");
        }
    });

    if (vencidos.length > 0 || porVencer.length > 0) {
        let mensaje = "";

        if (vencidos.length > 0) {
            mensaje += "⚠️ VENCIDOS (requieren atención inmediata):\n";
            vencidos.forEach((m) => {
                mensaje += `• ${m.nombre} — venció hace ${m.dias} día(s)\n`;
            });
        }

        if (porVencer.length > 0) {
            mensaje += "\n⏰ Por vencer (próximos " + DIAS_AVISO_CADUCIDAD + " días):\n";
            porVencer.forEach((m) => {
                mensaje += `• ${m.nombre} — vence en ${m.dias} día(s)\n`;
            });
        }

        alert("Alerta de caducidad\n\n" + mensaje);
    }
}

// ============ MODO EDICIÓN ============
function modoAgregar() {
    document.getElementById("formulario-titulo").textContent = "Agregar medicamento";
    document.getElementById("btn-submit").textContent = "Agregar medicamento";
    document.getElementById("btn-cancelar").style.display = "none";
}

function modoEditar(med) {
    document.getElementById("formulario-titulo").textContent = "Editar medicamento";
    document.getElementById("btn-submit").textContent = "Guardar cambios";
    document.getElementById("btn-cancelar").style.display = "inline-block";

    document.getElementById("nombre").value = med.nombre;
    document.getElementById("principio-activo").value = med.principio_activo || "";
    document.getElementById("cantidad").value = med.cantidad;
    document.getElementById("precio").value = med.precio || "";
    document.getElementById("lote").value = med.lote || "";
    document.getElementById("caducidad").value = med.caducidad || "";
    document.getElementById("ubicacion").value = med.ubicacion || "";
    document.getElementById("proveedor").value = med.proveedor || "";
}

// ============ INICIO - CUANDO CARGA LA PÁGINA ============
document.addEventListener("DOMContentLoaded", function () {
    const formulario = document.getElementById("formulario-medicamento");
    const cuerpoTabla = document.getElementById("cuerpo-tabla");
    const inputBusqueda = document.getElementById("busqueda");
    let editandoId = null;

    // Cargar medicamentos desde la base de datos
    cargarMedicamentos();

    // Agregar o editar medicamento
    formulario.addEventListener("submit", async function (e) {
        e.preventDefault();

        const datos = {
            nombre: document.getElementById("nombre").value,
            principio_activo: document.getElementById("principio-activo").value,
            cantidad: parseInt(document.getElementById("cantidad").value, 10),
            precio: parseFloat(document.getElementById("precio").value) || 0,
            lote: document.getElementById("lote").value,
            caducidad: document.getElementById("caducidad").value,
            ubicacion: document.getElementById("ubicacion").value,
            proveedor: document.getElementById("proveedor").value,
        };

        try {
            if (editandoId) {
                // Actualizar medicamento existente
                const respuesta = await fetch(`${API_URL}/${editandoId}`, {
                    method: "PUT",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(datos),
                });

                const resultado = await respuesta.json();

                if (!respuesta.ok) {
                    alert("Error: " + (resultado.error || "No se pudo actualizar"));
                    return;
                }

                const filaAntigua = cuerpoTabla.querySelector(`tr[data-id="${editandoId}"]`);
                const medActualizado = { ...datos, id: editandoId };
                filaAntigua.replaceWith(crearFilaMedicamento(medActualizado));

                editandoId = null;
                formulario.reset();
                modoAgregar();
                verificarCaducidad();
            } else {
                // Crear nuevo medicamento
                const respuesta = await fetch(API_URL, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(datos),
                });

                const resultado = await respuesta.json();

                if (!respuesta.ok) {
                    alert("Error: " + (resultado.error || "No se pudo guardar"));
                    return;
                }

                const nuevoMed = { ...datos, id: resultado.id };
                cuerpoTabla.appendChild(crearFilaMedicamento(nuevoMed));
                formulario.reset();
                verificarCaducidad();
            }
        } catch (error) {
            console.error(error);
            alert("No se pudo conectar con el servidor. ¿Está ejecutándose Python?");
        }
    });

    // Cancelar edición
    document.getElementById("btn-cancelar").addEventListener("click", function () {
        editandoId = null;
        formulario.reset();
        modoAgregar();
    });

    // Al limpiar el formulario, salir del modo edición
    document.getElementById("btn-limpiar").addEventListener("click", function () {
        editandoId = null;
        modoAgregar();
        document.getElementById("btn-cancelar").style.display = "none";
    });

    // Eliminar medicamento: enviar DELETE al servidor
    cuerpoTabla.addEventListener("click", async function (e) {
        if (e.target.classList.contains("btn-eliminar")) {
            const fila = e.target.closest("tr");
            const id = fila?.dataset.id;

            if (!id) return;
            if (!confirm("¿Eliminar este medicamento?")) return;

            try {
                const respuesta = await fetch(`${API_URL}/${id}`, { method: "DELETE" });

                if (respuesta.ok) {
                    fila.remove();
                    if (editandoId === id) {
                        editandoId = null;
                        formulario.reset();
                        modoAgregar();
                        document.getElementById("btn-cancelar").style.display = "none";
                    }
                } else {
                    const error = await respuesta.json();
                    alert("Error: " + (error.error || "No se pudo eliminar"));
                }
            } catch (error) {
                console.error(error);
                alert("No se pudo conectar con el servidor.");
            }
        }

        if (e.target.classList.contains("btn-editar")) {
            const fila = e.target.closest("tr");
            const id = fila?.dataset.id;
            if (!id) return;

            const celdas = fila.querySelectorAll("td");
            const precioTexto = celdas[3].textContent.trim();
            const med = {
                id: parseInt(id, 10),
                nombre: celdas[0].textContent.trim(),
                principio_activo: celdas[1].textContent.trim() || "",
                cantidad: parseInt(celdas[2].textContent.trim(), 10) || 0,
                precio: precioTexto === "-" ? "" : precioTexto,
                lote: celdas[4].textContent.trim() || "",
                caducidad: celdas[5].textContent.trim() || "",
                ubicacion: celdas[6].textContent.trim() || "",
                proveedor: fila.dataset.proveedor || "",
            };

            editandoId = id;
            modoEditar(med);
        }
    });

    // Búsqueda en la tabla
    inputBusqueda.addEventListener("input", function () {
        const texto = this.value.toLowerCase();
        const filas = cuerpoTabla.querySelectorAll("tr");

        filas.forEach(function (fila) {
            const textoFila = fila.textContent.toLowerCase();
            fila.style.display = textoFila.includes(texto) ? "" : "none";
        });
    });
});
