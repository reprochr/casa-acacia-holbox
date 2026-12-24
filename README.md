# Casa Acacia Holbox

Sitio web React + Vite para Casa Acacia. Publicación configurada mediante GitHub Actions y GitHub Pages.

## Desarrollo
- Instalar dependencias: `npm install`
- Ejecutar localmente: `npm run dev`
- Generar compilación: `npm run build`

## Reservas
Los botones enlazan al motor externo de Holbox Beach Rental:
- Casa Acacia: https://holboxbeachrental.com/en/casa-acacia
- Los Cocos: https://holboxbeachrental.com/en/los-cocos-holbox-beach-rental

No se ha configurado una integración directa con Cloudbeds/Lodgify. No se debe presentar el sitio como integrado hasta disponer de los datos oficiales del motor de reservas y verificar el flujo.

## Fotografías
Las rutas originales de Casa Acacia en `casaacacia.com` se mantienen como fuente principal. Se añadieron respaldos remotos para algunos fallos de carga, basados en imágenes públicas asociadas a los anuncios. No se ha podido verificar que esos respaldos sean los archivos históricos exactos del inventario; no deben etiquetarse como originales históricos ni descargarse como si lo fueran.

Los archivos originales locales aún deben incorporarse cuando estén disponibles. El logo también depende de la URL pública original.

## Estado pendiente
- Descargar e incorporar los 12 archivos fotográficos históricos originales y el logo.
- Verificar visualmente cada fotografía y sus derechos/permiso de uso.
- Confirmar el contenido de las tarjetas de experiencias y sus destinos oficiales.
- Verificar desde un navegador real el motor de reservas y la compatibilidad del iframe.
- Probar la compilación y la publicación de GitHub Pages después del último commit.
- Integrar Cloudbeds solo con credenciales, identificador de propiedad y documentación proporcionados por el administrador autorizado.

## Seguridad de publicación
No modificar DNS ni el dominio oficial `casaacacia.com` sin autorización expresa.
