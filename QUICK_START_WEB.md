# 🎬 Guía de Inicio Rápido - Interfaz Web

## Inicio en 3 Pasos

### Paso 1: Instalar Dependencias
```bash
npm install
```

### Paso 2: Ejecutar Servidor de Desarrollo
```bash
npm run dev
```

Verás algo como:
```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

### Paso 3: Abre tu Navegador
Abre: **http://localhost:5173/**

---

## 🎮 Cómo Usar la Interfaz

### Reservar Asientos
1. Haz clic en los asientos verdes 🟢
2. Los asientos se destacarán en naranja 🟠
3. Haz clic en "✓ Confirmar Reserva"
4. Verás una notificación de confirmación

### Ejemplo de Reserva

```
Paso 1: Interfaz carga
  • 80 asientos disponibles (verde)
  • 0 asientos ocupados

Paso 2: Selecciona asientos
  • Haces clic en Fila 1, Asiento 3 ✓
  • Haces clic en Fila 1, Asiento 4 ✓
  • Ves "2 asientos seleccionados"

Paso 3: Confirma
  • Haces clic en "✓ Confirmar Reserva"
  • Notificación: ✅ Fila 1, Asiento 3 reservado
  • Notificación: ✅ Fila 1, Asiento 4 reservado

Paso 4: Resultado
  • 78 asientos disponibles
  • 2 asientos ocupados
  • 2.5% de ocupación
```

---

## 🔍 Buscar Asientos Contiguos

### Opción Automática (Recomendado)
1. Haz clic en "🔍 Buscar Contiguos"
2. Los dos primeros asientos libres se seleccionan automáticamente
3. Haz clic en "✓ Confirmar Reserva"

### Ejemplo
```
Sala parcialmente ocupada:
  Fila 1: [X][X][O][X][X]  ← O = Ocupado
  Fila 2: [O][O][O][O][O]
  Fila 3: [O][O][X][X][O]

Resultado: Encontrados en Fila 3, Asientos 4 y 5
```

---

## 🎨 Guía Visual

### Estados de Asientos

#### Disponible (Verde) 🟢
```
┌───────┐
│  ✓    │  Puedes hacer clic para seleccionar
│   1   │  Fila 1, Asiento 1
└───────┘
```

#### Ocupado (Rojo) 🔴
```
┌───────┐
│  ✗    │  No puedes reservar
│   1   │  Fila 1, Asiento 1
└───────┘
```

#### Seleccionado (Naranja) 🟠
```
┌───────┐
│  ✓    │  Seleccionado para reserva
│   1   │  Fila 1, Asiento 1
└───────┘
```

---

## 📊 Panel de Estadísticas

El panel derecho muestra información en tiempo real:

```
╔═════════════════════════════╗
║  Estadísticas              ║
╠═════════════════════════════╣
║ Total:           80        ║
║ Disponibles:     75        ║  ← Disminuye al reservar
║ Ocupados:        5         ║  ← Aumenta al reservar
║ Ocupación:       6.3%      ║  ← Barra visual
║ ████░░░░░░░░░░░░░░░░░░░░  ║
╚═════════════════════════════╝
```

---

## 🔘 Botones Disponibles

| Botón | Función |
|-------|---------|
| 🔍 Buscar Contiguos | Encuentra 2 asientos libres juntos |
| ✖️ Limpiar Selección | Deselecciona todos los asientos |
| 🔄 Reiniciar Sala | Libera todos los asientos (⚠️ Requiere confirmación) |
| ✓ Confirmar Reserva | Completa la reserva de asientos seleccionados |

---

## 🔔 Mensajes de Sistema

### ✅ Éxito
```
✅ Asiento Fila 3, Asiento 5 reservado
✅ Encontrados en Fila 2, Asientos 7 y 8
✅ Reserva confirmada exitosamente
✅ Sala reiniciada
✅ Selección limpiada
```

### ❌ Error
```
❌ Asiento Fila 1, Asiento 1 ya está ocupado
❌ La sala está completamente llena
❌ No hay asientos contiguos disponibles
```

---

## 🎯 Casos de Prueba

### Test 1: Reserva Simple
1. Haz clic en 1 asiento
2. Haz clic en "Confirmar"
3. Esperado: ✅ Reserva confirmada

### Test 2: Reserva Múltiple
1. Haz clic en 3 asientos
2. Haz clic en "Confirmar"
3. Esperado: 3 notificaciones de éxito

### Test 3: Buscar Contiguos
1. Haz clic en "Buscar Contiguos"
2. Se deben seleccionar 2 asientos automáticamente
3. Confirma la reserva
4. Esperado: Los 2 asientos reservados

### Test 4: Reiniciar Sala
1. Reserva algunos asientos
2. Haz clic en "Reiniciar Sala"
3. Confirma en el cuadro de diálogo
4. Esperado: Todos los asientos disponibles de nuevo

### Test 5: Asiento Ocupado
1. Intenta hacer clic en un asiento rojo
2. Esperado: El clic no hace nada (botón deshabilitado)

---

## 🛠️ Troubleshooting

### La interfaz no carga
```bash
# Reconstruye el proyecto
npm run build

# Reinicia el servidor
npm run dev
```

### Los asientos no se seleccionan
- Recarga la página (Ctrl+F5)
- Abre la consola (F12) y revisa errores
- Asegúrate de que los asientos sean verdes (disponibles)

### Las estadísticas no se actualizan
- Recarga la página
- Verifica que JavaScript esté habilitado

### Sala llena pero puedo seleccionar
- Reinicia la sala con el botón "🔄"

---

## 📱 Compatibilidad

| Navegador | Versión | Estado |
|-----------|---------|--------|
| Chrome | 90+ | ✅ Completamente soportado |
| Firefox | 88+ | ✅ Completamente soportado |
| Safari | 14+ | ✅ Completamente soportado |
| Edge | 90+ | ✅ Completamente soportado |
| Opera | 76+ | ✅ Completamente soportado |
| IE 11 | 11 | ❌ No soportado |

---

## 🚀 Comandos Útiles

```bash
# Desarrollo
npm run dev           # Inicia servidor en http://localhost:5173

# Compilación
npm run build         # Compila para producción
npm run typecheck     # Verifica tipos TypeScript

# Demostración CLI
npm run console       # Ejecuta demo en línea de comandos
```

---

## 📚 Más Información

Para más detalles técnicos, consulta:
- [WEB_INTERFACE.md](./WEB_INTERFACE.md) - Documentación completa
- [README.md](./README.md) - Información del proyecto
- [QUICK_START.md](./QUICK_START.md) - Guía de inicio rápido

---

## 🎓 Concepto de Funcionamiento

```
┌─────────────────────────────────────────────────┐
│          INTERFAZ WEB HTML + Tailwind           │
│  (Visualización y elementos interactivos)       │
└────────────────┬────────────────────────────────┘
                 │ Importa
                 ▼
┌─────────────────────────────────────────────────┐
│   TypeScript (src/main.ts) - Lógica de Negocio  │
│  • initializeSeatsMatrix()                      │
│  • reserveSeatMatrix()                          │
│  • releaseSeatMatrix()                          │
│  • findTwoAdjacentSeatsMatrix()                 │
│  • getSeatStatistics()                          │
└─────────────────────────────────────────────────┘
                 │
                 ▼
         ┌───────────────┐
         │  Matriz 8x10  │
         │  80 asientos  │
         │  [0,1,0,1...]│
         └───────────────┘
                 │
                 ▼
         ┌───────────────┐
         │   Estado UI   │
         │ Actualización │
         │  en tiempo    │
         │     real      │
         └───────────────┘
```

---

## ✨ Características Especiales

- 🎬 Interfaz cinematográfica elegante
- 🌙 Dark mode por defecto
- 📱 Completamente responsiva
- ⚡ Actualizaciones en tiempo real
- 🎨 Animaciones suaves
- 🔔 Notificaciones automáticas
- 📊 Estadísticas en vivo
- ♿ Accesibilidad mejorada

---

**¡Disfruta reservando tus asientos! 🎭🎬**
