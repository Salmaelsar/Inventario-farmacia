"""
Backend Flask para el inventario de farmacia.
Conecta el formulario HTML con una base de datos SQLite.
"""

import sqlite3
from flask import Flask, request, jsonify, send_from_directory
from pathlib import Path

app = Flask(__name__, static_folder=".")
BASE_DIR = Path(__file__).parent
DB_PATH = BASE_DIR / "inventario.db"


def get_db():
    """Crea conexión a la base de datos SQLite."""
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row  # Permite acceder a columnas por nombre
    return conn


def init_db():
    """Crea la tabla de medicamentos si no existe y añade datos de ejemplo."""
    conn = get_db()
    conn.execute("""
        CREATE TABLE IF NOT EXISTS medicamentos (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nombre TEXT NOT NULL,
            principio_activo TEXT,
            cantidad INTEGER NOT NULL,
            precio REAL,
            lote TEXT,
            caducidad TEXT,
            ubicacion TEXT,
            proveedor TEXT,
            creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    """)
    conn.commit()

    # Datos de ejemplo si la tabla está vacía
    cursor = conn.execute("SELECT COUNT(*) FROM medicamentos")
    if cursor.fetchone()[0] == 0:
        conn.executemany(
            "INSERT INTO medicamentos (nombre, principio_activo, cantidad, precio, lote, caducidad, ubicacion, proveedor) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
            [
                ("Paracetamol 500mg", "Paracetamol", 150, 2.45, "L2024-001", "2025-06-15", "Estante A1", ""),
                ("Ibuprofeno 600mg", "Ibuprofeno", 80, 3.20, "L2024-002", "2025-09-20", "Estante A2", ""),
                ("Amoxicilina 500mg", "Amoxicilina", 45, 4.80, "L2024-003", "2025-03-10", "Estante B1", ""),
            ],
        )
        conn.commit()

    conn.close()


# ============ RUTAS DE LA API ============

@app.route("/")
def index():
    """Sirve la página principal HTML."""
    return send_from_directory(BASE_DIR, "inventario-farmacia.html")


@app.route("/<path:filename>")
def static_files(filename):
    """Sirve CSS, JS y otros archivos estáticos."""
    return send_from_directory(BASE_DIR, filename)


@app.route("/api/medicamentos", methods=["GET"])
def listar_medicamentos():
    """Obtiene todos los medicamentos de la base de datos."""
    conn = get_db()
    cursor = conn.execute(
        "SELECT id, nombre, principio_activo, cantidad, precio, lote, caducidad, ubicacion, proveedor FROM medicamentos ORDER BY id DESC"
    )
    filas = cursor.fetchall()
    conn.close()

    medicamentos = [
        {
            "id": row["id"],
            "nombre": row["nombre"],
            "principio_activo": row["principio_activo"] or "",
            "cantidad": row["cantidad"],
            "precio": row["precio"],
            "lote": row["lote"] or "",
            "caducidad": row["caducidad"] or "",
            "ubicacion": row["ubicacion"] or "",
            "proveedor": row["proveedor"] or "",
        }
        for row in filas
    ]
    return jsonify(medicamentos)


@app.route("/api/medicamentos", methods=["POST"])
def crear_medicamento():
    """Guarda un nuevo medicamento en la base de datos."""
    datos = request.get_json()

    if not datos or "nombre" not in datos or "cantidad" not in datos:
        return jsonify({"error": "Faltan campos obligatorios: nombre y cantidad"}), 400

    conn = get_db()
    cursor = conn.execute(
        """
        INSERT INTO medicamentos (nombre, principio_activo, cantidad, precio, lote, caducidad, ubicacion, proveedor)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        """,
        (
            datos.get("nombre", ""),
            datos.get("principio_activo", ""),
            int(datos.get("cantidad", 0)),
            float(datos.get("precio") or 0),
            datos.get("lote", ""),
            datos.get("caducidad", ""),
            datos.get("ubicacion", ""),
            datos.get("proveedor", ""),
        ),
    )
    conn.commit()
    id_nuevo = cursor.lastrowid
    conn.close()

    return jsonify({"id": id_nuevo, "mensaje": "Medicamento guardado correctamente"}), 201


@app.route("/api/medicamentos/<int:id>", methods=["PUT"])
def actualizar_medicamento(id):
    """Actualiza un medicamento existente en la base de datos."""
    datos = request.get_json()

    if not datos or "nombre" not in datos or "cantidad" not in datos:
        return jsonify({"error": "Faltan campos obligatorios: nombre y cantidad"}), 400

    conn = get_db()
    cursor = conn.execute(
        """
        UPDATE medicamentos SET
            nombre = ?, principio_activo = ?, cantidad = ?, precio = ?,
            lote = ?, caducidad = ?, ubicacion = ?, proveedor = ?
        WHERE id = ?
        """,
        (
            datos.get("nombre", ""),
            datos.get("principio_activo", ""),
            int(datos.get("cantidad", 0)),
            float(datos.get("precio") or 0),
            datos.get("lote", ""),
            datos.get("caducidad", ""),
            datos.get("ubicacion", ""),
            datos.get("proveedor", ""),
            id,
        ),
    )
    conn.commit()
    actualizados = cursor.rowcount
    conn.close()

    if actualizados == 0:
        return jsonify({"error": "Medicamento no encontrado"}), 404

    return jsonify({"mensaje": "Medicamento actualizado correctamente"})


@app.route("/api/medicamentos/<int:id>", methods=["DELETE"])
def eliminar_medicamento(id):
    """Elimina un medicamento de la base de datos."""
    conn = get_db()
    cursor = conn.execute("DELETE FROM medicamentos WHERE id = ?", (id,))
    conn.commit()
    eliminados = cursor.rowcount
    conn.close()

    if eliminados == 0:
        return jsonify({"error": "Medicamento no encontrado"}), 404

    return jsonify({"mensaje": "Medicamento eliminado correctamente"})


# ============ INICIO ============

if __name__ == "__main__":
    init_db()
    print("Base de datos inicializada. Servidor en http://127.0.0.1:5000")
    app.run(debug=True, port=5000)
