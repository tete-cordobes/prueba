# SEO Analyzer Pro

Una aplicación web profesional y visualmente impresionante para análisis y optimización SEO. Construida con Next.js, React, TypeScript y Tailwind CSS.

## Características

### Dashboard Interactivo
- Puntuación SEO general con visualización circular
- Métricas de tráfico orgánico y usuarios activos
- Gráficos de líneas para análisis de tendencias
- Gráficos circulares para distribución de keywords
- Alertas y recomendaciones en tiempo real
- Barras de progreso para métricas clave

### Analizador de URL
- Análisis completo de cualquier URL
- Puntuación SEO detallada
- Verificación de meta tags (title, description)
- Análisis de estructura de encabezados (H1, H2, H3)
- Conteo de palabras, imágenes y enlaces
- Detección de problemas y recomendaciones
- Medición de tiempo de carga

### Verificador de Meta Tags
- Generador de meta tags básicos
- Configuración de Open Graph (Facebook)
- Configuración de Twitter Cards
- Vista previa en Google Search
- Vista previa en Facebook
- Vista previa en Twitter
- Validación de longitud óptima
- Copiar código HTML generado

### Analizador de Palabras Clave
- Análisis de densidad de palabras clave
- Identificación automática de keywords principales
- Seguimiento de palabras clave objetivo
- Estadísticas de contenido (palabras, oraciones, párrafos)
- Recomendaciones de optimización
- Detección de keyword stuffing
- Ranking de palabras más frecuentes

### Auditoría Técnica SEO
- Análisis de rendimiento (Core Web Vitals)
- Verificación SEO On-Page
- Auditoría de seguridad (HTTPS, SSL)
- Optimización móvil (responsive design)
- Indexabilidad (robots.txt, sitemap)
- Puntuación por categorías
- Identificación de problemas críticos
- Recomendaciones priorizadas por impacto

## Tecnologías Utilizadas

- **Next.js 14**: Framework de React para producción
- **React 18**: Biblioteca de UI
- **TypeScript**: Tipado estático
- **Tailwind CSS**: Framework de CSS utility-first
- **Recharts**: Biblioteca de gráficos para React
- **Lucide React**: Iconos modernos
- **Axios**: Cliente HTTP
- **Cheerio**: Web scraping y parsing HTML

## Instalación

### Requisitos Previos
- Node.js 18 o superior
- npm o yarn

### Pasos de Instalación

1. Clona el repositorio:
```bash
git clone <tu-repositorio>
cd prueba
```

2. Instala las dependencias:
```bash
npm install
# o
yarn install
```

3. Inicia el servidor de desarrollo:
```bash
npm run dev
# o
yarn dev
```

4. Abre tu navegador en [http://localhost:3000](http://localhost:3000)

## Scripts Disponibles

- `npm run dev`: Inicia el servidor de desarrollo
- `npm run build`: Construye la aplicación para producción
- `npm start`: Inicia el servidor de producción
- `npm run lint`: Ejecuta el linter

## Estructura del Proyecto

```
prueba/
├── app/
│   ├── layout.tsx          # Layout principal de la app
│   ├── page.tsx            # Página principal con navegación
│   └── globals.css         # Estilos globales
├── components/
│   ├── Dashboard.tsx       # Componente del dashboard
│   ├── URLAnalyzer.tsx     # Componente de análisis de URL
│   ├── MetaTagChecker.tsx  # Componente de meta tags
│   ├── KeywordAnalyzer.tsx # Componente de análisis de keywords
│   ├── TechnicalAudit.tsx  # Componente de auditoría técnica
│   ├── Card.tsx            # Componente de tarjeta reutilizable
│   ├── Button.tsx          # Componente de botón reutilizable
│   ├── StatCard.tsx        # Componente de tarjeta de estadísticas
│   └── ProgressBar.tsx     # Componente de barra de progreso
├── public/                 # Archivos estáticos
├── package.json            # Dependencias del proyecto
├── tsconfig.json           # Configuración de TypeScript
├── tailwind.config.js      # Configuración de Tailwind
├── next.config.js          # Configuración de Next.js
└── README.md               # Este archivo
```

## Uso

### Dashboard
El dashboard muestra una vista general de las métricas SEO:
- Puntuación SEO general
- Tráfico orgánico y usuarios activos
- Páginas indexadas y velocidad de carga
- Gráficos de tendencias
- Recomendaciones de optimización

### Análisis de URL
1. Ingresa una URL en el campo de búsqueda
2. Haz clic en "Analizar"
3. Revisa la puntuación SEO y detalles
4. Examina los problemas detectados
5. Implementa las recomendaciones

### Meta Tags
1. Completa los campos del formulario
2. Observa las vistas previas en tiempo real
3. Verifica el checklist de optimización
4. Copia el código HTML generado
5. Pega el código en tu sitio web

### Palabras Clave
1. Pega tu contenido en el área de texto
2. Opcionalmente, define palabras clave objetivo
3. Haz clic en "Analizar Contenido"
4. Revisa la densidad de keywords
5. Ajusta tu contenido según las recomendaciones

### Auditoría Técnica
1. Ingresa la URL de tu sitio
2. Haz clic en "Auditar"
3. Espera a que se complete el análisis
4. Revisa la puntuación por categorías
5. Prioriza las correcciones según el impacto

## Características Visuales

- **Diseño Moderno**: Interfaz oscura con degradados y efectos glass
- **Animaciones Suaves**: Transiciones y efectos hover
- **Responsive**: Optimizado para desktop, tablet y móvil
- **Gráficos Interactivos**: Visualizaciones de datos con Recharts
- **Código de Colores**: Verde (óptimo), Naranja (mejorable), Rojo (crítico)
- **Iconografía Clara**: Iconos de Lucide para mejor UX

## Personalización

### Colores
Edita `tailwind.config.js` para personalizar la paleta de colores:
```javascript
theme: {
  extend: {
    colors: {
      primary: { ... }
    }
  }
}
```

### Componentes
Todos los componentes son modulares y reutilizables. Puedes importarlos en cualquier página:
```tsx
import Card from '@/components/Card'
import Button from '@/components/Button'
```

## Mejoras Futuras

- [ ] Integración con APIs reales de SEO
- [ ] Exportación de reportes en PDF
- [ ] Comparación de múltiples URLs
- [ ] Monitoreo de rankings en tiempo real
- [ ] Análisis de backlinks
- [ ] Generador de sitemaps
- [ ] Integración con Google Search Console
- [ ] Análisis de competencia
- [ ] Sugerencias de contenido con IA
- [ ] Alertas automáticas por email

## Contribuir

Las contribuciones son bienvenidas. Por favor:

1. Haz fork del proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

## Soporte

Si encuentras algún problema o tienes sugerencias, por favor abre un issue en el repositorio.

## Autor

Creado con Next.js y pasión por el SEO.

---

**SEO Analyzer Pro** - Optimiza tu presencia en línea
