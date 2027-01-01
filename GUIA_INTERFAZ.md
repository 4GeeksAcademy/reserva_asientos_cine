# 🎬 Guía de la Interfaz Web - Sistema de Reserva de Asientos

## Acceso a la Interfaz

**URL Local:**
```
http://localhost:5173/
```

**URL en Red:**
```
http://10.0.0.160:5173/
```

---

## Características Principales

### 1. 📊 Estadísticas en Tiempo Real

La interfaz muestra constantemente:

- **Total de Asientos**: 80 (8 filas × 10 columnas)
- **✅ Disponibles**: Número de asientos libres
- **❌ Ocupados**: Número de asientos reservados
- **📈 Ocupación**: Porcentaje visual con barra de progreso

El porcentaje se actualiza automáticamente en cada acción.

**Ejemplo:**
```
Total: 80
Disponibles: 72
Ocupados: 8
Ocupación: 10.0%
```

---

### 2. 🎫 Mapa de Asientos Interactivo

#### Código de Colores:
- **🟢 Verde (L)**: Asiento disponible - Haz clic para seleccionar
- **🔴 Rojo (X)**: Asiento ocupado - No disponible
- **🟡 Amarillo (✓)**: Asiento seleccionado - Listo para reservar

#### Cómo Usar:
1. **Seleccionar Asientos**: Haz clic en cualquier asiento verde
2. **Deseleccionar**: Haz clic nuevamente para desmarcar
3. **Ver Posición**: Pasa el cursor sobre un asiento para ver "Fila X, Asiento Y"

#### Layout:
```
           PANTALLA
      [≡≡≡≡≡≡≡≡≡≡]

F1  L L L L L L L L L L
F2  L L X L L L L L L L
F3  L L L L L L L X L L
...
```

---

### 3. 💬 Sistema de Mensajes

La interfaz proporciona mensajes claros para cada operación:

#### Mensajes de Éxito (🟢 Verde)
```
✅ Asiento Fila 5, Asiento 7 seleccionado
✅ Reserva confirmada - Fila 5, Asiento 7
✅ Asientos contiguos encontrados - Fila 3, Asientos 4 y 5
✅ Sala reiniciada completamente
```

#### Mensajes de Error (🔴 Rojo)
```
❌ Asiento ya ocupado
❌ Sala llena - No hay asientos disponibles
❌ No hay asientos contiguos disponibles
❌ Posición inválida
```

#### Mensajes de Información (🔵 Azul)
```
ℹ️ No hay asientos seleccionados
ℹ️ Selección limpiada
ℹ️ Asiento Fila X deseleccionado
```

#### Mensajes de Advertencia (🟡 Amarillo)
```
⚠️ Selecciona asientos primero
```

---

### 4. ⚙️ Acciones Disponibles

#### 🔍 Buscar Contiguos
**Función**: Encuentra automáticamente dos asientos juntos (horizontalmente en la misma fila)

**Comportamiento**:
- Si encuentra contiguos: Los selecciona automáticamente
- Si la sala está llena: Muestra "Sala llena"
- Si no hay contiguos: Muestra "No hay asientos contiguos"

**Ejemplo de Resultado**:
```
✅ Asientos contiguos encontrados - Fila 3, Asientos 4 y 5
```

#### ✖️ Limpiar Selección
**Función**: Elimina todos los asientos seleccionados

**Mensajes**:
- Si hay selección: "✖️ Selección limpiada"
- Si no hay selección: "No hay asientos seleccionados"

#### 🔄 Reiniciar Sala
**Función**: Libera todos los asientos y reinicia la sala

**Comportamiento**:
- Pide confirmación antes de reiniciar
- Libera todos los asientos ocupados
- Limpia la selección actual
- Reinicia las estadísticas a 0 ocupados

---

### 5. 🎫 Panel de Reserva

#### Tu Reserva - Estado Actual
Muestra los asientos que has seleccionado:
```
🎫 2 asiento(s) seleccionado(s)
F1-A3 + F1-A4
```

#### Confirmar Reserva
**Comportamiento**:
- Se habilita automáticamente al seleccionar asientos
- Se deshabilita cuando no hay selección
- Al hacer clic:
  1. Reserva cada asiento seleccionado
  2. Muestra mensaje de éxito para cada uno
  3. Limpia la selección
  4. Actualiza las estadísticas

**Mensajes de Confirmación**:
```
✅ Reserva confirmada: F1-A3, F1-A4
```

---

## Flujo de Uso Típico

### Escenario 1: Reserva Simple
```
1. Usuario llega a la interfaz
   → Ve 80 asientos disponibles (0% ocupación)

2. Hace clic en asientos deseados (ej: F5-A3 y F5-A4)
   → Recibe mensaje: "✅ Asiento Fila 5, Asiento 3 seleccionado"
   → Panel muestra: "2 asiento(s) seleccionado(s)"

3. Hace clic en "Confirmar Reserva"
   → Recibe: "✅ Reserva confirmada: F5-A3, F5-A4"
   → Estadísticas actualizan: 78 disponibles, 2 ocupados (2.5%)

4. Los asientos ahora aparecen en rojo (ocupados)
```

### Escenario 2: Búsqueda Automática
```
1. Usuario hace clic en "Buscar Contiguos"
   → Recibe: "✅ Asientos contiguos encontrados - Fila 2, Asientos 5 y 6"
   → Esos dos asientos se seleccionan automáticamente (amarillos)

2. Usuario confirma
   → Asientos pasan a rojo (ocupados)
```

### Escenario 3: Sala Casi Llena
```
1. Hay solo 5 asientos disponibles, pero aislados
2. Usuario busca contiguos
   → Recibe: "❌ No hay asientos contiguos disponibles"

3. Usuario intenta buscar nuevamente
   → Si sala se llena completamente:
   → Recibe: "❌ Sala llena - No hay asientos disponibles"
```

---

## Características Técnicas

### Actualización en Tiempo Real
- Las estadísticas se actualizan instantáneamente
- No requiere refrescar la página
- El porcentaje de ocupación se recalcula con cada acción

### Validación
- No permite reservar asientos ya ocupados
- Valida posiciones válidas (1-8 para filas, 1-10 para columnas)
- Detecta automáticamente sala llena

### Persistencia
- El estado de la sala se mantiene en la sesión del navegador
- Al refrescar la página, la sala se reinicia (comportamiento esperado para demo)

---

## Atajos y Tips

### Tips para Mejor Experiencia:
1. **Selección Múltiple**: Puedes hacer clic en varios asientos antes de confirmar
2. **Visualización**: Pasa el cursor sobre los asientos para ver su posición exacta
3. **Búsqueda Rápida**: Usa "Buscar Contiguos" si prefieres automatizar la selección
4. **Reinicio Rápido**: Usa "Reiniciar Sala" para volver a 80 disponibles

### Colores Personalizados:
- Todos los colores tienen contraste alto para mejor accesibilidad
- Los degradados en los botones indican interactividad
- El efecto hover hace evidente qué elemento será clickeado

---

## Resolución de Problemas

| Problema | Solución |
|----------|----------|
| No puedo ver la interfaz | Verifica que `npm run dev` está ejecutándose |
| Los asientos no responden | Recarga la página (F5) |
| Ocupación no actualiza | Confirma que hacer clic en "Confirmar Reserva" |
| Sala se reinicia | Esto es normal, recarga de página lo hace |

---

## Información de Desarrollo

- **Framework**: HTML5 + Tailwind CSS
- **Lógica**: JavaScript vanilla + funciones TypeScript compiladas
- **Servidor**: Vite
- **Tipo de Sala**: 8 filas × 10 columnas = 80 asientos
- **Asientos Contiguos**: Solo horizontales, en la misma fila

---

**Última actualización**: 2024-01-01  
**Versión**: 1.0.0
