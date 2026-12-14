# Evaluación interactiva: Fundamentos de Wi-Fi

Proyecto estático creado con HTML, CSS y JavaScript puro. No requiere React, Node.js ni instalación de dependencias.

## Contenido
- 10 preguntas básicas sobre redes Wi-Fi.
- Orden aleatorio en cada inicio.
- 30 segundos por pregunta.
- Avance automático cuando se agota el tiempo.
- Calificación automática sobre 10.
- Identificación por nombre y revisión de respuestas.
- Bloqueo local de un intento por navegador/dispositivo.

## Cómo probarlo
1. Descarga y descomprime el proyecto.
2. Abre `index.html` en un navegador moderno.
3. Escribe el nombre del estudiante y pulsa **Iniciar evaluación**.

También puedes publicarlo con GitHub Pages:
1. Crea un repositorio en GitHub.
2. Sube `index.html`, los archivos `styles.css` y `script.js` a la raíz del repositorio.
3. En GitHub abre **Settings → Pages**.
4. En **Build and deployment**, selecciona **Deploy from a branch**.
5. Selecciona la rama `main` y la carpeta `/ (root)`, y guarda.
6. GitHub te mostrará la URL pública del sitio.

## Limitación importante: control por IP y registro centralizado
Esta primera versión guarda el intento en `localStorage` del navegador. Por eso:
- No es un bloqueo real por IP.
- El registro no se comparte entre computadoras.
- Borrar los datos del navegador o usar otro dispositivo puede permitir otro intento.
- No existe todavía un panel docente centralizado.

GitHub Pages solo aloja archivos estáticos; no ejecuta Java ni ofrece una base de datos privada. Para aplicar un límite real por IP y guardar resultados de todos los estudiantes, hay que conectar un backend/API (por ejemplo, Java con Spring Boot alojado externamente) y una base de datos. La IP compartida por varios estudiantes de una misma red puede bloquearlos a todos, por lo que suele ser mejor combinar un código único de estudiante con el control de intentos.

## Personalización
Las preguntas están en el arreglo `QUESTIONS` al inicio de `script.js`. Cada pregunta contiene:
- `topic`: categoría.
- `question`: enunciado.
- `options`: cuatro alternativas.
- `answer`: índice de la respuesta correcta (comienza en 0).
- `explanation`: explicación para la revisión final.
