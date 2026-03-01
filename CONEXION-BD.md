# Cómo conectar el formulario HTML con la base de datos en Python

Guía para desarrolladores junior: arquitectura y pasos para que el inventario funcione con una base de datos.

---

## ¿Cómo funciona la conexión?

```
┌─────────────────┐      fetch()       ┌─────────────────┐      SQL      ┌─────────────────┐
│   Navegador     │  ───────────────►  │  Python Flask   │  ─────────►  │  SQLite (BD)    │
│   HTML + JS     │  ◄───────────────  │  (API REST)     │  ◄─────────  │  inventario.db  │
└─────────────────┘   JSON (datos)     └─────────────────┘              └─────────────────┘
```

1. **HTML/JavaScript** (frontend): El formulario y la tabla que ves en el navegador.
2. **Flask** (backend): Recibe las peticiones, las procesa y habla con la base de datos.
3. **SQLite** (base de datos): Archivo `inventario.db` donde se guardan los medicamentos.

El JavaScript usa `fetch()` para enviar y recibir datos en formato JSON. Flask traduce esas peticiones en consultas SQL.

---

## Pasos para ejecutar el proyecto

### 1. Instalar Python

Asegúrate de tener Python 3.8 o superior instalado:

```bash
python3 --version
```

### 2. Crear un entorno virtual (recomendado)

```bash
cd "PROGRAMAS FARMACEUTICAS"
python3 -m venv venv
source venv/bin/activate   # En Windows: venv\Scripts\activate
```

### 3. Instalar Flask

```bash
pip install -r requirements.txt
```

### 4. Ejecutar el servidor

```bash
python app.py
```

Verás algo como:

```
Base de datos inicializada. Servidor en http://127.0.0.1:5000
 * Running on http://127.0.0.1:5000
```

### 5. Abrir en el navegador

Entra en: **http://127.0.0.1:5000**

---

## Endpoints de la API

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/api/medicamentos` | Obtener todos los medicamentos |
| POST | `/api/medicamentos` | Crear un nuevo medicamento |
| DELETE | `/api/medicamentos/<id>` | Eliminar un medicamento por ID |

---

## Flujo de datos al guardar un medicamento

1. El usuario rellena el formulario y pulsa "Agregar medicamento".
2. JavaScript recoge los datos y hace `fetch("/api/medicamentos", { method: "POST", body: JSON.stringify(datos) })`.
3. Flask recibe la petición en `crear_medicamento()`.
4. Flask ejecuta `INSERT INTO medicamentos ...` en SQLite.
5. Flask responde con `{ "id": 1, "mensaje": "Medicamento guardado correctamente" }`.
6. JavaScript añade la nueva fila a la tabla con el ID devuelto.

---

## Archivos del proyecto

| Archivo | Función |
|---------|---------|
| `app.py` | Servidor Flask, rutas API y conexión a SQLite |
| `inventario-farmacia.html` | Página principal con formulario y tabla |
| `inventario.js` | Lógica del frontend y llamadas a la API |
| `estilos-inventario.css` | Estilos de la interfaz |
| `inventario.db` | Base de datos SQLite (se crea al ejecutar `app.py`) |

---

## Cambiar a otra base de datos (PostgreSQL, MySQL)

Si más adelante quieres usar PostgreSQL o MySQL:

1. Instala el driver correspondiente: `psycopg2` (PostgreSQL) o `mysql-connector-python` (MySQL).
2. Sustituye en `app.py` la conexión SQLite por la de tu base de datos.
3. Adapta las consultas SQL si tu motor usa una sintaxis distinta.

SQLite es ideal para empezar porque no requiere instalación adicional y todo se guarda en un solo archivo.
