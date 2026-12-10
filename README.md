# ⚡ Panel de Snippets y Notas Operativas — Turno Nocturno

Herramienta web ligera (100% HTML, CSS y JavaScript sin dependencias) diseñada para agilizar la atención al cliente en **Whaticket**, la documentación técnica/administrativa en **Odoo** y los reportes en grupos de **WhatsApp (Soporte/ATC)**.

## ✨ Funcionalidades principales

- **⚡ Pegado Mágico desde Odoo:** Pega la cabecera copiada desde la ficha del cliente (`Ctrl + V`) para extraer automáticamente **Contrato**, **Cédula** y **Nombre**.
- **🔍 Buscador rápido con `/`:** Presiona `/` desde cualquier parte, filtra por comando (ej. `/pospago-doble`, `/tv-5g`, `/no-reset`) y pulsa `Enter` para copiar el primer resultado al portapapeles.
- **🕒 Saludo dinámico según la hora:** Ajusta automáticamente entre _buenas noches_, _buenos días_ y _buenas tardes_ (con opción de cambio manual).
- **📋 Generador de notas para Odoo (4 formatos):**
  - **Ticket Soporte ONT:** Uptime, Rx, negociación LAN, DHCP, ping, DNS, resolución y checkboxes automáticos `[X]`.
  - **Falla Masiva:** Estado (`LOS`, `Sin gestión`, `Atenuación`), última Rx, tipo de falla y responsable NOC.
  - **Reasignación de Pago:** Contrato origen, contrato destino y detalle estándar.
  - **Pago Manual Acreditado:** Estado de solvencia, tipo de registro y referencia opcional.
- **💬 Respuesta paralela para Grupo WhatsApp (Soporte/ATC):** Genera automáticamente la línea de reporte operativo, degradado o falla masiva usando los datos ya cargados.
- **🗂️ Log del turno y respaldos:** Guarda los casos atendidos en `localStorage`, permite copiar el resumen completo, exportar el turno a **CSV** y respaldar/importar tus snippets en **JSON**.

## 📁 Estructura del proyecto

```text
├── index.html       # Estructura de la interfaz y formularios
├── css/
│   └── styles.css   # Estilos, diseño adaptable y tema oscuro/claro
└── js/
    └── app.js       # Lógica de snippets, Pegado Mágico, Odoo y log
```
