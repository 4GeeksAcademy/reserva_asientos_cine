# 🎬 Interfaz Web - Sistema de Reserva de Asientos

## Descripción

Se ha creado una interfaz web interactiva y moderna para el sistema de reserva de asientos de cine utilizando:
- **HTML5** para la estructura
- **Tailwind CSS** para el diseño responsivo y atractivo
- **TypeScript/JavaScript** para la lógica interactiva

## Características

### 🎯 Funcionalidades Principales

1. **Mapa Visual de Asientos**
   - Matriz interactiva de 8 filas × 10 columnas (80 asientos)
   - Visualización en tiempo real del estado de cada asiento
   - Colores intuitivos:
     - 🟢 **Verde**: Asiento disponible
     - 🔴 **Rojo**: Asiento ocupado
     - 🟠 **Naranja**: Asiento seleccionado

2. **Reserva de Asientos**
   - Hacer clic en asientos disponibles para seleccionarlos
   - Seleccionar múltiples asientos
   - Confirmar la reserva con un botón
   - Mensajes de confirmación para cada operación

3. **Búsqueda Automática de Contiguos**
   - Botón "Buscar Contiguos" para encontrar dos asientos libres juntos
   - Selecciona automáticamente el primer par encontrado
   - Maneja casos especiales (sala llena, sin contiguos)

4. **Estadísticas en Tiempo Real**
   - Total de asientos: 80
   - Asientos disponibles
   - Asientos ocupados
   - Porcentaje de ocupación
   - Barra visual de ocupación

5. **Acciones Adicionales**
   - Limpiar selección
   - Reiniciar sala (liberar todos los asientos)
   - Información de reserva actual

### 📊 Interfaz de Usuario

#### Sección Principal (Left)
```
┌─────────────────────────────────────┐
│   Mapa de Asientos                  │
├─────────────────────────────────────┤
│   🎬 PANTALLA 🎬                    │
│   ┌───────────────────────────────┐ │
│   │ Matriz de asientos clickeable │ │
│   │ • Leyenda de colores         │ │
│   └───────────────────────────────┘ │
└─────────────────────────────────────┘
```

#### Barra Lateral (Right)
```
┌──────────────────────┐
│   Estadísticas       │
├──────────────────────┤
│ Total:       80      │
│ Disponibles: XX      │
│ Ocupados:    XX      │
│ Ocupación:   XX.X%   │
└──────────────────────┘

┌──────────────────────┐
│   Acciones           │
├──────────────────────┤
│ 🔍 Buscar Contiguos  │
│ ✖️ Limpiar Selección │
│ 🔄 Reiniciar Sala    │
└──────────────────────┘

┌──────────────────────┐
│   Tu Reserva         │
├──────────────────────┤
│ X asientos selected  │
│ Fila Y, Asiento Z    │
│ ✓ Confirmar Reserva  │
└──────────────────────┘
```

### 🎨 Paleta de Colores

- **Fondo**: Gradiente oscuro (dark mode)
- **Asientos Disponibles**: Verde (#10b981)
- **Asientos Ocupados**: Rojo (#ef4444)
- **Asientos Seleccionados**: Naranja (#f59e0b)
- **Botones**: Gradientes multicolores
- **Texto**: Blanco/Slate

## 📋 Cómo Usar

### Opción 1: Interfaz Web Interactiva (Recomendado)

1. Abre el archivo `index.html` en tu navegador
2. Verás el mapa de asientos interactivo
3. Haz clic en los asientos verdes para seleccionarlos
4. Los asientos seleccionados se destacarán en naranja
5. Haz clic en "Confirmar Reserva" para completar
6. Recibirás notificaciones de confirmación o error

### Opción 2: Línea de Comandos

```bash
# Ejecutar la demostración completa
npm run console

# Compilar TypeScript
npm run build

# Verificar tipos TypeScript
npm run typecheck
```

## 🔄 Flujo de Usuario

```
1. Usuario abre index.html
                    ↓
2. Interfaz carga con matriz de asientos (todos disponibles)
                    ↓
3. Usuario selecciona asientos (1 o más)
                    ↓
4. Usuario elige una opción:
   a) Confirmar Reserva → Reserva los asientos seleccionados
   b) Buscar Contiguos → Busca automáticamente 2 juntos
   c) Limpiar Selección → Deselecciona todos
   d) Reiniciar Sala → Libera todos los asientos
                    ↓
5. Se muestra notificación (éxito o error)
                    ↓
6. Se actualizan estadísticas en tiempo real
```

## 📱 Responsiveness

La interfaz es completamente responsiva:
- **Pantallas grandes (>1024px)**: Layout de 2 columnas (mapa + sidebar)
- **Pantallas medianas (768px-1024px)**: Layout ajustado
- **Pantallas pequeñas (<768px)**: Layout apilado (mapa arriba, sidebar abajo)

## 🔔 Mensajes y Notificaciones

### Notificaciones de Éxito ✅
```
✅ Asiento Fila 1, Asiento 1 reservado
✅ Encontrados en Fila 3, Asientos 5 y 6
✅ Reserva confirmada exitosamente
✅ Sala reiniciada
```

### Notificaciones de Error ❌
```
❌ ASIENTO YA OCUPADO - Fila X, Asiento Y
❌ Sala llena - No hay asientos disponibles
❌ Sin asientos contiguos - No hay pares disponibles
❌ Selección limpiada
```

## 🛠️ Estructura Técnica

### Archivos Modificados
- **index.html**: Interfaz web completa con Tailwind CSS
- **src/main.ts**: Agregadas exportaciones para módulos ES6

### Tecnologías Utilizadas
- **TypeScript**: Tipado estático y seguridad
- **Tailwind CSS**: Framework de utilidades CSS (CDN)
- **Vite**: Build tool y dev server
- **ES6 Modules**: Importación/exportación de funciones

### Funciones Disponibles en la Web

```typescript
// Importadas del módulo TypeScript
import { 
  initializeSeatsMatrix,           // Crear nueva matriz
  reserveSeatMatrix,               // Reservar un asiento
  releaseSeatMatrix,               // Liberar un asiento
  findTwoAdjacentSeatsMatrix,      // Buscar contiguos
  getSeatStatistics                // Obtener estadísticas
} from '/src/main.ts';
```

## 🚀 Cómo Ejecutar

### Con Vite (Recomendado)
```bash
npm install
npm run dev
# Abre http://localhost:5173
```

### Directamente en el Navegador
```bash
# Simplemente abre index.html en tu navegador
# Las funciones TypeScript se compilarán automáticamente con Vite
```

## 📊 Datos de Ejemplo

### Sala Vacía (Estado Inicial)
```
✅ Disponibles: 80 asientos
❌ Ocupados: 0 asientos
📊 Ocupación: 0.0%
```

### Sala Parcialmente Ocupada
```
✅ Disponibles: 56 asientos
❌ Ocupados: 24 asientos
📊 Ocupación: 30.0%
```

### Sala Casi Llena
```
✅ Disponibles: 8 asientos
❌ Ocupados: 72 asientos
📊 Ocupación: 90.0%
```

### Sala Completamente Llena
```
✅ Disponibles: 0 asientos
❌ Ocupados: 80 asientos
📊 Ocupación: 100.0%
```

## 🎯 Casos de Uso

1. **Compra de Entradas**: Usuario selecciona sus asientos preferidos
2. **Búsqueda Automática**: Usuario busca contiguos si no tiene preferencia
3. **Consulta de Disponibilidad**: Ver estado actual de la sala
4. **Administración**: Reiniciar la sala para nuevas funciones

## 🔐 Características de Seguridad

- ✅ Validación de posiciones (1-8 para filas, 1-10 para columnas)
- ✅ Prevención de reserva de asientos ya ocupados
- ✅ Prevención de liberación de asientos disponibles
- ✅ Mensajes descriptivos de error

## 🐛 Debugging

Si encuentras problemas:

1. Abre la consola del navegador (F12)
2. Revisa los mensajes de error
3. Verifica que los asientos se muestren correctamente
4. Prueba reiniciar la sala con el botón "🔄 Reiniciar Sala"

## 📝 Notas Técnicas

- La matriz de asientos usa representación 0-basada internamente
- La UI muestra índices 1-basados (más amigable)
- Las notificaciones desaparecen automáticamente después de 3 segundos
- El estado se guarda en memoria (se pierda al recargar)
- No hay persistencia en base de datos (es un demo)

## 🎬 Demo Interactivo

Para ver todas las características en acción:

1. Abre la interfaz web
2. Haz clic en varios asientos
3. Prueba los botones de acciones
4. Observa las notificaciones en tiempo real
5. Revisa cómo se actualizan las estadísticas

¡Disfruta reservando asientos! 🎭

---

**Versión**: 1.0.0  
**Última actualización**: 2024  
**Compatibilidad**: Navegadores modernos (Chrome, Firefox, Safari, Edge)
