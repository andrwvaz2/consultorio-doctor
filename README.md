# Cuando sea grande: Doctor (APK independiente; etiqueta del launcher: «Doctor»)

> Hecho por un papá para su hijo. Si les sirvió, invítenme un café: https://ko-fi.com/andrwv

App de juego "doctor" para niños. Sin servidor ni cuentas: todo vive en el aparato (localStorage del WebView). Única salida a la red: aviso de versión nueva (INTERNET, solo desde Java, 1 GET anónimo/día a la API de releases de GitHub; el WebView sigue bloqueado a la red).
- Web: `app/src/main/assets/www/` (HTML/CSS/JS vanilla, fuentes locales). La app la sirve desde `https://consultorio.local/` interceptando requests (nada sale a la red).
- Android: `MainActivity` (WebView + puentes), `Camara` (Camera2 -> frames al WebView), `RecetaProvider` (compartir PNG/JSON).
- Compilar: `JAVA_HOME=~/Android/jdk ANDROID_HOME=~/Android/Sdk ./gradlew --offline assembleRelease` -> `consultorio.apk`.
- Firma: `~/Android/keys/consultorio.{jks,properties}` (fuera del repo; guárdala: sin ella no se puede actualizar la APK instalada).
- Primera vez: nombre + PIN de 4 números. Ajustes (PIN): doctor/lema/cédula/logo, pacientes, frases de recetas, tratamientos (agregar/quitar/renombrar), sonido/voz, exportar/importar config, cambiar PIN.
- No hay recuperación de PIN: Ajustes del sistema > Apps > Consultorio > Borrar datos (borra también config y recetas).

## iPhone / iPad (versión web instalable)
La misma carpeta `app/src/main/assets/www/` se publica en GitHub Pages (workflow `.github/workflows/pages.yml`) como PWA; no hay copia del código.
1. Abre el enlace de Pages del proyecto en **Safari** (en iPhone/iPad otros navegadores no instalan apps web).
2. Toca **Compartir → Agregar a pantalla de inicio**.
- La configuración (nombre, pacientes, recetas, PIN) vive **solo en ese aparato y en ese navegador/app instalada**; si borras los datos de Safari o la app, se pierde. Haz un respaldo con **Ajustes → Datos → Exportar configuración**.
- La cámara (Rayos X, foto del logo) necesita el enlace **HTTPS**; sin permiso, la app sigue funcionando sin cámara.
- Al publicar cambios, sube `VERSION` en `sw.js` para que las copias instaladas se actualicen.

## Internet y privacidad (lo que declara la app)
La APK pide INTERNET para **una sola cosa**: una vez al día consulta si existe una versión nueva (GET anónimo a la API de releases de GitHub). Nada más sale del aparato salvo lo que la familia decida compartir. GitHub ve la dirección de red del aparato, como en cualquier consulta. El aviso aparece solo dentro de Ajustes (tras el PIN). Está dicho también en Ajustes → Acerca de. El Ko-fi solo aparece ahí, nunca en pantallas de niño.
Las fuentes (Gochi Hand, Patrick Hand) van en `www/fonts/` con sus licencias OFL.
