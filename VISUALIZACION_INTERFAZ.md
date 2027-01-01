# 📸 Visualización de la Interfaz Web

## 🎬 Pantalla Principal

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                    🎬 CineMax - Reserva de Asientos                         │
│                    Sistema inteligente de gestión de salas                   │
└─────────────────────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────┐  ┌──────────────────────┐
│                   Mapa de Asientos               │  │  📊 Estadísticas     │
├──────────────────────────────────────────────────┤  ├──────────────────────┤
│                                                  │  │ Total:         80    │
│            🎞️ PANTALLA 🎞️                       │  │ ✅ Disponibles: 72   │
│                                                  │  │ ❌ Ocupados:     8   │
│  F1  L  L  L  L  L  L  L  L  L  L               │  │ 📈 Ocupación:  10%   │
│  F2  L  L  X  L  L  L  L  L  L  L               │  │ ████░░░░░░░░░░░ 10% │
│  F3  L  L  L  L  L  L  L  X  L  L               │  └──────────────────────┘
│  F4  L  L  L  L  L  L  L  L  L  L               │  ┌──────────────────────┐
│  F5  L  L  L  L  L  L  L  L  L  L               │  │  ⚙️ Acciones         │
│  F6  L  L  L  L  L  L  L  L  L  L               │  ├──────────────────────┤
│  F7  L  L  L  L  L  L  L  L  L  L               │  │ 🔍 Buscar Contiguos  │
│  F8  L  L  L  L  L  L  L  L  L  L               │  │ ✖️ Limpiar Selec.    │
│                                                  │  │ 🔄 Reiniciar Sala    │
│  Leyenda:                                        │  └──────────────────────┘
│  🟢 L = Disponible                               │  ┌──────────────────────┐
│  🔴 X = Ocupado                                  │  │  🎫 Tu Reserva       │
│  🟡 ✓ = Seleccionado                             │  ├──────────────────────┤
│                                                  │  │ No hay asientos      │
│                                                  │  │ seleccionados        │
│                                                  │  │                      │
│                                                  │  │ [✓ Confirmar Reserva]│
│                                                  │  │   (deshabilitado)    │
└──────────────────────────────────────────────────┘  └──────────────────────┘
```

---

## 🎫 Ejemplo 1: Seleccionar Asientos

### Antes (Sala Vacía)
```
Estadísticas:
✅ Disponibles: 80
❌ Ocupados: 0
📈 Ocupación: 0.0%

Tu Reserva:
No hay asientos seleccionados
```

### Usuario Hace Clic en Fila 3, Asientos 2 y 3
```
Mensaje en pantalla:
✅ Asiento Fila 3, Asiento 2 seleccionado
✅ Asiento Fila 3, Asiento 3 seleccionado

Mapa visual:
  F3  L  ✓  ✓  L  L  L  L  L  L  L

Tu Reserva:
🎫 2 asiento(s) seleccionado(s)
F3-A2 + F3-A3
```

---

## ✅ Ejemplo 2: Confirmar Reserva

### Usuario Hace Clic en "Confirmar Reserva"
```
Mensajes sucesivos:
✅ Reserva confirmada - Fila 3, Asiento 2
✅ Reserva confirmada - Fila 3, Asiento 3
✅ Reserva confirmada: F3-A2, F3-A3

Estadísticas actualizadas:
✅ Disponibles: 78
❌ Ocupados: 2
📈 Ocupación: 2.5%
████░░░░░░░░░░░░░░░ 2.5%

Mapa visual:
  F3  L  X  X  L  L  L  L  L  L  L

Tu Reserva:
No hay asientos seleccionados
```

---

## 🔍 Ejemplo 3: Búsqueda Automática de Contiguos

### Estado de la Sala
```
  F1  L  L  L  L  L  X  L  L  L  L
  F2  L  L  X  L  L  L  L  L  L  L
  F3  X  L  L  L  L  L  L  X  L  L
  F4  L  L  L  L  L  L  L  L  L  L
  F5  L  L  L  L  L  L  L  L  L  L
  F6  L  L  L  L  L  L  L  L  L  L
  F7  L  L  L  L  L  L  L  L  L  L
  F8  L  L  L  L  L  L  L  L  L  L

Estadísticas:
✅ Disponibles: 74
❌ Ocupados: 6
📈 Ocupación: 7.5%
```

### Usuario Hace Clic en "🔍 Buscar Contiguos"
```
Mensaje:
✅ Asientos contiguos encontrados - Fila 1, Asientos 1 y 2

Selección automática:
  F1  ✓  ✓  L  L  L  X  L  L  L  L

Tu Reserva:
🎫 2 asiento(s) seleccionado(s)
F1-A1 + F1-A2
```

### Usuario Confirma
```
✅ Reserva confirmada - Fila 1, Asiento 1
✅ Reserva confirmada - Fila 1, Asiento 2
✅ Reserva confirmada: F1-A1, F1-A2

Estadísticas:
✅ Disponibles: 72
❌ Ocupados: 8
📈 Ocupación: 10.0%
██████░░░░░░░░░░░░░ 10.0%
```

---

## ❌ Ejemplo 4: Sala Sin Asientos Contiguos

### Estado de la Sala (Ocupación 87.5%)
```
  F1  X  L  X  L  X  L  X  L  X  L
  F2  L  X  L  X  L  X  L  X  L  X
  F3  X  L  X  L  X  L  X  L  X  L
  F4  L  X  L  X  L  X  L  X  L  X
  F5  X  L  X  L  X  L  X  L  X  L
  F6  L  X  L  X  L  X  L  X  L  X
  F7  X  L  X  L  X  L  X  L  X  L
  F8  L  X  L  X  L  X  L  X  L  X

Estadísticas:
✅ Disponibles: 10
❌ Ocupados: 70
📈 Ocupación: 87.5%
████████████████████░░░ 87.5%
```

### Usuario Hace Clic en "🔍 Buscar Contiguos"
```
Mensaje de error:
❌ No hay asientos contiguos disponibles

Tu Reserva:
No hay asientos seleccionados
```

---

## 🔴 Ejemplo 5: Sala Completamente Llena

### Estado de la Sala
```
  F1  X  X  X  X  X  X  X  X  X  X
  F2  X  X  X  X  X  X  X  X  X  X
  F3  X  X  X  X  X  X  X  X  X  X
  F4  X  X  X  X  X  X  X  X  X  X
  F5  X  X  X  X  X  X  X  X  X  X
  F6  X  X  X  X  X  X  X  X  X  X
  F7  X  X  X  X  X  X  X  X  X  X
  F8  X  X  X  X  X  X  X  X  X  X

Estadísticas:
✅ Disponibles: 0
❌ Ocupados: 80
📈 Ocupación: 100.0%
████████████████████░ 100.0%
```

### Usuario Intenta Hacer Clic en Cualquier Asiento
```
Todos los botones están deshabilitados (rojo, no clickeables)
```

### Usuario Hace Clic en "🔍 Buscar Contiguos"
```
Mensaje:
❌ Sala llena - No hay asientos disponibles

Tu Reserva:
No hay asientos seleccionados
```

---

## 🔄 Ejemplo 6: Reiniciar Sala

### Usuario Hace Clic en "🔄 Reiniciar Sala"
```
Diálogo de confirmación:
⚠️ ¿Seguro? Esto liberará todos los asientos reservados en la sala.

[Cancelar] [Aceptar]
```

### Usuario Hace Clic en "Aceptar"
```
Mensaje:
🔄 Sala reiniciada completamente

Todos los asientos vuelven a verde (disponibles)

Estadísticas se reinician:
✅ Disponibles: 80
❌ Ocupados: 0
📈 Ocupación: 0.0%

Tu Reserva:
No hay asientos seleccionados
```

---

## 💬 Sistema de Notificaciones

### Notificación de Éxito (🟢 Verde)
```
┌─────────────────────────────────┐
│ ✅ Reserva confirmada           │
│    Fila 5, Asiento 7            │
└─────────────────────────────────┘
(Se desvanece después de 4 segundos)
```

### Notificación de Error (🔴 Rojo)
```
┌─────────────────────────────────┐
│ ❌ Asiento ya ocupado            │
└─────────────────────────────────┘
(Se desvanece después de 4 segundos)
```

### Notificación de Información (🔵 Azul)
```
┌─────────────────────────────────┐
│ ℹ️ Selección limpiada            │
└─────────────────────────────────┘
(Se desvanece después de 4 segundos)
```

### Notificación de Advertencia (🟡 Amarillo)
```
┌─────────────────────────────────┐
│ ⚠️ Selecciona asientos primero   │
└─────────────────────────────────┘
(Se desvanece después de 4 segundos)
```

---

## 📱 Vista Responsiva (Móvil)

En dispositivos móviles, el layout se adapta:

```
┌─────────────────────────────────┐
│   🎬 CineMax - Reserva          │
│   Sistema de gestión de salas   │
└─────────────────────────────────┘

┌─────────────────────────────────┐
│      Mapa de Asientos           │
│                                 │
│   🎞️ PANTALLA 🎞️               │
│                                 │
│ F1  L L L L L L L L L L          │
│ F2  L L X L L L L L L L          │
│ ... (más filas)                 │
│                                 │
│ Leyenda:                        │
│ 🟢L 🔴X 🟡✓                      │
└─────────────────────────────────┘

┌─────────────────────────────────┐
│   📊 Estadísticas               │
│ Total: 80                       │
│ ✅ Disponibles: 79              │
│ ❌ Ocupados: 1                  │
│ 📈 Ocupación: 1.2%              │
│ █░░░░░░░░░░░░░░░ 1.2%           │
└─────────────────────────────────┘

┌─────────────────────────────────┐
│   ⚙️ Acciones                   │
│ [🔍 Buscar Contiguos]           │
│ [✖️ Limpiar Selección]          │
│ [🔄 Reiniciar Sala]             │
└─────────────────────────────────┘

┌─────────────────────────────────┐
│   🎫 Tu Reserva                 │
│ No hay asientos seleccionados   │
│ [✓ Confirmar] (deshabilitado)   │
└─────────────────────────────────┘
```

---

## ⌨️ Atajos de Teclado (Futuro)

Aunque no implementados aún, la interfaz está diseñada para agregar:

| Atajo | Función |
|-------|---------|
| `Enter` | Confirmar reserva |
| `Escape` | Limpiar selección |
| `C` | Buscar contiguos |
| `R` | Reiniciar sala |

---

## 🎨 Esquema de Colores

### Asientos
- **Verde (#10b981)**: Disponible - Representa libertad de elección
- **Rojo (#ef4444)**: Ocupado - Representa restricción
- **Amarillo (#fbbf24)**: Seleccionado - Representa atención/selección

### Botones
- **Azul**: Búsqueda y funciones de lectura
- **Naranja**: Limpiar y deshacer
- **Gris**: Acciones neutras (reiniciar)
- **Verde**: Confirmar y ejecutar

### Notificaciones
- **Verde**: Éxito ✅
- **Rojo**: Error ❌
- **Azul**: Información ℹ️
- **Amarillo**: Advertencia ⚠️

---

## 📊 Cálculo de Porcentaje

El porcentaje de ocupación se calcula como:

```
Ocupación (%) = (Asientos Ocupados / Total de Asientos) × 100
              = (Ocupados / 80) × 100

Ejemplo:
- 0 ocupados → 0.0%
- 4 ocupados → 5.0%
- 8 ocupados → 10.0%
- 40 ocupados → 50.0%
- 80 ocupados → 100.0%
```

La barra de progreso se llena proporcionalmente al porcentaje.

---

**Última actualización**: 2024-01-01  
**Interfaz Versión**: 1.0.0  
**Responsividad**: Fully Responsive (Desktop, Tablet, Mobile)
