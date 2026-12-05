# Morf v23 · archivos para GitHub

Esta carpeta es plana (sin subcarpetas) a propósito: se sube completa desde la tablet.

## Subirla y probarla

1. En github.com crea un repositorio público (por ejemplo `morf-prueba`). El plan gratuito solo publica Pages desde repositorios públicos.
2. Add file, Upload files. Elige todos los archivos de esta carpeta, incluidos los tres `.png`, y confirma (Commit).
3. Settings, Pages: Source "Deploy from a branch", rama `main`, carpeta `/ (root)`. Guarda y espera uno o dos minutos.
4. Abre `https://TU-USUARIO.github.io/morf-prueba/` en Chrome. Menú de Chrome, "Instalar app" o "Añadir a pantalla de inicio".

## Qué probar en la tablet

- Al abrir sale el aviso de seguridad, cada vez.
- Reproductor: abre un video, ponlo en pantalla grande y deja activo "Efectos sobre el video". Los efectos deben reaccionar al sonido.
- Mapeo: en cada superficie prueba el selector Color y el botón "+ efecto".
- Ajustes, "Tamaño de letra, botones y opacidad": mueve "Botones Oramics" y "Botones mapeo".
- Ajustes, "Calidad visual y rendimiento": un solo menú.
- Control maestro: agrega `?maestro` al final de la dirección (o toca 7 veces seguidas la línea de versión en "Sin conexión y actualizaciones"). Registra tu contraseña y genera un código. Pruébalo en Ajustes, "Licencia y códigos".
- Sin conexión: cierra, apaga los datos y vuelve a abrir.

## Portada (para después)

Sube las imágenes a esta misma carpeta y escribe sus nombres en `portada.json`, por ejemplo `{"imagenes":["portada1.jpg","portada2.png"],"segundos":4}`. Hasta 8 imágenes; un toque pasa a la siguiente. Con la lista vacía la portada se omite.

## Si quieres protegerla con contraseña

Abre `proteger-app.html` en tu dispositivo, elige el `index.html` de esta carpeta, escribe la contraseña y sube el `index.html` cifrado en su lugar. Los demás archivos quedan igual. Probé que la versión cifrada abre bien.

## Ojo

- En un repositorio público cualquiera puede leer el código. Para probar basta; antes de publicar de verdad conviene un alojamiento con repositorio privado.
- Los datos de todos tus proyectos en `usuario.github.io` comparten el mismo almacenamiento del navegador. Morf solo toca sus propias claves.
- No subas tu respaldo de la clave maestra ni el archivo original sin cifrar si usas la protección.
