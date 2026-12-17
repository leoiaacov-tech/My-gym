# Mi Gym — cómo obtener el APK

1. Crea una cuenta gratis en github.com. Toca "New repository", ponle de nombre `mi-gym` y elige **Private** (privado). Crea el repositorio.
2. Toca "uploading an existing file" y sube TODO el contenido de esta carpeta, incluida la carpeta oculta `.github`.
   Si no ves `.github` (las carpetas ocultas no se muestran en muchos teléfonos), haz esto: Add file > Create new file, escribe como nombre `.github/workflows/build-apk.yml` y pega dentro el contenido del archivo `build-apk.yml` que viene en esta carpeta.
3. Toca "Commit changes".
4. Ve a la pestaña **Actions**. Si te lo pide, activa los workflows. Elige "Construir APK" y toca **Run workflow**.
5. Espera de 5 a 10 minutos. Cuando aparezca la palomita verde, abre esa ejecución y baja hasta **Artifacts**. Descarga `Mi-Gym-APK`, descomprímelo y dentro está `app-debug.apk`.
6. Pásalo a tu teléfono y ábrelo. Android te pedirá permitir instalar apps de esa fuente.

## Tus datos
La app instalada guarda sus datos aparte de la versión que usas ahora. Antes de instalar, en la versión actual ve a Ajustes > Respaldo > Copiar respaldo y pégalo en tus notas. Ya instalada, ve a Ajustes > Restaurar y pégalo.

## Actualizaciones
Cuando cambiemos la app, se sube el nuevo `www/index.html` y se repite el paso 4. La firma es siempre la misma, así que la nueva versión se instala encima sin perder tus datos.

Importante: este proyecto incluye la llave de firma (`migym.p12`). Mantén el repositorio **privado**.
