# Gestor de Salud - IMC

## 📋 Descripción General

Aplicación web interactiva para gestión integral de datos de pacientes con cálculo automático del Índice de Masa Corporal (IMC). Incluye herramientas complementarias como calculadora matemática, gestor de ejercicios recomendados y análisis avanzado con métodos de JavaScript moderno.

## ✨ Características Principales

### 1. **Gestión de Pacientes**
- Registro de pacientes con nombre, apellido, peso y estatura
- Validación automática de datos en tiempo real
- Cálculo automático del IMC
- Clasificación de estado (Bajo peso, Peso normal, Sobrepeso, Obesidad)
- Tabla dinámica con visualización de todos los pacientes registrados
- Opción de eliminar registros individuales o todos de una vez
- Contador de pacientes registrados

### 2. **Calculadora Matemática**
- Operaciones matemáticas básicas (suma, resta, multiplicación, división)
- Interfaz interactiva con prompt
- Historial de operaciones guardado automáticamente
- Manejo de errores (división por cero, valores inválidos)

### 3. **Gestor de Ejercicios**
- Base de datos de ejercicios con información detallada
- Filtrado por intensidad (Baja, Media, Alta)
- Filtrado por tipo de ejercicio (Cardiovascular, Fuerza, Flexibilidad)
- Visualización en tabla con detalles de cada ejercicio

### 4. **Análisis Avanzado (map y forEach)**
- Procesamiento de ejercicios con `forEach()`
- Análisis de eficiencia con métodos combinados `map()` y `forEach()`
- Cálculo de estadísticas de ejercicios usando `map()`
- Presentación clara de resultados analíticos

### 5. **Persistencia de Datos**
- Almacenamiento local con `localStorage`
- Los datos persisten incluso después de cerrar el navegador
- Opción de limpiar todos los datos

### 6. **Estadísticas en Tiempo Real**
- Contador total de pacientes
- Contador de pacientes con peso normal
- Actualización automática al agregar/eliminar registros

## 🛠️ Tecnologías Utilizadas

| Tecnología | Versión | Propósito |
|-----------|---------|----------|
| **HTML5** | - | Estructura semántica |
| **CSS3** | - | Estilos y tema oscuro |
| **JavaScript (ES6+)** | - | Lógica y funcionalidades |
| **Bootstrap** | 5.3.0 | Framework responsive |
| **Font Awesome** | 6.4.0 | Iconografía |
| **localStorage** | Nativo | Persistencia de datos |

## 🎨 Diseño Visual

- **Tema**: Modo oscuro profesional
- **Paleta de Colores**:
  - Fondo principal: `#0f172a` → `#1e293b` (gradiente)
  - Header: `#1e3a8a` → `#1e1b4b` (gradiente azul)
  - Cards: `#1e293b` con bordes `#334155`
  - Texto principal: `#e2e8f0` (gris claro)
  - Acentos: `#3b82f6` (azul brillante)
  - Estados: Rojo (`#dc2626`), Verde (`#047857`)

- **Layout**: Grid responsive con distribución en múltiples filas
  - Primera fila: Formulario + Tabla de pacientes
  - Segunda fila: Calculadora + Gestor de Ejercicios + Análisis Avanzado
  - Tercera fila: Historial
  - Cuarta fila: Estadísticas

## 📁 Estructura de Archivos

```
proyecto-3/
├── index.html          # Estructura HTML y layouts
├── style.css           # Estilos y temas
├── script.js           # Lógica JavaScript (1498 líneas, 15 secciones)
└── README.md          # Este archivo
```

## 🚀 Cómo Usar

### Instalación
1. Descarga o clona el proyecto
2. Abre `index.html` en tu navegador web

### Flujo de Uso Básico

#### **Registrar Paciente**
1. Completa los campos: Nombre, Apellido, Peso (kg), Estatura (m)
2. Haz clic en "Agregar Paciente"
3. El IMC se calcula automáticamente
4. El paciente aparece en la tabla

**Métodos alternativos:**
- **Prompt Interactivo**: Clic en "Agregar con Prompt (Ctrl+P)"
- **Atajo de teclado**: Presiona `Ctrl+P`

#### **Usar Calculadora**
1. Haz clic en "Abrir Calculadora"
2. Ingresa los números y selecciona la operación
3. El resultado se muestra automáticamente
4. Revisa el historial en la sección "Historial de Calculadora"

#### **Filtrar Ejercicios**
1. **Ver todos**: Clic en "Ver Todos los Ejercicios"
2. **Por intensidad**: "Filtrar por Intensidad" + selecciona nivel
3. **Por tipo**: "Filtrar por Tipo" + selecciona categoría
4. Usa la barra de desplazamiento para ver toda la lista

#### **Análisis de Ejercicios**
- **forEach()**: Procesa ejercicios con iteración manual
- **Eficiencia (map + forEach)**: Combina métodos avanzados
- **Estadísticas (map)**: Calcula métricas de los ejercicios

#### **Limpiar Datos**
- **Campo específico**: Botón "Limpiar" (en el formulario)
- **Todos los registros**: "Eliminar Todos los Registros" (en la tabla)

## 📊 Secciones Principales del Código (script.js)

| Sección | Funcionalidad | Líneas |
|---------|--------------|--------|
| 1. Validación | Verificación de datos de entrada | ~100 |
| 2. IMC | Cálculos y clasificación de IMC | ~80 |
| 3. Pacientes | Gestión de registro de pacientes | ~120 |
| 4. localStorage | Persistencia de datos | ~90 |
| 5. Tabla | Generación dinámica de tabla HTML | ~110 |
| 6. Calculadora | Operaciones matemáticas | ~100 |
| 7. Historial | Registro de operaciones | ~80 |
| 8. Ejercicios | Base de datos y gestión | ~200 |
| 9. Filtros | Búsqueda por intensidad/tipo | ~150 |
| 10. forEach() | Procesamiento iterativo | ~100 |
| 11. map() | Transformación de datos | ~100 |
| 12. Análisis Avanzado | Combinación map + forEach | ~120 |
| 13. Estadísticas | Cálculos de agregación | ~90 |
| 14. UI/UX | Manejo de eventos y actualizaciones | ~150 |
| 15. Utilidades | Funciones auxiliares | ~80 |

## 🔄 Flujo de Datos

```
Usuario Input
     ↓
Validación (Reglas de negocio)
     ↓
Procesamiento (Cálculos, transformaciones)
     ↓
localStorage (Persistencia)
     ↓
DOM (Actualización visual)
     ↓
Usuario ve el resultado
```

## 📚 Ejemplos de Uso

### Ejemplo 1: Registrar un Paciente
```
Nombre: Juan
Apellido: Pérez
Peso: 75 kg
Estatura: 1.75 m

Resultado: IMC = 24.5 → Peso Normal ✓
```

### Ejemplo 2: Operación Matemática
```
Operación: 150 + 50
Resultado: 200
Guardado en historial automáticamente
```

### Ejemplo 3: Filtrar Ejercicios
```
Seleccionar: Intensidad = "Alta"
Resultado: Lista de 5 ejercicios de intensidad alta
```

## ⌨️ Atajos de Teclado

| Atajo | Acción |
|-------|--------|
| `Ctrl+P` | Abrir prompt para registrar paciente |

## 🎯 Validaciones Implementadas

- ✅ Nombre y Apellido: No vacíos, máximo 50 caracteres
- ✅ Peso: Número positivo, entre 1 y 500 kg
- ✅ Estatura: Número decimal, entre 0.5 y 3 metros
- ✅ Calculadora: Validación de operandos, manejo de división por cero
- ✅ Mensajes de error personalizados y claros

## 💾 Almacenamiento de Datos

Los datos se guardan en `localStorage` con las claves:
- `pacientes`: Array de objetos con datos de pacientes
- `historialCalculadora`: Array de operaciones realizadas

## 🌐 Compatibilidad

- ✅ Chrome / Edge / Firefox / Safari (últimas versiones)
- ✅ Responsive en desktop, tablet y móvil
- ✅ Soporte para JavaScript ES6+

## 📝 Notas Técnicas

### Conceptos JavaScript Implementados
- Variables (let, const, var)
- Funciones (tradicionales y flecha)
- Objetos y arrays
- Métodos: `map()`, `forEach()`, `filter()`, `find()`
- `localStorage` API
- Manipulación del DOM
- Event listeners
- Template strings
- Destructuring
- Spread operator
- Validación de datos

### Características de Accesibilidad
- Iconografía clara con Font Awesome
- Contraste de colores adecuado
- Etiquetas HTML semánticas
- Mensajes de error descriptivos
- Indicadores visuales de estado

## 🐛 Solución de Problemas

| Problema | Solución |
|----------|----------|
| Los datos no se guardan | Verifica que localStorage esté habilitado en el navegador |
| La tabla no se actualiza | Recarga la página (Ctrl+R) |
| Los ejercicios no aparecen | Haz clic en "Ver Todos los Ejercicios" primero |
| Errores en la consola | Verifica que todos los archivos están en la misma carpeta |

## 📞 Soporte y Mejoras Futuras

**Posibles mejoras:**
- Exportar datos a CSV/PDF
- Gráficas de progreso con Chart.js
- Autenticación de usuarios
- Backend con base de datos
- Recomendaciones personalizadas basadas en IMC
- Integración con APIs de salud

---

**Versión**: 1.0  
**Última actualización**: Enero 2026  
**Estado**: ✅ Completado y funcional

---

¡Gracias por usar Gestor de Salud - IMC! 💪
