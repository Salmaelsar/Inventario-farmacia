# Inventario de Farmacia

Sistema de gestión de inventario para farmacias con formulario HTML, base de datos SQLite y backend en Python (Flask).

## Características

- Agregar, editar y eliminar medicamentos
- Búsqueda en tiempo real
- Alertas de caducidad (medicamentos por vencer o vencidos)
- Persistencia en base de datos SQLite

## Requisitos

- Python 3.8+
- Flask

## Instalación

```bash
# Crear entorno virtual
python3 -m venv venv
source venv/bin/activate   # En Windows: venv\Scripts\activate

# Instalar dependencias
pip install -r requirements.txt

# Ejecutar
python app.py
```

Abrir en el navegador: http://127.0.0.1:5000

## Estructura del proyecto

- `app.py` - Backend Flask y API REST
- `inventario-farmacia.html` - Interfaz web
- `inventario.js` - Lógica del frontend
- `estilos-inventario.css` - Estilos
- `inventario.db` - Base de datos (se crea al ejecutar)
