# Guía paso a paso: Ejecutar el inventario de farmacia

Sigue estos pasos **en orden** en la terminal de tu Mac.

---

## Paso 1: Abrir la terminal

- Presiona `Cmd + Espacio` y escribe "Terminal"
- O ve a **Aplicaciones → Utilidades → Terminal**

---

## Paso 2: Ir a la carpeta del proyecto

Copia y pega este comando (luego pulsa Enter):

```bash
cd "/Users/salmaelsar/Desktop/PROGRAMAS FARMACEUTICAS"
```

---

## Paso 3: Crear el entorno virtual (solo la primera vez)

```bash
python3 -m venv venv
```

Esto crea una carpeta `venv` con un Python aislado para este proyecto.

---

## Paso 4: Activar el entorno virtual

```bash
source venv/bin/activate
```

Verás `(venv)` al inicio de la línea, indicando que el entorno está activo.

---

## Paso 5: Instalar Flask

```bash
pip install flask
```

Si aparece un error de SSL o certificados, prueba:

```bash
pip install --trusted-host pypi.org --trusted-host files.pythonhosted.org flask
```

---

## Paso 6: Ejecutar el servidor

```bash
python app.py
```

Deberías ver algo como:

```
Base de datos inicializada. Servidor en http://127.0.0.1:5000
 * Serving Flask app 'app'
 * Running on http://127.0.0.1:5000
```

---

## Paso 7: Abrir en el navegador

1. Abre tu navegador (Chrome, Safari, Firefox, etc.)
2. En la barra de direcciones escribe: **http://127.0.0.1:5000**
3. Pulsa Enter

---

## ¿Qué verás?

- La página del inventario con los medicamentos de ejemplo
- Un formulario para agregar medicamentos
- Los datos se guardan en el archivo `inventario.db` (se crea automáticamente)

---

## Para detener el servidor

En la terminal donde está corriendo, pulsa `Ctrl + C`.

---

## Para volver a ejecutar otro día

En la terminal:

```bash
cd "/Users/salmaelsar/Desktop/PROGRAMAS FARMACEUTICAS"
source venv/bin/activate
python app.py
```

No necesitas volver a instalar Flask si ya lo hiciste en el Paso 5.

---

## Solución de problemas

| Problema | Solución |
|----------|----------|
| "python3: command not found" | Instala Python desde [python.org](https://www.python.org/downloads/) |
| Error de SSL al instalar | Usa: `pip install --trusted-host pypi.org --trusted-host files.pythonhosted.org flask` |
| "Address already in use" | El puerto 5000 está ocupado. Cierra otro programa que lo use o cambia el puerto en `app.py` |
| "No se pudo conectar con el servidor" en la web | Asegúrate de que el servidor está corriendo (Paso 6) y que abriste http://127.0.0.1:5000 |
