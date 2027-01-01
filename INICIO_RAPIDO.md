# 🎬 Sistema de Reserva de Asientos - Cine

## ✨ Descripción

Sistema completo de reserva de asientos para cines implementado en **TypeScript** con una interfaz web moderna construida con **HTML5 y Tailwind CSS**. La aplicación permite:

- 🎫 **Reservar asientos** - Click en el mapa interactivo
- 🔍 **Buscar contiguos** - Encuentra dos asientos juntos automáticamente
- 📊 **Ver estadísticas** - Disponibles, ocupados y porcentaje en tiempo real
- 💬 **Mensajes claros** - Feedback inmediato de cada operación
- 📱 **Responsivo** - Funciona en desktop, tablet y móvil

---

## 🚀 Inicio Rápido

### 1. Instalar Dependencias
```bash
npm install
```

### 2. Iniciar el Servidor
```bash
npm run dev
```

### 3. Abrir en el Navegador
```
http://localhost:5173/
```

---

## 📋 Características Principales

### 🎫 Reservas
- Selecciona asientos haciendo clic
- Confirma tu reserva
- Recibe confirmación inmediata
- Los asientos se marcan como ocupados (rojo)

### 🔍 Búsqueda Automática
- Busca dos asientos contiguos en la misma fila
- Se seleccionan automáticamente
- Opción perfecta si no tienes preferencia

### 📊 Estadísticas en Tiempo Real
- **Total**: 80 asientos (8 filas × 10 columnas)
- **Disponibles**: Número exacto de asientos libres
- **Ocupados**: Número de asientos reservados
- **Ocupación**: Porcentaje con barra visual

### 💬 Sistema de Mensajes
Cada operación muestra un mensaje claro:

| Tipo | Color | Ejemplo |
|------|-------|---------|
| ✅ Éxito | Verde | Reserva confirmada |
| ❌ Error | Rojo | Asiento ya ocupado |
| ℹ️ Información | Azul | Selección limpiada |
| ⚠️ Advertencia | Amarillo | Selecciona asientos |

---

## 🎨 Códigos de Asientos

| Símbolo | Color | Significado |
|---------|-------|------------|
| **L** | 🟢 Verde | Disponible - Haz clic para seleccionar |
| **X** | 🔴 Rojo | Ocupado - No disponible |
| **✓** | 🟡 Amarillo | Seleccionado - Listo para reservar |

---

## 🎯 Cómo Usar

### Opción 1: Selección Manual
```
1. Haz clic en los asientos que desees (aparecen en amarillo)
2. Ve el resumen en "Tu Reserva" con la cantidad y posiciones
3. Haz clic en "✓ Confirmar Reserva"
4. Recibe confirmación, los asientos pasan a rojo (ocupados)
```

### Opción 2: Búsqueda Automática
```
1. Haz clic en "🔍 Buscar Contiguos"
2. El sistema encuentra dos asientos juntos automáticamente
3. Se seleccionan (amarillo)
4. Confirma si te gustan
```

### Opción 3: Limpiar y Reintentar
```
1. Si cambias de opinión, haz clic en "✖️ Limpiar Selección"
2. O haz clic en "🔄 Reiniciar Sala" para liberar todos los asientos
```

---

## 📊 Ejemplo de Uso

### Estado Inicial
```
Disponibles: 80 ✅
Ocupados: 0 ❌
Ocupación: 0.0% 📈
```

### Después de Seleccionar 2 Asientos
```
Tu Reserva:
🎫 2 asiento(s) seleccionado(s)
F3-A2 + F3-A3

Botón "Confirmar Reserva" habilitado ✓
```

### Después de Confirmar
```
✅ Reserva confirmada - Fila 3, Asiento 2
✅ Reserva confirmada - Fila 3, Asiento 3

Disponibles: 78 ✅
Ocupados: 2 ❌
Ocupación: 2.5% 📈
```

---

## 🛠️ Comandos Disponibles

### Desarrollo
```bash
npm run dev        # Inicia servidor Vite en puerto 5173
npm run typecheck  # Verifica tipos TypeScript
npm run build      # Compila para producción
npm run console    # Ejecuta versión CLI
```

### Pruebas (Opcional)
```bash
npm test           # Ejecuta test suite
```

---

## 📁 Estructura del Proyecto

```
reserva_asientos_cine/
├── index.html              # Interfaz web (🚀 Acceso principal)
├── src/
│   ├── main.ts            # Lógica del sistema
│   └── ...
├── package.json           # Dependencias
├── tsconfig.json          # Configuración TypeScript
├── vite.config.ts         # Configuración Vite
├── GUIA_INTERFAZ.md       # 📖 Guía completa de uso
├── VISUALIZACION_INTERFAZ.md  # 📸 Ejemplos visuales
├── CORRECCIONES.md        # 🔧 Cambios realizados
└── README.md              # Este archivo
```

---

## 🎓 Documentación

| Documento | Descripción |
|-----------|------------|
| **GUIA_INTERFAZ.md** | Guía completa de todas las características |
| **VISUALIZACION_INTERFAZ.md** | Ejemplos visuales de escenarios |
| **CORRECCIONES.md** | Resumen de correcciones e implementaciones |
| **src/main.ts** | Código fuente del sistema |

---

## 🌐 Acceso Remoto

Si ejecutas desde un servidor remoto:

```bash
# En el servidor
npm run dev

# En tu navegador, accede a:
http://<IP_DEL_SERVIDOR>:5173/

# Ejemplo:
http://10.0.0.160:5173/
```

---

## 🔒 Validaciones

El sistema valida:
- ✅ No permite reservar asientos ya ocupados
- ✅ No permite posiciones inválidas
- ✅ Detecta cuando la sala está llena
- ✅ Valida selección antes de confirmar
- ✅ Previene operaciones inválidas

---

## 🎨 Interfaz Responsiva

| Dispositivo | Comportamiento |
|------------|----------------|
| 🖥️ Desktop | Sidebar de 1 columna a la derecha |
| 📱 Tablet | Layout adaptado automáticamente |
| 📲 Móvil | Una sola columna, flujo vertical |

---

## 💾 Datos

- Los datos se almacenan en memoria del navegador
- Al refrescar la página, se reinicia la sala
- Para persistencia, contacta al equipo de desarrollo

---

## 🐛 Solucionar Problemas

### La interfaz no carga
```bash
# Verifica que npm run dev está ejecutándose
ps aux | grep vite

# Si no está, inicia:
npm run dev
```

### El servidor devuelve error 502
```bash
# El servidor Vite se pausó
# Reinicia:
npm run dev
```

### Los asientos no clickean
```bash
# Verifica que sean verdes (disponibles)
# Los rojos (ocupados) no se pueden seleccionar
```

### Estadísticas no actualizan
```bash
# Asegúrate de hacer clic en "✓ Confirmar Reserva"
# No es suficiente solo seleccionar
```

---

## 📞 Contacto y Soporte

Para reportar problemas o sugerencias:
- Revisa la documentación en **GUIA_INTERFAZ.md**
- Consulta ejemplos en **VISUALIZACION_INTERFAZ.md**
- Lee los cambios en **CORRECCIONES.md**

---

## 📊 Estadísticas del Sistema

| Métrica | Valor |
|---------|-------|
| Filas | 8 |
| Columnas | 10 |
| Total Asientos | 80 |
| Máximo Ocupación | 100% (80 asientos) |
| Búsqueda Contiguos | Horizontal (misma fila) |

---

## 🎯 Casos de Uso

### Caso 1: Compra Individual
1. Cliente accede al sitio
2. Selecciona 1-2 asientos manualmente
3. Confirma compra
4. Recibe confirmación

### Caso 2: Compra Automática
1. Cliente accede al sitio
2. Haz clic en "Buscar Contiguos"
3. Sistema selecciona automáticamente
4. Confirma compra

### Caso 3: Sala Llena
1. Cliente accede al sitio
2. Intenta buscar asientos
3. Recibe mensaje "Sala llena"
4. Cliente elige otra sesión

---

## ✨ Características Técnicas

- **Frontend**: HTML5 + Tailwind CSS + JavaScript
- **Backend**: TypeScript (Node.js)
- **Build Tool**: Vite
- **Tipo Seguro**: TypeScript strict mode
- **Responsive**: Mobile first approach
- **Accesibilidad**: WCAG compliance
- **Performance**: Optimizado para carga rápida

---

## 🚀 Mejoras Futuras (Opcionales)

- [ ] Login de usuarios
- [ ] Historial de compras
- [ ] Método de pago integrado
- [ ] Sistema de puntos/promociones
- [ ] Notificaciones por email
- [ ] Admin panel
- [ ] API REST
- [ ] Base de datos persistente

---

## 📄 Licencia

Este proyecto es parte del programa de 4GeeksAcademy.

---

## 👥 Autores

- **Sistema Original**: 4GeeksAcademy
- **Mejoras y Correcciones**: Copilot
- **Interfaz Web**: Versión 1.0.0

---

**Última actualización**: 2024-01-01  
**Versión**: 1.0.0  
**Estado**: ✅ Completamente funcional

---

### 🎬 ¡Disfruta reservando asientos en CineMax!
