# Cómo subir el proyecto a GitHub

Sigue estos pasos en orden.

---

## Paso 1: Crear una cuenta en GitHub (si no tienes)

Entra en [github.com](https://github.com) y crea una cuenta gratuita.

---

## Paso 2: Ir a la carpeta del proyecto

Abre la Terminal y ejecuta:

```bash
cd "/Users/salmaelsar/Desktop/PROGRAMAS FARMACEUTICAS"
```

---

## Paso 3: Inicializar Git e iniciar sesión

```bash
# Inicializar repositorio (solo la primera vez)
git init

# Configurar tu nombre y email (si no lo has hecho antes)
git config user.name "Tu Nombre"
git config user.email "tu-email@ejemplo.com"
```

---

## Paso 4: Añadir archivos y hacer el primer commit

```bash
# Ver qué archivos se van a subir
git status

# Añadir todos los archivos (venv e inventario.db se excluyen por .gitignore)
git add .

# Crear el primer commit
git commit -m "Inventario de farmacia: formulario, tabla, API Flask y SQLite"
```

---

## Paso 5: Crear el repositorio en GitHub

1. Entra en [github.com](https://github.com) e inicia sesión
2. Haz clic en el botón **"+"** (arriba a la derecha) → **"New repository"**
3. Rellena:
   - **Repository name:** `inventario-farmacia` (o el nombre que prefieras)
   - **Description:** (opcional) "Sistema de inventario para farmacias"
   - **Public**
   - **No** marques "Add a README" (ya tienes uno)
4. Haz clic en **"Create repository"**

---

## Paso 6: Conectar y subir

GitHub te mostrará comandos. Usa estos (cambia `TU-USUARIO` por tu nombre de usuario de GitHub):

```bash
# Añadir el repositorio remoto
git remote add origin https://github.com/TU-USUARIO/inventario-farmacia.git

# Subir el código
git branch -M main
git push -u origin main
```

Te pedirá usuario y contraseña. En GitHub ya no se usan contraseñas normales; necesitas un **Personal Access Token**:

1. En GitHub: **Settings** → **Developer settings** → **Personal access tokens**
2. **Generate new token (classic)**
3. Ponle un nombre y marca el permiso `repo`
4. Copia el token y úsalo como contraseña cuando `git push` lo pida

---

## Paso 7: Verificar

Refresca la página de tu repositorio en GitHub. Deberías ver todos los archivos del proyecto.

---

## Para futuras actualizaciones

Cuando hagas cambios y quieras subirlos:

```bash
cd "/Users/salmaelsar/Desktop/PROGRAMAS FARMACEUTICAS"
git add .
git commit -m "Descripción de los cambios"
git push
```
