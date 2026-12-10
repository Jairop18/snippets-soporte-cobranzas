const STORAGE_SNIPPETS_KEY = "wisp_nocturno_snippets_v1";
const STORAGE_LOGS_KEY = "wisp_nocturno_shift_logs_v1";
const STORAGE_THEME_KEY = "wisp_nocturno_theme_v1";

const MONTHS = [
  "enero",
  "febrero",
  "marzo",
  "abril",
  "mayo",
  "junio",
  "julio",
  "agosto",
  "septiembre",
  "octubre",
  "noviembre",
  "diciembre",
];

const DEFAULT_SNIPPETS = [
  // APERTURA Y COLA
  {
    id: "hola",
    slash: "/hola",
    category: "apertura",
    title: "Apertura general",
    starred: true,
    body: "¡Muy {saludo}, {cliente}! Le saluda {agente}, del equipo de WISP TECNOGER.\n¿En qué podemos asistirle? Por favor, indíquenos el número de cédula del titular o número de contrato junto con el detalle de su solicitud para atenderle de inmediato. ¡Quedamos a su orden!",
  },
  {
    id: "hola-soporte",
    slash: "/hola-soporte",
    category: "apertura",
    title: "Apertura soporte técnico (pide datos + luces)",
    starred: true,
    body: "¡Muy {saludo}, {cliente}! Le saluda {agente}, del equipo de soporte de WISP TECNOGER.\nPara revisar su línea de inmediato, por favor indíquenos su número de cédula o contrato, la falla que presenta y cómo se encuentran las luces de su equipo (ONU/router). ¡Quedamos atentos!",
  },
  {
    id: "hola-cobranza",
    slash: "/hola-cobranza",
    category: "apertura",
    title: "Apertura pagos, saldos y cobranza",
    starred: true,
    body: "¡Muy {saludo}, {cliente}! Le saluda {agente}, del equipo de WISP TECNOGER.\nPara verificar su cuenta o gestionar su pago, por favor indíquenos su número de cédula o contrato y el detalle de su consulta (o el comprobante si ya realizó un abono). ¡Quedamos a su disposición!",
  },
  {
    id: "retraso",
    slash: "/retraso",
    category: "apertura",
    title: "Barrido de cola atrasada (completa)",
    starred: false,
    body: "¡Muy {saludo}, {cliente}! Le saluda el equipo de WISP TECNOGER.\nPrimero que nada, le pedimos sinceras disculpas por la demora en responderle y por el horario; presentamos una incidencia que retrasó la atención de nuestra cola de mensajes.\nCuando lea este mensaje, por favor confírmenos si su caso ya se solventó o si aún requiere asistencia (dejándonos su cédula o contrato de ser necesario) para darle seguimiento de inmediato. ¡Muchas gracias por su paciencia!",
  },
  {
    id: "retraso-corto",
    slash: "/retraso-corto",
    category: "apertura",
    title: "Barrido de cola atrasada (corta y rápida)",
    starred: false,
    body: "¡Muy {saludo}, {cliente}! Pedimos disculpas por la tardanza en nuestra respuesta debido a incidencias en nuestra cola de atención.\nPor favor, indíquenos si su caso ya se resolvió o si todavía necesita apoyo para asistirle de una vez. ¡Gracias por su comprensión!",
  },

  // COBRANZAS Y PAGOS
  {
    id: "pospago-doble",
    slash: "/pospago-doble",
    category: "cobranza",
    title: "Aclaratoria pospago acumulado ($70 vs $35) — completa",
    starred: true,
    body: "¡Muy {saludo}, {cliente}! Le saluda {agente}, del equipo de WISP TECNOGER.\nLe aclaro de forma sencilla por qué el portal refleja un acumulado de ${monto_total}{contrato_en}, aunque en este momento solo le corresponde cancelar ${monto_mes}:\n\n• 1ra factura (${monto_mes} - mes disfrutado): Corresponde al servicio de {mes_vencido} (modalidad pospago). Este es el único monto que debe pagar ahora para quedar al día.\n• 2da factura (${monto_mes} - mes en curso): Corresponde a {mes_actual}, la cual se genera automáticamente los primeros días del mes y tiene plazo hasta finales de mes para cancelarla.\n\nNo debe cancelar los ${monto_total} juntos; abonando únicamente los ${monto_mes} (a tasa BCV) queda solvente hasta su próxima fecha de pago. ¡Quedamos muy atentos por aquí!",
  },
  {
    id: "pospago-corto",
    slash: "/pospago-corto",
    category: "cobranza",
    title: "Aclaratoria pospago acumulado — versión corta",
    starred: false,
    body: "¡Muy {saludo}, {cliente}! Le saluda {agente}, de WISP TECNOGER.\nQueremos aclararle que usted hoy solo debe pagar ${monto_mes} (a tasa BCV) por el mes disfrutado ({mes_vencido}) de su servicio pospago{contrato_paren}, no los ${monto_total} que muestra el acumulado. El otro monto corresponde a la factura de {mes_actual} ya emitida en sistema, para la cual tiene plazo hasta fin de mes. ¡Quedamos a su orden!",
  },
  {
    id: "datos-pago",
    slash: "/datos-pago",
    category: "cobranza",
    title: "Portal web de pagos (conciliación inmediata)",
    starred: true,
    body: 'Para su mayor comodidad, puede consultar su saldo y realizar su pago con conciliación inmediata en nuestro portal web:\nhttps://clientes.wisptecnoger.com/frontend/inicio/\n(Si es su primer ingreso, seleccione "Es mi primera vez" para crear su contraseña).',
  },
  {
    id: "cortado-comprobante",
    slash: "/cortado-comprobante",
    category: "cobranza",
    title: "Servicio Cortado (pedir comprobante y medio de pago)",
    starred: false,
    body: "¡Muy {saludo}, {cliente}! Le saluda {agente}, del equipo de WISP TECNOGER.\nVerificando en sistema{cedula_con}, ubicamos el contrato {contrato} actualmente en estatus Cortado.\nPara validar de inmediato qué ocurrió con la aplicación de su abono, por favor compártanos aquí el comprobante de pago e indíquenos desde qué medio lo realizó (portal web, Pago Móvil o transferencia).\n\nTambién puede consultar su estatus directamente en línea aquí:\nhttps://clientes.wisptecnoger.com\nApenas nos envíe el comprobante lo verificamos de una vez.",
  },
  {
    id: "pago-manual",
    slash: "/pago-manual",
    category: "cobranza",
    title: "Confirmación de reporte de pago manual recibido",
    starred: false,
    body: "¡Recibido, {cliente}! Gracias por enviarnos su comprobante.\nYa tomamos los datos de su pago correspondiente{contrato_al} para su registro y validación en sistema. En cuanto quede procesado o si requerimos algún dato adicional, se lo confirmamos por este mismo medio. ¡Gracias por su paciencia!",
  },
  {
    id: "pago-solvente",
    slash: "/pago-solvente",
    category: "cobranza",
    title: "Cuenta solvente / doble abono aplicado",
    starred: false,
    body: "¡Muy {saludo}, {cliente}! Le saluda {agente}, del equipo de WISP TECNOGER.\nVerificamos su cuenta{contrato_paren} en nuestro sistema y le confirmamos que su(s) pago(s) quedaron aplicados correctamente. Actualmente se encuentra totalmente solvente hasta su próximo ciclo mensual (modalidad {modalidad}).\n\nPor favor, indíquenos si ya cuenta con servicio con normalidad o si necesita algún otro apoyo. ¡Gracias por su confianza!",
  },
  {
    id: "pago-nobanco",
    slash: "/pago-nobanco",
    category: "cobranza",
    title: "Pago no visualizado en banco (explicación)",
    starred: false,
    body: "¡Muy {saludo}, {cliente}! Le saluda {agente}, del equipo de WISP TECNOGER.\nQue un pago no aparezca reflejado en nuestra cuenta receptora suele deberse a:\n• Demoras de compensación interbancaria o en la plataforma de pago.\n• Una operación retenida, rechazada o reversada automáticamente por el banco emisor.\n• Algún dato digitado con diferencia al momento de realizar la operación.\n\nLe recomendamos verificar directamente en su banco si el dinero fue devuelto o quedó retenido. Si tiene el comprobante a la mano, compártanoslo por aquí para solicitar una nueva revisión con administración. ¡Quedamos muy atentos!",
  },
  {
    id: "prepago-aclaratoria",
    slash: "/prepago-aclaratoria",
    category: "cobranza",
    title: "Aclaratoria de modalidad prepago",
    starred: false,
    body: "¡Muy {saludo}, {cliente}! Le saluda {agente}, del equipo de WISP TECNOGER.\nVerificando su contrato {contrato}, su servicio maneja modalidad prepago, por lo que el pago cubre por adelantado el período de servicio correspondiente a {mes_actual}.\nPara mantener o reactivar su conexión, el monto a cancelar es de ${monto_mes} (a tasa BCV) a través de nuestro portal web:\nhttps://clientes.wisptecnoger.com/frontend/inicio/\n¡Quedamos atentos!",
  },
  {
    id: "horario-admin",
    slash: "/horario-admin",
    category: "cobranza",
    title: "Escalamiento a Administración (8am - 5pm)",
    starred: false,
    body: "¡Muy {saludo}, {cliente}!\nPara realizar esa corrección o ajuste directo en su facturación, el caso debe ser procesado por nuestro departamento administrativo, el cual labora en horario de 8:00 a. m. a 5:00 p. m.\nYa dejamos la observación asentada{contrato_en} para seguimiento en horario hábil; en este turno nocturno quedamos a su orden si requiere cualquier asistencia técnica. ¡Muchas gracias por su comprensión!",
  },

  // SOPORTE TÉCNICO
  {
    id: "speedtest",
    slash: "/speedtest",
    category: "soporte",
    title: "Solicitar Speedtest y foto de etiqueta del router",
    starred: true,
    body: "Para validar el rendimiento de su línea, por favor envíenos:\n1. Una captura de un test de velocidad desde https://www.speedtest.net/ (preferiblemente por cable directo a la ONU o desde su teléfono conectado a la red Wi-Fi 5G cerca del router).\n2. Una foto de la etiqueta inferior de su router donde se aprecie la marca y el modelo.",
  },
  {
    id: "reinicio",
    slash: "/reinicio",
    category: "soporte",
    title: "Reinicio eléctrico básico (ONU y router)",
    starred: true,
    body: "¡Recibido, {cliente}! Gracias por enviarnos la información.\nComo primer paso para refrescar la conexión, por favor desconecte de la corriente eléctrica sus equipos (ONU y router) durante 1 a 2 minutos y vuelva a conectarlos.\nUna vez que estabilicen las luces, realice una nueva prueba cerca del equipo y confírmenos si nota mejoría. ¡Quedamos muy atentos!",
  },
  {
    id: "tv-5g",
    slash: "/tv-5g",
    category: "soporte",
    title: "TV pegado / Network Error (cambiar de 5G a 2.4G o LAN)",
    starred: false,
    body: '¡Muy {saludo}, {cliente}! Revisamos sus pruebas y confirmamos que su enlace de internet principal llega estable a su hogar.\nEl fallo que presenta en el televisor suele ocurrir porque la red 5G ofrece mayor velocidad de cerca, pero pierde estabilidad al atravesar paredes o distancia, generando microcortes.\n\nPara estabilizarlo, le recomendamos:\n1. Conectar el televisor a la red Wi-Fi normal 2.4G (la que no termina en "_5G"), que tiene mayor alcance.\n2. Si el televisor está cerca del router, conectarlo con un cable de red (puerto LAN) para eliminar cualquier caída inalámbrica.\n\nPor favor pruebe ese cambio y confírmenos si ya reproduce con normalidad; si persiste, con gusto gestionamos revisión técnica.',
  },
  {
    id: "tv-sin-5g",
    slash: "/tv-sin-5g",
    category: "soporte",
    title: "Teléfono ve red 5G pero el Smart TV no",
    starred: false,
    body: "¡Muy {saludo}, {cliente}! Como su teléfono sí logra detectar y navegar en la red 5G, confirmamos que la señal de la ONT está operativa.\nQue el Smart TV no muestre la red 5G suele deberse a que la tarjeta Wi-Fi interna del televisor solo trabaja en 2.4 GHz o no es compatible con el canal configurado en 5 GHz. Para televisores lo recomendable es usar la red 2.4G (o cable de red si está cerca). Si nota lentitud en 2.4G, reinicie el TV, reconecte el Wi-Fi y avísenos cómo responde.",
  },
  {
    id: "no-reset",
    slash: "/no-reset",
    category: "soporte",
    title: "NO RESETEAR (Honeywell / aprovisionados) + bloqueo en app",
    starred: false,
    body: '¡Muy {saludo}, {cliente}! Le saluda {agente}, de WISP TECNOGER.\nPor favor, NO restablezca el equipo de fábrica (botón Reset), ya que en este modelo se pierde la configuración del servicio.\n\nSi se bloqueó en la aplicación de administración o no recuerda el correo vinculado:\n1. Revise en sus correos habituales (incluida la carpeta de Spam) algún registro de la aplicación para ubicar la cuenta y usar "¿Olvidó su contraseña?".\n2. Si no logra recuperar el acceso o prefiere no tocar ajustes, avísenos por aquí para coordinar soporte técnico o revisión en oficina sin afectar la configuración de su línea.',
  },
  {
    id: "router-clave",
    slash: "/router-clave",
    category: "soporte",
    title: "Pérdida de clave de router propio (Xiaomi / otros -> oficina)",
    starred: false,
    body: "¡Muy {saludo}, {cliente}! Le saluda {agente}, del equipo de WISP TECNOGER.\nSabemos que recuperar el acceso o configurar estos equipos a distancia puede resultar algo engorroso. Si desea intentarlo en casa, revise en la etiqueta inferior del router la dirección de acceso y los datos por defecto; si no logra ingresar o prefiere no arriesgar la configuración, puede acercarse con todo gusto a nuestra oficina para que nuestro equipo le apoye con la configuración allí mismo. ¡Avísenos cómo prefiere proceder!",
  },
  {
    id: "ajuste-ok",
    slash: "/ajuste-ok",
    category: "soporte",
    title: "Contención cliente molesto + ajuste remoto aplicado",
    starred: false,
    body: "¡Muy {saludo}, {cliente}! Le saluda {agente}, del equipo de WISP TECNOGER.\nComprendemos perfectamente su molestia y le pedimos sinceras disculpas por las incomodidades presentadas y por la demora en atenderle.\n\nLe informamos que ya realizamos los ajustes técnicos necesarios{contrato_en} para estabilizar el enlace. Por favor, verifique en este momento (o apenas pueda) si ya cuenta con conexión normal. Si llegara a repetirse el inconveniente o considera necesaria una revisión física de los equipos en domicilio, indíquenos por aquí para generar la solicitud de visita de inmediato. ¡Muchas gracias por su paciencia!",
  },

  // CIERRES
  {
    id: "cierre-ok",
    slash: "/cierre-ok",
    category: "cierres",
    title: "Cierre caso resuelto",
    starred: true,
    body: "¡Excelente, {cliente}! Nos alegra saber que ya quedó todo operativo. Quedamos siempre a su disposición por este medio ante cualquier otra consulta. ¡Gracias por preferir a WISP TECNOGER y que tenga {despedida}!",
  },
  {
    id: "cierre-inactivo",
    slash: "/cierre-inactivo",
    category: "cierres",
    title: "Cierre por inactividad (10 min)",
    starred: false,
    body: "Estimado(a), debido a que no hemos recibido respuesta en los últimos 10 minutos, procederemos a cerrar esta conversación por inactividad. Quedamos completamente a su disposición en caso de requerir retomar su consulta. ¡Que tenga {despedida}!",
  },
];

const CAT_LABELS = {
  apertura: { name: "Apertura / Cola", cls: "cat-apertura" },
  cobranza: { name: "Cobranzas", cls: "cat-cobranza" },
  soporte: { name: "Soporte", cls: "cat-soporte" },
  cierres: { name: "Cierres", cls: "cat-cierres" },
};

const ODOO_MODE_NAMES = {
  soporte: "Ticket Soporte ONT",
  masiva: "Falla Masiva",
  reasignacion: "Reasignación de Pago",
  pago_manual: "Pago Manual Acreditado",
};

// State
let snippets = loadSnippets();
let shiftLogs = loadLogs();
let activeCategory = "all";
let activeOdooMode = "soporte";
let waMode = "operativo";

// Segmented selections state
const segState = {
  ontLan: "1000M Full",
  ontRes: "OK",
  ontPing: "Ok",
  masEstado: "LOS",
};

// DOM refs
const els = {
  liveClock: document.getElementById("liveClock"),
  greetingMode: document.getElementById("greetingMode"),
  searchInput: document.getElementById("searchInput"),
  snippetsGrid: document.getElementById("snippetsGrid"),
  categoryPills: document.getElementById("categoryPills"),
  magicPaste: document.getElementById("magicPaste"),
  varAgente: document.getElementById("varAgente"),
  varNombre: document.getElementById("varNombre"),
  varCedula: document.getElementById("varCedula"),
  varContrato: document.getElementById("varContrato"),
  varMontoMes: document.getElementById("varMontoMes"),
  varMontoTotal: document.getElementById("varMontoTotal"),
  varMesVencido: document.getElementById("varMesVencido"),
  varMesActual: document.getElementById("varMesActual"),
  varModalidad: document.getElementById("varModalidad"),
  btnClearVars: document.getElementById("btnClearVars"),
  btnNewSnippet: document.getElementById("btnNewSnippet"),
  btnExport: document.getElementById("btnExport"),
  btnImport: document.getElementById("btnImport"),
  importFile: document.getElementById("importFile"),
  btnTheme: document.getElementById("btnTheme"),
  viewSnippets: document.getElementById("viewSnippets"),
  viewOdoo: document.getElementById("viewOdoo"),
  logCountBadge: document.getElementById("logCountBadge"),

  // Odoo modes & forms
  odooModeTabs: document.getElementById("odooModeTabs"),
  formSoporte: document.getElementById("formSoporte"),
  formMasiva: document.getElementById("formMasiva"),
  formReasignacion: document.getElementById("formReasignacion"),
  formPagoManual: document.getElementById("formPagoManual"),

  // Soporte ONT
  ontUptime: document.getElementById("ontUptime"),
  ontRx: document.getElementById("ontRx"),
  ontLanGroup: document.getElementById("ontLanGroup"),
  ontResGroup: document.getElementById("ontResGroup"),
  ontPingGroup: document.getElementById("ontPingGroup"),
  ontDhcp: document.getElementById("ontDhcp"),
  ontDns: document.getElementById("ontDns"),
  ontActionsGroup: document.getElementById("ontActionsGroup"),

  // Falla Masiva
  masEstadoGroup: document.getElementById("masEstadoGroup"),
  masRx: document.getElementById("masRx"),
  masFallaGroup: document.getElementById("masFallaGroup"),
  masManejado: document.getElementById("masManejado"),
  masPonZona: document.getElementById("masPonZona"),

  // Reasignación
  reaOrigen: document.getElementById("reaOrigen"),
  reaDestino: document.getElementById("reaDestino"),
  reaDetalle: document.getElementById("reaDetalle"),

  // Pago Manual
  pmEstado: document.getElementById("pmEstado"),
  pmRegistro: document.getElementById("pmRegistro"),
  pmRef: document.getElementById("pmRef"),

  // Outputs & WA
  odooPreview: document.getElementById("odooPreview"),
  btnCopyOdoo: document.getElementById("btnCopyOdoo"),
  btnSaveLog: document.getElementById("btnSaveLog"),
  btnResetOdoo: document.getElementById("btnResetOdoo"),
  waBox: document.getElementById("waBox"),
  waModeGroup: document.getElementById("waModeGroup"),
  waExtraPruebas: document.getElementById("waExtraPruebas"),
  waPreview: document.getElementById("waPreview"),
  btnCopyWa: document.getElementById("btnCopyWa"),

  // Shift log
  shiftLogList: document.getElementById("shiftLogList"),
  btnCopyAllLogs: document.getElementById("btnCopyAllLogs"),
  btnExportCsv: document.getElementById("btnExportCsv"),
  btnClearLogs: document.getElementById("btnClearLogs"),

  // Modal
  snippetModal: document.getElementById("snippetModal"),
  modalTitle: document.getElementById("modalTitle"),
  editId: document.getElementById("editId"),
  editSlash: document.getElementById("editSlash"),
  editCat: document.getElementById("editCat"),
  editTitle: document.getElementById("editTitle"),
  editBody: document.getElementById("editBody"),
  btnCloseModal: document.getElementById("btnCloseModal"),
  btnCancelModal: document.getElementById("btnCancelModal"),
  btnSaveSnippet: document.getElementById("btnSaveSnippet"),
  btnResetDefaults: document.getElementById("btnResetDefaults"),
  toast: document.getElementById("toast"),
};

// Populate month selects & auto-select current/previous month
function initMonthSelects() {
  const optionsHtml = MONTHS.map((m) => {
    const label = m.charAt(0).toUpperCase() + m.slice(1);
    return `<option value="${m}">${label}</option>`;
  }).join("");

  els.varMesVencido.innerHTML = optionsHtml;
  els.varMesActual.innerHTML = optionsHtml;

  const now = new Date();
  const currIdx = now.getMonth();
  const prevIdx = (currIdx + 11) % 12;
  els.varMesActual.value = MONTHS[currIdx];
  els.varMesVencido.value = MONTHS[prevIdx];
}

// Pegado Mágico desde Odoo
function toTitleCaseWord(word) {
  if (!word) return "";
  return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
}

function parseOdooPaste(rawText) {
  if (!rawText || !rawText.trim()) return;
  const text = rawText.replace(/\r/g, "");
  const extracted = [];

  // 1. Contrato (CTIF-27214, CT-24384, etc.)
  const ctMatch = text.match(/\b(CT[A-Z]*-\d+)\b/i);
  if (ctMatch) {
    const ct = ctMatch[1].toUpperCase();
    els.varContrato.value = ct;
    if (!els.reaDestino.value.trim()) els.reaDestino.value = ct;
    extracted.push(ct);
  }

  // 2. Cédula + Nombre en formato "V-7299631 - JUAN ENRIQUE ESAAC HERNÁNDEZ"
  const clientMatch = text.match(
    /\b([VEJG])-?(\d{6,10})\s*[-–]\s*([A-ZÁÉÍÓÚÑa-záéíóúñ]+(?:\s+[A-ZÁÉÍÓÚÑa-záéíóúñ]+){0,4})/,
  );
  if (clientMatch) {
    const cedulaNum = clientMatch[2];
    const fullName = clientMatch[3].trim();
    const firstName = toTitleCaseWord(fullName.split(/\s+/)[0]);
    els.varCedula.value = cedulaNum;
    els.varNombre.value = firstName;
    extracted.push(firstName, cedulaNum);
  } else {
    // Fallback solo cédula
    const cedMatch = text.match(/\b(?:[VEJG]-?)?(\d{7,9})\b/);
    if (cedMatch) {
      els.varCedula.value = cedMatch[1];
      extracted.push(cedMatch[1]);
    }
  }

  if (extracted.length > 0) {
    els.magicPaste.value = "";
    renderSnippets();
    renderOdooPreview();
    showToast(`⚡ Extraído: ${extracted.join(" • ")}`);
  } else {
    showToast("No se detectó contrato o cédula en el texto pegado", true);
  }
}

// Storage helpers
function loadSnippets() {
  try {
    const raw = localStorage.getItem(STORAGE_SNIPPETS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (e) {}
  return JSON.parse(JSON.stringify(DEFAULT_SNIPPETS));
}

function saveSnippets() {
  localStorage.setItem(STORAGE_SNIPPETS_KEY, JSON.stringify(snippets));
}

function loadLogs() {
  try {
    const raw = localStorage.getItem(STORAGE_LOGS_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return [];
}

function saveLogs() {
  localStorage.setItem(STORAGE_LOGS_KEY, JSON.stringify(shiftLogs));
}

function getGreetingData() {
  const mode = els.greetingMode.value;
  const hour = new Date().getHours();
  let saludo = mode;
  if (mode === "auto") {
    if (hour >= 0 && hour < 12) saludo = "buenos días";
    else if (hour >= 12 && hour < 19) saludo = "buenas tardes";
    else saludo = "buenas noches";
  }
  let despedida = "una feliz noche";
  if (saludo === "buenos días") despedida = "un excelente día";
  else if (saludo === "buenas tardes") despedida = "una excelente tarde";
  return { saludo, despedida };
}

function updateClock() {
  const now = new Date();
  els.liveClock.textContent = now.toLocaleTimeString("es-VE", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
  renderSnippets();
}

function renderTemplate(template) {
  const { saludo, despedida } = getGreetingData();
  const agente = els.varAgente.value.trim() || "Jairo";
  const nombre = els.varNombre.value.trim();
  const cedula = els.varCedula.value.trim();
  const contrato = els.varContrato.value.trim();
  const montoMes = els.varMontoMes.value.trim() || "35";
  const montoTotal = els.varMontoTotal.value.trim() || "70";
  const mesVencido = els.varMesVencido.value || "el mes anterior";
  const mesActual = els.varMesActual.value || "el mes en curso";
  const modalidad = els.varModalidad.value || "pospago";

  const cliente = nombre ? `estimado(a) ${nombre}` : "estimado cliente";
  const contratoParen = contrato ? ` (${contrato})` : "";
  const contratoEn = contrato ? ` en su contrato ${contrato}` : "";
  const contratoAl = contrato ? ` al contrato ${contrato}` : " a su contrato";
  const cedulaCon = cedula ? ` con la cédula ${cedula}` : "";

  return template
    .replaceAll("{saludo}", saludo)
    .replaceAll("{despedida}", despedida)
    .replaceAll("{agente}", agente)
    .replaceAll("{cliente}", cliente)
    .replaceAll("{cedula}", cedula || "[Cédula]")
    .replaceAll("{cedula_con}", cedulaCon)
    .replaceAll("{contrato}", contrato || "[CT-XXXXX]")
    .replaceAll("{contrato_paren}", contratoParen)
    .replaceAll("{contrato_en}", contratoEn)
    .replaceAll("{contrato_al}", contratoAl)
    .replaceAll("{monto_mes}", montoMes)
    .replaceAll("{monto_total}", montoTotal)
    .replaceAll("{mes_vencido}", mesVencido)
    .replaceAll("{mes_actual}", mesActual)
    .replaceAll("{modalidad}", modalidad);
}

function getFilteredSnippets() {
  const q = els.searchInput.value.trim().toLowerCase();
  return snippets.filter((s) => {
    if (activeCategory === "fav" && !s.starred) return false;
    if (
      activeCategory !== "all" &&
      activeCategory !== "fav" &&
      s.category !== activeCategory
    )
      return false;
    if (!q) return true;
    return (
      s.slash.toLowerCase().includes(q) ||
      s.title.toLowerCase().includes(q) ||
      s.body.toLowerCase().includes(q)
    );
  });
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function renderSnippets() {
  const list = getFilteredSnippets();
  if (list.length === 0) {
    els.snippetsGrid.innerHTML = `<div class="empty-state">No se encontraron snippets para ese filtro. Prueba otra palabra clave o crea uno nuevo con <strong>+ Nuevo Snippet</strong>.</div>`;
    return;
  }

  els.snippetsGrid.innerHTML = list
    .map((s) => {
      const catInfo = CAT_LABELS[s.category] || {
        name: s.category,
        cls: "cat-soporte",
      };
      const rendered = renderTemplate(s.body);
      return `
      <article class="card" data-id="${escapeHtml(s.id)}">
        <div class="card-top">
          <div class="card-meta">
            <div class="slash-row">
              <span class="slash-code">${escapeHtml(s.slash)}</span>
              <span class="cat-tag ${catInfo.cls}">${catInfo.name}</span>
            </div>
            <div class="card-title">${escapeHtml(s.title)}</div>
          </div>
          <div class="card-actions-top">
            <button class="btn-ghost star-btn ${s.starred ? "starred" : ""}" data-action="star" title="Favorito">${s.starred ? "★" : "☆"}</button>
            <button class="btn-ghost" data-action="edit" title="Editar">✏️</button>
            <button class="btn-ghost" data-action="delete" title="Eliminar">🗑️</button>
          </div>
        </div>
        <div class="card-preview">${escapeHtml(rendered)}</div>
        <div class="card-footer">
          <button class="btn-primary copy-btn" data-action="copy">📋 Copiar respuesta</button>
        </div>
      </article>
    `;
    })
    .join("");
}

async function copyText(text, toastMsg = "✓ Copiado al portapapeles") {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    showToast(toastMsg);
  } catch (err) {
    showToast("No se pudo copiar automáticamente", true);
  }
}

let toastTimer = null;
function showToast(msg, isError = false) {
  els.toast.textContent = msg;
  els.toast.style.background = isError ? "var(--danger)" : "var(--success)";
  els.toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => els.toast.classList.remove("show"), 2200);
}

// ---------- ODOO 4-MODE GENERATOR ----------
function buildOdooNote() {
  if (activeOdooMode === "soporte") {
    const uptime = els.ontUptime.value.trim() || "        ";
    const rx = els.ontRx.value.trim() || "   ";
    const dhcp = els.ontDhcp.value.trim() || "OK [TP-LINK]";
    const dns = els.ontDns.value.trim() || "38.183.215.199, 1.1.1.1";

    const actionChecks = Array.from(
      els.ontActionsGroup.querySelectorAll('input[type="checkbox"]'),
    )
      .map((cb) => `[${cb.checked ? "X" : " "}] ${cb.value}`)
      .join(" ");

    return [
      `Uptime previo al diagnostico: [${uptime}]`,
      `Potencia Rx ONT: [${rx}] dBm`,
      `Negociación Puerto LAN: [${segState.ontLan}]`,
      `Servidor DHCP: ${dhcp}`,
      `ping: ${segState.ontPing}`,
      `DNS asignados: [${dns}]`,
      `Resolución: [${segState.ontRes}]`,
      `ACCIONES REALIZADAS: ${actionChecks}`,
    ].join("\n");
  }

  if (activeOdooMode === "masiva") {
    const rx = els.masRx.value.trim() || "   ";
    const fallaChecks = Array.from(
      els.masFallaGroup.querySelectorAll('input[type="checkbox"]'),
    )
      .map((cb) => `${cb.value} [${cb.checked ? "X" : " "}]`)
      .join(" ");
    const manejado = els.masManejado.value;

    return [
      `FALLA MASIVA`,
      `Estado: [${segState.masEstado}]`,
      `Última Rx: [${rx}] dBm`,
      `Tipo de Falla: ${fallaChecks}`,
      `Caso Manejado por: ${manejado}`,
    ].join("\n");
  }

  if (activeOdooMode === "reasignacion") {
    const origen = els.reaOrigen.value.trim() || "CT-XXXXX";
    const destino =
      els.reaDestino.value.trim() || els.varContrato.value.trim() || "CT-XXXXX";
    const detalle =
      els.reaDetalle.value.trim() ||
      "Se reasigna el pago previamente acreditado al contrato vinculado al teléfono pagador hacia el contrato correspondiente del titular. Saldo conciliado y servicio operativo.";

    return [
      `REASIGNACIÓN DE PAGO ENTRE CONTRATOS COMPLETADA`,
      ``,
      `Contrato origen (erróneo): [${origen}]`,
      ``,
      `Contrato destino (correcto): [${destino}]`,
      ``,
      `Detalle: ${detalle}`,
    ].join("\n");
  }

  // pago_manual
  const estado = els.pmEstado.value;
  const registro = els.pmRegistro.value.trim() || "Acreditación manual";
  const ref = els.pmRef.value.trim();
  const lines = [
    `PAGO ACREDITADO MANUALMENTE A TRAVÉS DE NOTIFICACIONES DE PAGO`,
    `- Estado del servicio: ${estado}`,
    `- Registro: ${registro}`,
  ];
  if (ref) lines.push(`- Referencia: ${ref}`);
  return lines.join("\n");
}

function joinSpanishList(items) {
  if (items.length === 0) return "";
  if (items.length === 1) return items[0];
  if (items.length === 2) return `${items[0]} y ${items[1]}`;
  return `${items.slice(0, -1).join(", ")} y ${items[items.length - 1]}`;
}

function buildWaMessage() {
  if (waMode === "masiva") {
    const ponZona = els.masPonZona.value.trim() || "PON X - Sector - Zona";
    return `Cliente afectado por falla masiva en el ${ponZona}`;
  }

  const rxVal =
    (activeOdooMode === "masiva"
      ? els.masRx.value.trim()
      : els.ontRx.value.trim()) || "-XX";
  const checkedActions = Array.from(
    els.ontActionsGroup.querySelectorAll('input[type="checkbox"]:checked'),
  ).map((cb) => cb.dataset.wa || cb.value);

  if (els.waExtraPruebas.checked) {
    checkedActions.push("pruebas con el cliente");
  }

  let actionsText = joinSpanishList(checkedActions);
  if (!actionsText) {
    actionsText = "Pruebas con el cliente";
  } else {
    actionsText = actionsText.charAt(0).toUpperCase() + actionsText.slice(1);
  }

  if (waMode === "degradado") {
    return `Servicio degradado, ACCIONES REALIZADAS: ${actionsText}, potencia RX: ${rxVal} dBm, se debe asistir al cliente.`;
  }
  return `Servicio operativo, ACCIONES REALIZADAS: ${actionsText}, potencia RX: ${rxVal} dBm.`;
}

function renderOdooPreview() {
  els.odooPreview.textContent = buildOdooNote();
  els.waPreview.textContent = buildWaMessage();
}

function switchOdooMode(mode) {
  activeOdooMode = mode;
  els.odooModeTabs.querySelectorAll(".mode-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.mode === mode);
  });

  els.formSoporte.classList.toggle("hidden", mode !== "soporte");
  els.formMasiva.classList.toggle("hidden", mode !== "masiva");
  els.formReasignacion.classList.toggle("hidden", mode !== "reasignacion");
  els.formPagoManual.classList.toggle("hidden", mode !== "pago_manual");

  // Mostrar caja de WA en los modos de soporte
  const showWa = mode === "soporte" || mode === "masiva";
  els.waBox.classList.toggle("hidden", !showWa);
  if (mode === "masiva") {
    setWaMode("masiva");
  } else if (mode === "soporte" && waMode === "masiva") {
    setWaMode("operativo");
  }

  renderOdooPreview();
}

function setWaMode(mode) {
  waMode = mode;
  els.waModeGroup.querySelectorAll(".seg-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.wa === mode);
  });
  renderOdooPreview();
}

function bindSegmented(container, stateKey) {
  container.addEventListener("click", (e) => {
    const btn = e.target.closest(".seg-btn");
    if (!btn) return;
    segState[stateKey] = btn.dataset.val;
    container
      .querySelectorAll(".seg-btn")
      .forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderOdooPreview();
  });
}

function renderShiftLogs() {
  els.logCountBadge.textContent = `(${shiftLogs.length})`;
  if (shiftLogs.length === 0) {
    els.shiftLogList.innerHTML = `<div class="empty-state" style="padding:24px;">Aún no has guardado casos en el log de este turno.</div>`;
    return;
  }
  els.shiftLogList.innerHTML = shiftLogs
    .map(
      (log, idx) => `
    <div class="log-item">
      <div class="log-item-head">
        <strong>#${shiftLogs.length - idx} • ${escapeHtml(log.tipo)} (${escapeHtml(log.contrato)})</strong>
        <div>
          <button class="btn-ghost" data-log-copy="${idx}" title="Copiar">📋</button>
          <button class="btn-ghost" data-log-del="${idx}" title="Eliminar">🗑️</button>
        </div>
      </div>
      <pre>${escapeHtml(log.note)}</pre>
    </div>
  `,
    )
    .join("");
}

// Modal handling
function openModal(snippet = null) {
  if (snippet) {
    els.modalTitle.textContent = `Editar ${snippet.slash}`;
    els.editId.value = snippet.id;
    els.editSlash.value = snippet.slash;
    els.editCat.value = snippet.category;
    els.editTitle.value = snippet.title;
    els.editBody.value = snippet.body;
  } else {
    els.modalTitle.textContent = "Nuevo Snippet Personal";
    els.editId.value = "";
    els.editSlash.value = "/";
    els.editCat.value = "cobranza";
    els.editTitle.value = "";
    els.editBody.value =
      "¡Muy {saludo}, {cliente}! Le saluda {agente}, del equipo de WISP TECNOGER.\n";
  }
  els.snippetModal.classList.add("open");
  els.editSlash.focus();
}

function closeModal() {
  els.snippetModal.classList.remove("open");
}

// ---------- EVENTS ----------

// Magic Paste: triggers immediately on paste or Enter
els.magicPaste.addEventListener("paste", (e) => {
  e.preventDefault();
  const pasted = (e.clipboardData || window.clipboardData).getData("text");
  parseOdooPaste(pasted);
});
els.magicPaste.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    parseOdooPaste(els.magicPaste.value);
  }
});

// Snippets grid actions
els.snippetsGrid.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-action]");
  if (!btn) return;
  const card = btn.closest(".card");
  const id = card.dataset.id;
  const snippet = snippets.find((s) => s.id === id);
  if (!snippet) return;

  const action = btn.dataset.action;
  if (action === "copy") {
    copyText(renderTemplate(snippet.body), `✓ Copiado: ${snippet.slash}`);
  } else if (action === "star") {
    snippet.starred = !snippet.starred;
    saveSnippets();
    renderSnippets();
  } else if (action === "edit") {
    openModal(snippet);
  } else if (action === "delete") {
    if (confirm(`¿Eliminar el snippet ${snippet.slash}?`)) {
      snippets = snippets.filter((s) => s.id !== id);
      saveSnippets();
      renderSnippets();
      showToast(`Eliminado: ${snippet.slash}`);
    }
  }
});

els.categoryPills.addEventListener("click", (e) => {
  const pill = e.target.closest(".pill");
  if (!pill) return;
  activeCategory = pill.dataset.cat;
  els.categoryPills
    .querySelectorAll(".pill")
    .forEach((p) => p.classList.remove("active"));
  pill.classList.add("active");
  renderSnippets();
});

// Live updates on context vars
[
  els.varAgente,
  els.varNombre,
  els.varCedula,
  els.varContrato,
  els.varMontoMes,
  els.varMontoTotal,
  els.varMesVencido,
  els.varMesActual,
  els.varModalidad,
  els.greetingMode,
].forEach((el) => {
  el.addEventListener("input", () => {
    renderSnippets();
    renderOdooPreview();
  });
  el.addEventListener("change", () => {
    renderSnippets();
    renderOdooPreview();
  });
});

els.btnClearVars.addEventListener("click", () => {
  els.varNombre.value = "";
  els.varCedula.value = "";
  els.varContrato.value = "";
  els.reaOrigen.value = "";
  els.reaDestino.value = "";
  els.magicPaste.value = "";
  renderSnippets();
  renderOdooPreview();
  showToast("Datos del cliente limpiados");
});

els.searchInput.addEventListener("input", renderSnippets);
els.searchInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    const list = getFilteredSnippets();
    if (list.length > 0) {
      copyText(renderTemplate(list[0].body), `✓ Copiado: ${list[0].slash}`);
    }
  } else if (e.key === "Escape") {
    els.searchInput.value = "";
    renderSnippets();
    els.searchInput.blur();
  }
});

// Global "/" shortcut
document.addEventListener("keydown", (e) => {
  const tag = document.activeElement.tagName;
  const isTyping = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";
  if (!isTyping && e.key === "/") {
    e.preventDefault();
    if (!els.viewSnippets.classList.contains("hidden")) {
      els.searchInput.focus();
      els.searchInput.select();
    }
  }
  if (e.key === "Escape" && els.snippetModal.classList.contains("open")) {
    closeModal();
  }
});

// Main Tabs
document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document
      .querySelectorAll(".tab-btn")
      .forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const tab = btn.dataset.tab;
    els.viewSnippets.classList.toggle("hidden", tab !== "snippets");
    els.viewOdoo.classList.toggle("hidden", tab !== "odoo");
    if (tab === "odoo") renderOdooPreview();
  });
});

// Odoo Mode Tabs
els.odooModeTabs.addEventListener("click", (e) => {
  const btn = e.target.closest(".mode-btn");
  if (!btn) return;
  switchOdooMode(btn.dataset.mode);
});

// Segmented controls
bindSegmented(els.ontLanGroup, "ontLan");
bindSegmented(els.ontResGroup, "ontRes");
bindSegmented(els.ontPingGroup, "ontPing");
bindSegmented(els.masEstadoGroup, "masEstado");

els.waModeGroup.addEventListener("click", (e) => {
  const btn = e.target.closest(".seg-btn");
  if (!btn) return;
  setWaMode(btn.dataset.wa);
});

// Live update Odoo inputs & checkboxes
[
  els.ontUptime,
  els.ontRx,
  els.ontDhcp,
  els.ontDns,
  els.masRx,
  els.masManejado,
  els.masPonZona,
  els.reaOrigen,
  els.reaDestino,
  els.reaDetalle,
  els.pmEstado,
  els.pmRegistro,
  els.pmRef,
  els.waExtraPruebas,
].forEach((el) => {
  el.addEventListener("input", renderOdooPreview);
  el.addEventListener("change", renderOdooPreview);
});

els.ontActionsGroup.addEventListener("change", renderOdooPreview);
els.masFallaGroup.addEventListener("change", renderOdooPreview);

// Odoo Copy & Log actions
els.btnCopyOdoo.addEventListener("click", () => {
  copyText(buildOdooNote(), "✓ Nota Odoo copiada");
});

els.btnCopyWa.addEventListener("click", () => {
  copyText(buildWaMessage(), "✓ Respuesta para Grupo WA copiada");
});

els.btnSaveLog.addEventListener("click", () => {
  const note = buildOdooNote();
  const contrato =
    els.varContrato.value.trim() || els.reaDestino.value.trim() || "N/A";
  shiftLogs.unshift({
    timestamp: new Date().toISOString(),
    tipo: ODOO_MODE_NAMES[activeOdooMode] || activeOdooMode,
    cliente: els.varNombre.value.trim() || "N/A",
    cedula: els.varCedula.value.trim() || "N/A",
    contrato,
    note,
  });
  saveLogs();
  renderShiftLogs();
  copyText(note, "✓ Copiada y guardada en Log");
});

els.btnResetOdoo.addEventListener("click", () => {
  els.ontUptime.value = "";
  els.ontRx.value = "";
  els.masRx.value = "";
  els.masPonZona.value = "";
  els.reaOrigen.value = "";
  els.reaDestino.value = "";
  els.pmRef.value = "";
  els.waExtraPruebas.checked = false;
  els.ontActionsGroup
    .querySelectorAll('input[type="checkbox"]')
    .forEach((cb) => (cb.checked = false));
  renderOdooPreview();
  showToast("Campos de Odoo limpiados");
});

// Shift Log actions
els.shiftLogList.addEventListener("click", (e) => {
  const copyBtn = e.target.closest("[data-log-copy]");
  if (copyBtn) {
    const idx = Number(copyBtn.dataset.logCopy);
    copyText(shiftLogs[idx].note, "✓ Nota del log copiada");
    return;
  }
  const delBtn = e.target.closest("[data-log-del]");
  if (delBtn) {
    const idx = Number(delBtn.dataset.logDel);
    shiftLogs.splice(idx, 1);
    saveLogs();
    renderShiftLogs();
  }
});

els.btnCopyAllLogs.addEventListener("click", () => {
  if (shiftLogs.length === 0) return showToast("El log está vacío", true);
  const summary = shiftLogs
    .map(
      (l, i) =>
        `--- Caso #${shiftLogs.length - i} (${l.tipo} | ${l.contrato}) ---\n${l.note}`,
    )
    .join("\n\n");
  copyText(summary, `✓ ${shiftLogs.length} casos copiados`);
});

els.btnExportCsv.addEventListener("click", () => {
  if (shiftLogs.length === 0) return showToast("El log está vacío", true);
  const header = ["FechaHora", "Tipo", "Cliente", "Cedula", "Contrato", "Nota"];
  const rows = shiftLogs.map((l) =>
    [
      l.timestamp,
      l.tipo,
      l.cliente,
      l.cedula,
      l.contrato,
      l.note.replace(/\n/g, " | "),
    ]
      .map((v) => `"${String(v).replace(/"/g, '""')}"`)
      .join(","),
  );
  const csv = "\uFEFF" + [header.join(","), ...rows].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `log-turno-nocturno-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
});

els.btnClearLogs.addEventListener("click", () => {
  if (shiftLogs.length === 0) return;
  if (confirm("¿Vaciar todo el registro de este turno?")) {
    shiftLogs = [];
    saveLogs();
    renderShiftLogs();
    showToast("Log del turno vaciado");
  }
});

// Modal Buttons
els.btnNewSnippet.addEventListener("click", () => openModal(null));
els.btnCloseModal.addEventListener("click", closeModal);
els.btnCancelModal.addEventListener("click", closeModal);
els.snippetModal.addEventListener("click", (e) => {
  if (e.target === els.snippetModal) closeModal();
});

els.btnSaveSnippet.addEventListener("click", () => {
  let slash = els.editSlash.value.trim();
  const title = els.editTitle.value.trim();
  const body = els.editBody.value.trim();
  const category = els.editCat.value;

  if (!slash || !title || !body) {
    showToast("Completa comando, título y texto", true);
    return;
  }
  if (!slash.startsWith("/")) slash = "/" + slash;

  const existingId = els.editId.value;
  if (existingId) {
    const idx = snippets.findIndex((s) => s.id === existingId);
    if (idx !== -1) {
      snippets[idx] = { ...snippets[idx], slash, title, body, category };
    }
  } else {
    snippets.unshift({
      id: "custom-" + Date.now(),
      slash,
      title,
      body,
      category,
      starred: false,
    });
  }
  saveSnippets();
  renderSnippets();
  closeModal();
  showToast(`Guardado: ${slash}`);
});

els.btnResetDefaults.addEventListener("click", () => {
  if (
    confirm(
      "¿Restaurar todos los snippets predeterminados? Se perderán cambios personalizados no exportados.",
    )
  ) {
    snippets = JSON.parse(JSON.stringify(DEFAULT_SNIPPETS));
    saveSnippets();
    renderSnippets();
    closeModal();
    showToast("Catálogo restaurado");
  }
});

// Export / Import JSON
els.btnExport.addEventListener("click", () => {
  const data = JSON.stringify(snippets, null, 2);
  const blob = new Blob([data], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `snippets-wisp-nocturno-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
  showToast("Respaldo JSON descargado");
});

els.btnImport.addEventListener("click", () => els.importFile.click());
els.importFile.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    try {
      const imported = JSON.parse(ev.target.result);
      if (!Array.isArray(imported)) throw new Error("Formato inválido");
      snippets = imported;
      saveSnippets();
      renderSnippets();
      showToast(`Importados ${imported.length} snippets`);
    } catch (err) {
      showToast("Archivo JSON inválido", true);
    }
  };
  reader.readAsText(file);
  e.target.value = "";
});

// Theme toggle
function initTheme() {
  const saved = localStorage.getItem(STORAGE_THEME_KEY);
  if (saved === "light") {
    document.body.classList.add("light");
    els.btnTheme.textContent = "🌙";
  }
}
els.btnTheme.addEventListener("click", () => {
  const isLight = document.body.classList.toggle("light");
  els.btnTheme.textContent = isLight ? "🌙" : "☀️";
  localStorage.setItem(STORAGE_THEME_KEY, isLight ? "light" : "dark");
});

// Boot
initTheme();
initMonthSelects();
updateClock();
setInterval(updateClock, 30000);
renderSnippets();
switchOdooMode("soporte");
renderShiftLogs();
