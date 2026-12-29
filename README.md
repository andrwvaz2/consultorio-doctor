<div align="center">

<img src="docs/marca/banner-doctor.png" alt="Cuando sea grande: Doctor" width="100%">

<br>

# Cuando sea grande: Doctor

<p><strong>Un juego de roles para jugar en familia.</strong><br>El niño es el doctor; los pacientes son las personas de su casa.</p>

<p>
  <a href="https://andrwvaz2.github.io/consultorio-doctor/"><img src="docs/marca/btn-navegador.png" alt="Abrir en el navegador" height="48"></a>
  &nbsp;&nbsp;
  <a href="https://github.com/andrwvaz2/consultorio-doctor/releases/latest"><img src="docs/marca/btn-android.png" alt="Descargar APK (Android)" height="48"></a>
</p>

<p><sub>Gratuita · Sin anuncios ni compras · Sin cuentas · Android, iPhone, iPad y navegador</sub></p>

</div>

<br>

Mi hijo, en kínder, quería jugar al doctor con nosotros, no solo frente a una pantalla. Así nació esto: la tablet es su consultorio, la familia son los pacientes de verdad, y él firma la receta con el dedo. Quedó tan bien que lo preparé para que cualquier familia lo configure a su gusto.

Es la primera app de la serie *Cuando sea grande*.

## Jugar ahora

| Opción | Cómo empezar |
|---|---|
| **En el navegador, iPhone y iPad** | Abre [andrwvaz2.github.io/consultorio-doctor](https://andrwvaz2.github.io/consultorio-doctor/). En iPhone o iPad, ábrelo en **Safari** y toca **Compartir → Agregar a pantalla de inicio** para instalarlo como app. Se descarga desde GitHub Pages y funciona en el aparato. |
| **Android (APK)** | Descarga la última versión en [Releases](https://github.com/andrwvaz2/consultorio-doctor/releases/latest). Android va a avisar que es de origen desconocido; es normal, no está en Play Store todavía. |

La primera vez pide el nombre del doctor o la doctora y un PIN de 4 números para los ajustes de papás. Todo se configura: pacientes, logo con foto, frases de la receta y tratamientos.

## Así se juega

Sala de espera con la familia, tarjetas de síntomas con dibujos, rayos X con la cámara de la tablet, tratamiento a elegir (paleta de hielo, sopita, besito), receta firmada con el dedo y lista para compartir como imagen. Paciente curado, estrellita, y a otra cosa: el juego termina, no te deja pegado.

<table>
  <tr>
    <td align="center" valign="top" width="33%">
      <img src="docs/inicio.jpg" alt="Inicio del consultorio" height="390"><br><br>
      <strong>Inicio</strong><br>
      <sub>El consultorio con el nombre y foto del doctor o la doctora.</sub>
    </td>
    <td align="center" valign="top" width="33%">
      <img src="docs/sala-espera.jpg" alt="Sala de espera con la familia" height="390"><br><br>
      <strong>Sala de espera</strong><br>
      <sub>Los pacientes son las personas reales de la casa.</sub>
    </td>
    <td align="center" valign="top" width="33%">
      <img src="docs/tratamiento.jpg" alt="Selección de tratamiento" height="390"><br><br>
      <strong>Tratamiento</strong><br>
      <sub>Paleta de hielo, sopita, curita, besito y opciones editables.</sub>
    </td>
  </tr>
  <tr>
    <td align="center" valign="top" width="33%">
      <img src="docs/receta.jpg" alt="Receta firmada con el dedo" height="390"><br><br>
      <strong>Receta firmada</strong><br>
      <sub>El niño firma con el dedo y se puede compartir como imagen.</sub>
    </td>
    <td align="center" valign="top" width="33%">
      <img src="docs/paciente-curado.jpg" alt="Aviso de paciente curado" height="390"><br><br>
      <strong>Paciente curado</strong><br>
      <sub>Estrellita y cierre natural: la partida termina.</sub>
    </td>
    <td align="center" valign="top" width="33%">
      <img src="docs/ajustes.jpg" alt="Ajustes de papás protegidos con PIN" height="390"><br><br>
      <strong>Ajustes de papás</strong><br>
      <sub>Detrás del PIN: pacientes, logo, recetas, voz y respaldos.</sub>
    </td>
  </tr>
</table>

## Lo que creemos

| Principio | Cómo funciona |
|---|---|
| **El juego termina** | Nada de rachas, recompensas infinitas ni «vuelve mañana». |
| **Se juega con alguien** | La pantalla es el consultorio; los pacientes son de verdad. |
| **No se vende nada** | Sin anuncios, sin compras, sin notificaciones. El Ko-fi vive solo en ajustes de papás. |
| **Calma** | Colores de crayón, papel crema, pocos estímulos. Nada de neón parpadeante. |
| **Deciden los papás** | PIN para ajustes, y todo vive en el aparato: sin cuentas, sin rastreo. La única salida a la red es una consulta al día para saber si hay versión nueva, y está declarada en la app. |

> No voy a afirmar que esto hace más inteligente a su hijo. No lo sé. Lo que sí sé es que mi hijo me pide jugar, firma sus recetas y se ríe. Con eso me basta.

## Para quien quiera ver el código

Una sola base web sin dependencias que sirve tanto para el APK de Android como para la versión instalable en navegador.

| Pieza | Detalle |
|---|---|
| **App web** | HTML, CSS y JS vanilla en [`app/src/main/assets/www/`](app/src/main/assets/www/) |
| **Android** | APK con WebView local y puentes nativos para cámara y compartir |
| **Web instalable** | Publicada como PWA en GitHub Pages desde la misma carpeta |
| **Tipografías** | [Gochi Hand (OFL)](app/src/main/assets/www/fonts/OFL-gochihand.txt) y [Patrick Hand (OFL)](app/src/main/assets/www/fonts/OFL-patrickhand.txt) incluidas en [`www/fonts/`](app/src/main/assets/www/fonts/) |

## Lo que se viene

Esta es la primera app de la serie *Cuando sea grande*. Con la versión 1.5 ya llegó el Veterinario, dentro de esta misma app. Más adelante irán llegando otros oficios —restaurante, taller, bombero y más—, elegidos según lo que pidan las familias y sin prometer fechas.

También vamos a sumar un corazón dibujado por un niño al aviso de bienvenida de la app.

Si en casa les gustaría jugar a algún oficio en particular, pueden [abrir un issue](https://github.com/andrwvaz2/consultorio-doctor/issues) o comentar cuál quisieran ver después.

## Café

<div align="center">

<p>Si les sirvió y quieren invitarme un café:</p>

<p>
  <a href="https://ko-fi.com/andrwv"><picture><source media="(prefers-reduced-motion: reduce)" srcset="docs/marca/kofi-quieto.png"><img src="docs/marca/kofi.gif" alt="Taza de Ko-fi" width="96" height="96"></picture></a>
</p>

<p>
  <a href="https://ko-fi.com/andrwv"><img src="docs/marca/kofi-cafe.png" alt="Invitar un café en ko-fi.com/andrwv" height="68"></a>
</p>

</div>

<br>

<p align="center"><img src="docs/marca/separador.svg" alt="" width="240"></p>

<br>

<div align="center">

<img src="docs/corazon.svg" alt="Corazón dibujado por un niño" width="84">

### Para Piollito y Coneja

*que son la razón de todo esto, y los mejores pacientes del consultorio.*

</div>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/mostaza/mostaza-claro.svg">
    <img src=".github/mostaza/mostaza-color.svg" alt="Mostaza" width="160">
  </picture>
  <br>
  <sub>una app de Mostaza · De lo pequeño, fruto</sub>
</p>
