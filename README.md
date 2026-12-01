# Wanderlust Explorer

Explorador de experiencias de viaje para Wanderlust Labs (MVP). Proyecto del bootcamp 4Geeks AI Engineering.

**Demo:** https://wanderlust-explorer-eight.vercel.app

## Funcionalidades
- 5 rutas con navegación del lado del cliente: Home, Explorador, Detalle, Favoritos, Perfil
- Búsqueda por título (regex case-insensitive) + filtros de categoría y destino, combinables
- Filtros sincronizados con la URL: los links se pueden compartir y los inputs se prellenan
- Favoritos en estado compartido (sin persistencia, según el alcance)

## Stack
Next.js 16 (App Router) · React · TypeScript · Tailwind CSS v4

## Cómo correrlo
```bash
npm install
npm run dev   # http://localhost:3000
```

## Decisiones técnicas
- **La URL como fuente de verdad de los filtros**: para que se pueda compartir una búsqueda entre usuarios usando la url manteniendo los filtros y los resultados.
- **Favoritos con Context + `useFavorites`**: como el layout recibe las páginas como `children`, no puede pasarles props. Con Context, cualquier página puede leer y cambiar los favoritos usando `useFavorites`.
- **`router.replace` en vez de `push`**: para que al escribir en el buscador la URL cambie a `?search=...` sin añadir una entrada al historial con cada letra, y el botón "atrás" solo deba usarse una vez para salir del explorador.
- **Dataset**: 100 experiencias generadas con un asistente de IA en `src/data/experiences.ts`

## Design References
- **Airbnb Experiences**: [https://www.airbnb.cl/s/experiences] — me inspiró: tarjetas con imagen grande y precio visible
![Airbnb Experiences](public/design-refs/airbnb-experiences.png)

- **GetYourGuide**: [https://www.getyourguide.com/es-es/] — me inspiró: barra de filtros arriba de la grilla
![Get Your Guide](public/design-refs/get-your-guide.png)

## Versiones
- **v1.0.0** — MVP completo según la spec

## Roadmap
- Persistir favoritos (localStorage o backend)
- Mantener los filtros al volver desde el detalle
- Filtro por precio y ordenamiento
- `generateMetadata` para SEO en el detalle
