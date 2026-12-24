# Casa Acacia Holbox

**Sitio publicado (GitHub Pages):** https://reprochr.github.io/casa-acacia-holbox/  
**Repositorio:** https://github.com/reprochr/casa-acacia-holbox

Sitio web React + Vite para Casa Acacia. Publicación configurada mediante GitHub Actions y GitHub Pages.

## Desarrollo
- Instalar dependencias: `npm install`
- Ejecutar localmente: `npm run dev`
- Generar compilación: `npm run build`

## Reservas y disponibilidad
Los botones de ambas propiedades dirigen al motor externo de Holbox Beach Rental:
- Casa Acacia: https://holboxbeachrental.com/en/casa-acacia
- Los Cocos: https://holboxbeachrental.com/en/los-cocos-holbox-beach-rental

El sitio incluye una comparación de las dos estancias y un acceso al calendario externo. No hay integración API confirmada con Cloudbeds/Lodgify; disponibilidad, precios y confirmación se consultan en la plataforma externa. No presentar el sitio como conectado a un PMS sin credenciales, identificador de propiedad y prueba técnica.

## Fotografías
Las rutas históricas de Casa Acacia en `casaacacia.com` siguen siendo la fuente principal. Se mantienen respaldos remotos para errores de carga; no se han verificado como archivos históricos originales. Los archivos locales originales y el logo aún deben incorporarse y revisarse visualmente.

## Pendientes reales
- Incorporar los 12 archivos fotográficos originales y el logo en el repositorio, tras recibirlos o recuperarlos con acceso autorizado.
- Verificar visualmente que cada imagen corresponde a la propiedad y que su uso está autorizado.
- Confirmar con el administrador los textos comerciales, servicios, políticas, pagos y cancelaciones.
- Probar el motor de reservaciones en móvil y escritorio; comprobar si permite iframe o exige abrir una pestaña externa.
- Ejecutar y verificar GitHub Actions / GitHub Pages tras el último commit.
- Añadir datos estructurados y analítica solo cuando se confirmen los datos comerciales y la política de privacidad.

## Publicación
Cada push a `main` ejecuta `.github/workflows/pages.yml`, que compila con Vite y publica `dist` en GitHub Pages. URL esperada: https://reprochr.github.io/casa-acacia-holbox/

No modificar DNS ni el dominio oficial `casaacacia.com` sin autorización expresa.
