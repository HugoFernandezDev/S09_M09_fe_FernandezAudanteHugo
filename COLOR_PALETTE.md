# 🎨 Paleta de Colores Profesional - EduSmart

## Filosofía de Diseño
Paleta moderna y profesional con colores neutrales elegantes + acentos sofisticados. Diseñada para máxima accesibilidad y coherencia visual.

---

## 📋 Colores Base (CSS Variables)

### Primarios
```css
--color-primary: #1e40af;           /* Azul profundo - botones principales, headers */
--color-primary-light: #3b82f6;     /* Azul claro - hover, transiciones */
--color-primary-lighter: #dbeafe;   /* Azul muy claro - fondos, badges */
```

### Acentos
```css
--color-accent: #059669;            /* Verde esmeralda - acciones secundarias, badges */
--color-accent-light: #d1fae5;      /* Verde claro - fondos de validación */
```

### Neutros
```css
--color-neutral-dark: #1f2937;      /* Gris oscuro - headings, emphasis */
--color-neutral-text: #374151;      /* Gris text - cuerpo, párrafos */
--color-text-secondary: #6b7280;    /* Gris light - descripciones, subtítulos */
--color-neutral-light: #f8fafc;     /* Gris muy claro - fondos de página */
--color-border: #e2e8f0;            /* Gris de borde - divisores, bordes */
```

### Estados
```css
--color-error: #dc2626;             /* Rojo - errores, validación fallida */
--color-error-light: #fee2e2;       /* Rojo claro - fondo de errores */
--color-success: #10b981;           /* Verde - éxito, validación exitosa */
```

---

## 🎯 Aplicación por Componente

### Header
- **Logo/Marca**: `--color-primary` (#1e40af)
- **Fondo**: Blanco transparente con blur (`rgba(248, 250, 252, 0.95)`)
- **Links hover**: `--color-primary` + underline
- **Botón acción**: Gradiente `primary → primary-light`

### Hero
- **Fondo**: Gradiente `primary → primary-light`
- **Botón**: Blanco con texto `--color-primary`
- **Overlay**: Radial gradient sutil para profundidad

### Formularios (Reactive Forms)
- **Labels**: `--color-neutral-dark`
- **Inputs focus**: Borde `--color-primary` + shadow `rgba(30, 64, 175, 0.1)`
- **Válido**: Borde y fondo `--color-accent` + `--color-accent-light`
- **Inválido**: Borde y fondo `--color-error` + `--color-error-light`

### Tarjetas de Cursos
- **Borde superior**: Gradiente `primary → accent`
- **Fondo**: Blanco
- **Hover**: Elevación + cambio de borde

### Tabla de Inscripciones
- **Avatar**: Gradiente `primary → primary-light`
- **Badge de curso**: Fondo `--color-primary-lighter` + texto `--color-primary`
- **Filas hover**: Background `rgba(30, 64, 175, 0.02)`
- **Botones de acción**: Verde/Rojo suaves

### Footer
- **Fondo**: Gradiente `neutral-dark → más oscuro`
- **Texto**: Grises claros
- **Enlaces**: `--color-primary-light`

---

## 🔄 Transiciones y Efectos

```css
/* Smooth transitions */
transition: all 0.3s ease;

/* Buttons hover */
- transform: translateY(-2px)
- box-shadow increase

/* Form fields focus */
- border-color change
- box-shadow: 0 0 0 3px rgba(color, 0.1)

/* Cards hover */
- transform: translateY(-8px)
- box-shadow enhancement
```

---

## 📱 Responsive Considerations

- Colores mantienen consistencia en todos los breakpoints
- Contraste verificado para accesibilidad (WCAG AA)
- Fondos gradientes se adaptan a dispositivos pequeños

---

## ✅ Checklist de Consistencia

- [ ] Header: Logo azul profundo
- [ ] Hero: Fondo gradiente azul, botón blanco
- [ ] Formularios: Inputs con estados claros
- [ ] Botones: Gradientes consistentes
- [ ] Tablas: Avatares y badges con tema
- [ ] Footer: Gris oscuro elegante
- [ ] Validaciones: Verde (éxito) / Rojo (error)
- [ ] Espacios: Suficiente breathing room
- [ ] Sombras: Sutiles pero perceptibles

---

**Ultima actualización**: Mayo 2026
**Versión**: 1.0
