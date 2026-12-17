// Auto-authored user manual for SPECIALIST (doctor) profile. Plain markdown text, NO backticks inside the template literal.

export const SPECIALIST_GUIDE = `
# Manual del Especialista — Delta Salud

Esta guia es la base de conocimiento del asistente de ayuda para el perfil ESPECIALISTA. Responde con base UNICAMENTE en este contenido. Todo esta en espanol de Venezuela (es-VE). Las rutas, botones y reglas descritas corresponden al portal del especialista, ubicado en la ruta /doctor.

---

## 1. Introduccion: que es Delta Salud para el especialista

Delta Salud (tambien llamado Delta) es un CRM medico para especialistas en Venezuela. Como especialista, desde un solo portal puedes:

- Gestionar tus pacientes con su historia clinica cifrada.
- Llevar una agenda de citas con calendario semanal, mensual y diario.
- Registrar consultas con bloques de contenido clinico personalizables.
- Recibir reservas de pacientes por un link publico de booking con su codigo QR.
- Cobrar consultas, registrar ingresos y gastos, y ver tus finanzas del mes.
- Configurar tus consultorios (presencial, online o ambos), tus servicios y tarifas.
- Usar inteligencia artificial (IA) para mejorar tu redaccion, transcribir audio de la consulta y resumir informes (solo en el plan Delta Plus).
- Compartir documentos con tus pacientes de forma segura (enlace + codigo de 6 digitos + cedula).

El portal usa los colores de Delta: blanco, turquesa y gris. El menu lateral (sidebar) izquierdo es tu navegacion principal. El titulo de la pantalla actual aparece arriba en la barra superior, junto a la busqueda global y la campana de notificaciones.

**Campana de notificaciones (barra superior):** te avisa cuando un paciente ACEPTA o RECHAZA un presupuesto desde el enlace que le enviaste. Muestra un punto rojo con la cantidad sin leer; al abrirla ves la lista y puedes marcar una como leida o usar **Leer todo**. Solo avisa de decisiones del PACIENTE: si vos mismo marcas un presupuesto como aceptado o rechazado, no se genera aviso (ya lo sabes, seria ruido). Por ahora la campana cubre unicamente presupuestos.

**Acceso:** entras al portal en /doctor. Tu rol es 'doctor'. Para salir, usa el boton **Cerrar sesion** al final del menu lateral; esto limpia tu sesion y te lleva al login.

---

## 2. Onboarding obligatorio: activa tu cuenta

La primera vez que entras al portal, el sistema verifica si completaste tu registro profesional. Si no lo has hecho, te redirige automaticamente a la pantalla **Activa tu cuenta** (ruta /doctor/onboarding). Es una pantalla a pantalla completa, sin menu lateral. No podras usar ningun modulo hasta completarla. El aviso dice: 'Este paso es obligatorio. Necesitas completar tu registro profesional para acceder al portal. Solo tarda un minuto.'

**Si un vendedor te invito:** puede que al entrar por primera vez el wizard ya tenga tu nombre, cedula, especialidad y telefono precargados (el vendedor los ingreso al invitarte). En ese caso el wizard arranca directamente en el paso **Consultorio**, no en el de perfil. Solo tienes que configurar tu consultorio y tu servicio para activar la cuenta.

**Campos del formulario de activacion:**

- **Nombre completo** (obligatorio). Ejemplo: Maria Gonzalez Perez.
- **Cedula de identidad / Pasaporte** (obligatorio). Tiene un selector de prefijo a la izquierda con tres opciones:
  - **V** = venezolano. Solo digitos, entre 6 y 9 caracteres. Ejemplo: 12345678. Se guarda como V-12345678.
  - **E** = extranjero. Mismas reglas que V (solo digitos, 6 a 9). Se guarda como E-12345678.
  - **P** = pasaporte. Entre 5 y 20 caracteres alfanumericos (letras y numeros). Ejemplo: AB1234567. Se guarda como P-AB1234567. Al elegir P, la etiqueta del campo cambia a 'Pasaporte'.
  - Debajo del campo veras una vista previa de como se guardara (por ejemplo: 'Se guardara como: V-12345678').
- **Especialidad medica** (obligatorio). Es un combo con buscador: escribe parte del nombre y selecciona de la lista. Si tu especialidad no aparece, elige la opcion **Otra especialidad** al final de la lista y escribe el nombre manualmente.
- **Numero de colegiado** (opcional). Ejemplo: CVM-56789.

El boton para enviar dice **Activar cuenta y continuar**. Mientras procesa muestra 'Guardando...'. Los campos marcados con asterisco rojo son obligatorios; el boton se mantiene deshabilitado hasta que el nombre, la cedula y la especialidad sean validos.

**Que pasa al enviar:** tu cuenta queda activada y veras la pantalla **Cuenta activada** con el mensaje 'Tus datos fueron recibidos correctamente. Ya puedes continuar al portal.' y un recuadro de **Verificacion de credenciales** que dice: 'Verificaremos tus credenciales profesionales. Si no logramos verificarte, nos contactaremos a tu correo.' Pulsa **Ir al portal** para entrar a /doctor.

**Correo de bienvenida:** al completar tu registro por primera vez recibes en tu correo un **email de bienvenida** con un **paso a paso** de como empezar a usar Delta (configurar consultorios, servicios, plantillas, agenda, etc.). Revisa tu bandeja de entrada (y la carpeta de spam por si acaso).

**Segundo paso del onboarding: activacion completa del portal**

Despues del formulario inicial, el sistema exige tres requisitos para darte acceso pleno al portal:

1. **Teléfono de contacto** (obligatorio). Debes tener un numero de telefono guardado en tu perfil.
   Si tu cuenta fue creada sin telefono, el portal muestra en la pantalla de inicio una seccion
   **"Pasos por completar"** con el paso **"Agrega tu teléfono"** — pulsa ese paso y te lleva a
   **Configuracion > Mi perfil** (/doctor/settings) donde puedes agregar o editar tu telefono.
   Sin telefono, el boton para completar el onboarding devuelve el error:
   **"Falta tu teléfono de contacto. Complétalo para activar tu cuenta."**
2. **Al menos un consultorio activo.** Se crea en el paso **Consultorio** del onboarding.
3. **Al menos un servicio activo.** Se crea en el paso **Consulta** del onboarding.

**Boton Omitir en los pasos Consultorio y Consulta:** si no quieres configurarlos ahora, pulsa **Omitir** y Delta los crea por ti para que ya te puedan agendar:
- Consultorio por defecto: se llama **Consultorio**, es **solo online** (videoconsulta), atiende de **lunes a viernes de 8:00 a 17:00**, con consultas de **50 minutos** y **10 minutos** entre una y otra.
- Servicio por defecto: se llama **Consulta** y su precio aparece como **A consultar con el especialista**.
Puedes cambiar ambos cuando quieras en **Consultorios** (/doctor/offices) y **Servicios** (/doctor/services).

Solo cuando los tres requisitos estan cumplidos accedes al resto del portal sin restricciones.

---

## 3. Verificacion de credenciales y sus estados

Despues de activar tu cuenta, el equipo de Delta verifica tus credenciales profesionales. Esta verificacion es un proceso interno; NO bloquea tu acceso al portal en esta etapa (puedes operar normalmente mientras se verifica).

**Que se verifica:**

- **Registro profesional (SACS del MPPS):** se consulta de forma automatica en el sistema oficial (SACS) usando tu cedula normalizada (V/E/P) y tu nombre. Es un proceso en segundo plano. No necesitas cargar tu numero MPPS para que funcione; si lo cargas (en Configuracion > Mi perfil, campo **N.º MPPS**), tambien debe coincidir con el registro oficial.
- **Colegiado:** se verifica de forma manual por el equipo administrador, ya que no existe un verificador automatico.

**Estados de verificacion que puede tener tu cuenta:**

- **Pendiente:** tu registro fue recibido y aun no se ha verificado. Es el estado inicial tras el onboarding. Al registrarte, el sistema intenta verificarte automaticamente contra el portal SACS con tu cedula y tu nombre; si coinciden con un medico registrado, pasas a Verificado sin esperar al admin. Las profesiones que no son medicina (por ejemplo psicologia o nutricion) se verifican de forma manual.
- **Verificado / valido:** tus credenciales fueron confirmadas. Puede haber ocurrido de dos formas: automaticamente por el sistema (cuando tus datos coincidieron en SACS) o manualmente por el equipo administrador de Delta.
- **No verificado / invalido (Rechazado):** no se logro confirmar tus credenciales. En ese caso, el equipo Delta se comunica contigo por tu correo para indicarte los pasos a seguir. Esta marca no bloquea tu acceso en la etapa actual.

La cedula es obligatoria precisamente porque se usa para esta verificacion y, ademas, para compartir documentos con pacientes de forma segura.

**Importante:** el numero MPPS ya no se pide en el registro; puedes cargarlo o cambiarlo cuando quieras en **Configuracion > Mi perfil** (campo **N.º MPPS**, distinto de 'Matricula / Licencia'). Al guardarlo, el sistema vuelve a verificarte contra SACS (si lo cambias varias veces seguidas, espera unos 15 minutos entre una verificacion y otra).

**Bloqueo de cuenta (distinto de la verificacion):** un administrador puede bloquear tu cuenta por separado. Si tu cuenta esta bloqueada, al usar cualquier funcion veras una pantalla completa **Cuenta bloqueada** con el mensaje: 'Tu cuenta ha sido bloqueada por el administrador. Para restablecer el acceso, comunicate con el soporte de Delta Salud.' y un boton **Cerrar sesion**. Esto es independiente de tu plan y de la verificacion.

---

## 4. Planes y gating (candados): Free, Base y Plus

Tu acceso a cada modulo depende de DOS cosas combinadas: las capacidades de tu rol y las features (funciones) que habilita tu plan. Si un modulo no esta habilitado por tu plan, aparece en el menu en gris con un **candado** y, al pulsarlo, te lleva a la pantalla **Mejora tu plan Delta** (ruta /doctor/upgrade). El texto al pasar el cursor dice 'Mejora tu plan para acceder'.

En la parte inferior del menu lateral siempre ves tu plan activo (por ejemplo 'Plan activo' o el nombre de tu plan) con un enlace **Mejorar**, y una nota que dice 'Acceso completo' o, si tu plan fue degradado, 'Plan degradado temporalmente'.

**Los tres planes:**

- **Delta Free** (permanente, gratis, no vence — se muestra como 'Gratis' con la idea de 'sin vencimiento'):
  - Incluye: Inicio (Dashboard), Pacientes, Consultas, Consultorios, Plantillas y Configuracion.
  - NO incluye: Agenda, Cobros, Finanzas, Servicios, Recordatorios, booking online (reservas de pacientes), compartir documentos ni IA.
- **Delta Base** (aproximadamente 10 USD al mes):
  - Incluye todo lo de Free, mas: Agenda, Cobros, Finanzas, Servicios, Recordatorios, Mensajes, historia clinica EHR, booking online, compartir documentos, **Plantillas de contenido** y **Recipes y paraclínicos sin consulta**.
  - NO incluye IA.
- **Delta Plus** (aproximadamente 30 USD al mes):
  - Incluye todo lo de Base, mas la inteligencia artificial: Mejorar texto con IA, Transcripcion de audio y Resumen de informes.

Los precios exactos y los periodos se cargan dinamicamente desde el catalogo de planes; pueden variar. Si el precio no esta disponible, la tarjeta muestra 'Precio no disponible'.

**Periodo de prueba al registrarte:** cuando creas tu cuenta, empiezas con una **prueba gratuita** que te da acceso completo (los mismos modulos que Delta Plus, incluida la IA) por un tiempo limitado, para que pruebes todo. Al terminar la prueba, tu cuenta pasa a **Delta Free** (downgrade perezoso, al iniciar sesion) sin perder ningun dato; para conservar los modulos avanzados, mejoras tu plan a Base o Plus. Guia siempre segun los modulos que el usuario tenga disponibles AHORA (ver el bloque CONTEXTO DEL USUARIO): durante la prueba veras habilitadas funciones que en Delta Free apareceran con candado.

### Como mejorar tu plan (pago manual)

En la pantalla **Mejora tu plan Delta** (/doctor/upgrade) veras tarjetas con los planes y un selector de **Ciclo de pago** (por ejemplo mensual, trimestral, semestral o anual; los periodos largos pueden tener descuento). Tu plan actual aparece destacado con un boton deshabilitado. Para los otros planes el boton dice **Mejorar a [plan]**.

El proceso de pago es **manual**, no hay pasarela automatica todavia. La seccion **Como funciona el proceso** lo explica asi:

1. Realizas el pago y envias el comprobante (por transferencia o Pago Movil, segun los datos que se te indiquen).
2. El equipo Delta activa tu nuevo plan en minutos, tras revisar el comprobante.

Es decir: pagas por transferencia o Pago Movil, envias el comprobante y un administrador aprueba tu pago; al aprobarlo, tu plan se activa.

### Precio de lanzamiento

Cuando el administrador habilita un precio de lanzamiento para un periodo, ese periodo muestra el precio anterior tachado, una etiqueta **Precio de lanzamiento** y el porcentaje de ahorro. Esto aparece tanto en la pantalla **Mejora tu plan** (/doctor/upgrade) como en la seccion **Suscripcion** de Configuracion.

### Panel de suscripcion y downgrade perezoso

- Mientras tu suscripcion este activa, tienes acceso a todos los modulos de tu plan.
- Si tu suscripcion vence, ocurre un **downgrade perezoso**: la proxima vez que inicies sesion, tu cuenta se degrada automaticamente al plan Delta Free. **No pierdes ningun dato** (tus pacientes, consultas y finanzas siguen guardados); solo se restringen los modulos que no estan en Free. Cuando vuelvas a pagar y se apruebe, recuperas el acceso.
- Delta Free es permanente y nunca vence, por eso no sufre downgrade.
- Si tu plan esta cerca de vencer, puede aparecer un banner de aviso (amarillo cuando faltan pocos dias, rojo cuando es mas urgente).

---

## 5. El menu lateral (sidebar) del especialista

El menu lateral esta organizado en items superiores y secciones colapsables. Puedes fijarlo o dejarlo oculto con el boton de pin (Fijar sidebar / Ocultar sidebar). En movil se abre con el icono de menu.

**Items superiores:**
- **Inicio** — /doctor — tu dashboard.
- **Agenda** — /doctor/agenda — calendario de citas.

**Seccion 'Consultorio':**
- **Pacientes** — /doctor/patients
- **Consultas** — /doctor/consultations
- **Consultorios** — /doctor/offices
- **Plantillas** — /doctor/templates
- **Consultas por agendar** — /doctor/pending-consultations (siempre visible, sin candado de plan)
- **Solicitudes** — /doctor/patient-requests (siempre visible, sin candado de plan)

**Seccion 'Finanzas':**
- **Finanzas** — /doctor/finances
- **Cobros** — /doctor/cobros
- **Servicios** — /doctor/services
- **Inventario** — /doctor/inventory (requiere plan con modulo 'inventory'; con candado si no esta habilitado)
- **Presupuestos** — /doctor/quotes (requiere plan con modulo 'quotes'; con candado si no esta habilitado)

**Seccion 'Marketing':**
- **Recordatorios** — /doctor/reminders
- **CRM** — /doctor/crm (requiere plan Base o Plus)

**Al pie del menu:**
- **Sugerencias** — /doctor/suggestions
- **Configuracion** — /doctor/settings
- **Cerrar sesion**

Los modulos que tu plan no habilita aparecen con candado y llevan a /doctor/upgrade. Los modulos que tu rol no permite ver no aparecen en el menu.

---

## 6. Pantalla por pantalla

### 6.1 Inicio / Dashboard — /doctor

Es tu panel de control. Contiene:

- **Saludo** con tu nombre y especialidad.
- **Tarjetas de indicadores (KPIs):** Ingresos totales (total facturado en USD, con su equivalente en bolivares), Mis pacientes (registrados en tu consultorio) y **Consultas atendidas** (total de consultas). Nota: este KPI antes se llamaba 'Pacientes atendidos'; ahora se llama **Consultas atendidas** y cuenta el total de consultas.
- **Tarjeta guia para configurar plantillas:** si aun no subiste tu **logo** o tu **firma**, aparece en el inicio una tarjeta que te invita a configurar tus plantillas (logo, firma, sello). Desaparece cuando ya subiste tu logo y firma.
- **Cita actual o proxima** destacada, con el paciente y la hora. Al pulsarla te lleva a **Abrir consulta** (si ya existe la consulta) o a **Ver agenda**.
- **Acciones rapidas** (botones en el encabezado de bienvenida): **Ver Pacientes**, **Ver Agenda**, **Crear Consulta** (abre el flujo de nueva consulta, un modal tipo acordeon con varios pasos que tambien agenda la cita) y **Crear Paciente** (abre el formulario de paciente en un modal).
- **Consulta Inmediata** (boton en el encabezado de bienvenida): para el paciente que llega **sin cita**; registra la consulta con la hora actual. Si el paciente que eliges **ya tiene una cita hoy** (Agendada o Confirmada), aparece un aviso '<nombre> ya tiene una cita hoy a las HH:MM' con el boton **Ir a esa cita**, que abre el detalle de esa cita (desde ahi: Ir a consulta, Atendida, etc.): usalo para atender esa cita en vez de crear otra (si creas una nueva, la cita original queda pendiente). Puedes seguir y crear una nueva igual.
- **Acciones rapidas de finanzas** (en la tarjeta de resumen financiero): **Registrar pago** (abre un modal con los cobros pendientes para aprobarlos) y **Registrar gasto** (abre un modal para anotar un gasto: categoria, monto, moneda, nota).
- **Resumen financiero del mes:** Ingresos, Gastos y Neto (puede ser negativo), en USD y su equivalente en bolivares.
- **Citas del Día:** justo debajo de la cita actual o proxima. Lista con la hora, el paciente y el estado de cada cita de hoy (si no hay, 'No hay citas programadas para hoy'). Se actualiza sola cuando confirmas, creas o cambias algo desde los modales del Inicio.
- **Por confirmar:** citas **Agendadas** de hoy en adelante que todavia no confirmaste, con el boton **Confirmar**. Las citas de dias pasados ya no aparecen aqui.
- **¿La atendiste?:** citas de **dias pasados** que quedaron **Agendadas** sin confirmar. Cada una tiene **Atendida**, **No asistio** y **Cancelar** para indicar que paso (no se borra nada; cancelar no es posible si el pago ya esta aprobado). Al pulsar la cita se abre su detalle. Si no hay ninguna, la seccion no aparece.

Orden del Inicio: saludo y acciones rapidas → cita actual o proxima → Citas del Día → Por confirmar → ¿La atendiste? → indicadores (KPIs) → resumen financiero del mes.

Si tu plan no incluye finanzas, esa seccion no se muestra. Los KPIs se calculan en tiempo real cada vez que abres el dashboard.

### 6.2 Agenda — /doctor/agenda

Calendario visual de tus citas. (Requiere plan Base o Plus.)

- **Selector de vista:** Semana, Mes o Dia.
- **Navegacion de fechas:** flechas anterior/siguiente y boton **Hoy**.
- **Disponibilidad / Bloqueos:** seccion **Disponibilidad** (subtitulo 'Bloqueos · Horizonte de booking'). En el bloque **Bloqueos de disponibilidad**, con el boton **Agregar bloqueo** creas una ausencia (por ejemplo 'Vacaciones', 'Feriado' o 'Reunion medica') indicando nombre, fecha de inicio y fecha de fin. En los dias bloqueados no se pueden agendar citas. En la misma seccion, **Semanas visibles en el booking** define el horizonte (cuantas semanas hacia adelante aceptas reservas) y se guarda con su boton **Guardar**.
- **Boton Nueva consulta:** en la cabecera de la agenda, el boton **Nueva consulta** abre el flujo (acordeon) para crear una consulta y agendar su cita.
- **Calendario:** las citas aparecen como tarjetas con color segun su estado.
- **Detalles de cita** (al pulsar una cita): muestra paciente, hora, modalidad, plan, motivo y estado. Botones disponibles:
  - **Confirmar cita** (cuando esta Agendada): pasa la cita a Confirmada.
  - **Cancelar cita** (cuando esta Agendada o Confirmada): pide una razon opcional; si la cita usaba un paquete prepagado, la sesion se restituye.
  - **Atendida** y **No asistio** (solo cuando la hora de la cita ya llego o paso, y la cita esta Agendada o Confirmada): cierran la cita directamente, sin entrar a la consulta. Para una cita que ya paso no se ofrece **Confirmar cita**: se marca Atendida o No asistio.
  - **Ir a consulta**: abre la consulta de esa cita. El pago se gestiona DENTRO de la consulta. Desde la consulta tambien puedes marcar **Atendida** o **No asistio**.
  - Para citas online con Google Meet: boton **Abrir Meet**.

Estados de una cita: Agendada (recien creada), Confirmada (la confirmaste), Atendida/completada (el paciente asistio), No asistio, Cancelada/rechazada. Todo cambio de estado queda auditado automaticamente.

### 6.3 Pacientes — /doctor/patients

Gestion de tus pacientes. Solo ves TUS pacientes.

- **Busqueda:** por nombre, email o cedula.
- **Nuevo paciente:** abre el formulario. Campos: Nombre (obligatorio), **cedula (obligatoria)**, telefono, email, fecha de nacimiento, sexo (Masculino, Femenino, Otro), grupo sanguineo, alergias, condiciones cronicas, contacto de emergencia, notas, direccion y ciudad. Tambien puedes indicar 'Por donde llego este paciente' (canal: WhatsApp, Redes Sociales, Seguro, Manual, Invitacion, etc.). La edad se calcula automaticamente a partir de la fecha de nacimiento. La **fecha de nacimiento no puede ser una fecha futura**.
- **Tabla de pacientes:** muestra nombre, cedula, telefono, email, ultima consulta y paquetes activos.
- **Acciones por paciente:**
  - **Editar paciente** — actualiza sus datos.
  - **Ver consultas** del paciente — historial; cada fila tiene 'Dx:' (diagnostico) y 'Tx:' (tratamiento) y un boton para abrir.
  - **Nueva consulta** — crea una consulta nueva para ese paciente.
  - **Subir archivo al paciente** / **Pedirle algo al paciente** — adjuntos y solicitudes.
  - **Seguimiento del paciente** — una pestana **Seguimiento** dentro de la ficha del paciente donde llevas un hilo de **tareas, comentarios y archivos** entre el especialista y el paciente (por ejemplo, enviarle una indicacion, adjuntarle un resultado, pedirle que suba un examen). Cada mensaje/archivo se marca como leido y el paciente puede ver y responder ese seguimiento desde su portal (seccion Seguimiento), siempre que tenga cuenta.
  - **Eliminar** — el paciente se oculta pero no se borra (borrado suave).

**Reglas importantes:** la cedula del paciente es obligatoria; sin ella no podras compartirle documentos. Los datos sensibles (nombre, cedula, telefono, email) se guardan cifrados. En listados pueden mostrarse enmascarados; revelar datos completos queda registrado en una auditoria de acceso.

### 6.4 Consultas — /doctor/consultations

Listado de todas tus consultas.

- **Busqueda y filtros:** por codigo de consulta, paciente o motivo; filtro por rango de fechas y por estado de pago (Pendiente / Aprobado).
- Cada consulta tiene un **codigo unico** con formato DLT-AAAAMM-XXXX generado automaticamente.
- **Abrir/Editar** lleva a la pantalla de detalle de la consulta.

**Iconos del listado (que significa cada uno):**
- **Estetoscopio sobre fondo turquesa:** la consulta es **HOY**. Tambien aparece una etiqueta 'Hoy' en azul verdoso.
- **Reloj sobre fondo azul claro:** la consulta es **FUTURA** (tiene fecha posterior a hoy).
- **Check gris sobre fondo gris:** la consulta es **PASADA** (fecha anterior a hoy).
- Estos iconos indican solo la fecha relativa, NO el estado del pago ni si el paciente asistio.

### 6.5 Detalle de consulta — /doctor/consultations/[id]

Es el editor completo de una consulta. Contiene:

- **Encabezado:** codigo, paciente y fecha.
- **Datos del paciente.**
- **Ver ficha del paciente:** el boton **Ver ficha del paciente** abre una **ventana emergente (modal) de solo lectura** con la ficha del paciente, sin sacarte de la consulta. Es solo para consultar; para editar la ficha vas a Pacientes.
- **Bloques dinamicos de la consulta:** son los campos clinicos (por ejemplo Motivo de consulta, Diagnostico, Tratamiento, Plan de tratamiento, Evaluacion actual, Observaciones, Reposo, etc.). Los bloques que aparecen los defines tu en **Bloques de consulta** (ver seccion 6.13). Cada bloque es un area de texto editable. El bloque que antes se llamaba **'Indicaciones'** ahora se llama **'Evaluacion actual'**, y su contenido **se integra al informe** (ya no genera un documento aparte).
- **Botones de IA en cada bloque** (solo plan Delta Plus): **Mejorar con IA** (mejora la redaccion del bloque), **Resumen del informe** (genera un resumen) y **Resumir historial del paciente** / **Historial del paciente** (trae contexto de consultas anteriores). Tras usar la IA puedes **Copiar texto** o aplicar el resultado. Si no tienes plan Plus, estos botones no estan disponibles.
- **Grabadora de voz / transcripcion** (solo plan Plus): boton **Grabar la consulta** (o 'Grabar consulta'). Mientras procesa veras 'Transcribiendo audio...' y 'Procesando con IA — no cierres esta pagina...'. La IA transcribe el audio y sugiere que bloques llenar. Puedes **Grabar otra vez**.
- **Informacion del pago:** monto en USD y bolivares, metodo de pago y estado. Boton **Marcar pago como aprobado** (al aplicarlo se muestra como 'Pago aprobado'). El estado actual se indica como Pendiente o Aprobado.

**Sesion cubierta por paquete pagado (sesiones 2..N de un paquete):**
Las consultas 2, 3, N de un paquete no generan cobro propio — el paquete se cobro una sola vez en la primera sesion. Estas consultas muestran:
- **Badge 'Cubierta' (violeta):** el paquete YA fue pagado. No se muestra selector de metodo de pago ni monto para esta consulta.
- **Badge 'Cubierta - por cobrar' (ambar/amarillo):** el paquete aun tiene el pago pendiente. La consulta sigue cubierta pero el cobro del paquete todavia no fue aprobado.
En ambos casos la pantalla te dice de que paquete proviene, la sesion (ej. 'Sesion 2 de 3') y el monto del paquete completo.

**Boton 'Agregar productos o adicionales' (en consultas normales):**
En el panel de Pago del detalle de la consulta, entre 'Ingreso adicional' y 'Guardar pago'. Sirve para sumar productos del inventario o montos adicionales ANTES de aprobar el pago, asi ves cuanto tiene que pagar el paciente en total. Solo aparece mientras el pago esta Pendiente: una vez aprobado, el camino es 'Ingreso adicional', porque volver a aprobar recalcularia el total de algo ya cobrado. Si ya cargaste extras, el boton dice 'Editar productos y adicionales'.

**Boton 'Cobrar aparte' (en sesiones cubiertas):**
Aparece cuando la consulta esta cubierta por un paquete. Sirve para cobrar extras (productos del inventario u otros servicios adicionales) SIN tocar el paquete. Al pulsarlo abre un modal donde:
- Puedes agregar productos del inventario o items extra con su monto.
- Debes elegir un metodo de pago (obligatorio).
- No puedes confirmar con total $0 — debe haber al menos un item con monto mayor que cero.
Este cobro aparte queda registrado de forma independiente del paquete.

**Boton 'Cambiar servicio':**
Aparece en la consulta para corregir el servicio contratado (si el paciente eligio el plan equivocado al reservar). Reglas:
- Solo se ofrecen servicios con la **misma cantidad de sesiones** que el servicio actual. Cambiar entre paquetes de tamano distinto no esta permitido.
- El cambio arrastra todo el paquete y ajusta el monto del cobro. El estado del pago (aprobado o pendiente) se mantiene.
- El modal muestra el precio actual y el nuevo precio antes de confirmar.

**Boton 'Revisar historial':**
Aparece debajo del nombre del paciente en el panel lateral derecho de la consulta. Al pulsarlo abre un **panel deslizante desde la derecha** con el historial de consultas ANTERIORES del mismo paciente (no las futuras), sin sacarte de la consulta en curso. Cada consulta anterior aparece en su propia seccion con sus bloques de contenido clinico.
- **Paraclinico:** hay un bloque **Paraclinico** para registrar de forma estructurada los examenes/estudios solicitados o sus resultados; se puede incluir tanto en el documento generado como al compartir.
- **Generar Documento:** boton **Generar Documento** que abre un modal para producir un PDF branded (con tu logo/firma) de uno de **5 tipos**: **Receta**, **Paraclinicos**, **Historia clinica**, **Reposo** o **Informe**. El sistema **detecta automaticamente** cuales tienes disponibles segun el contenido de la consulta (por ejemplo, 'Historia clinica' se habilita si el paciente tiene historia; el 'Reposo' solo si tiene dias > 0). Es el mismo PDF que recibe el paciente al compartir.
- **Compartir documentos:** boton **Compartir** (abre el modal 'Compartir documentos'; ver flujo en la seccion 7).
- **Recetas (recipes):** con **Nueva receta** puedes agregar recetas. Por cada medicamento cargas: **medicamento**, **dosis**, **frecuencia**, **duracion**, **indicaciones** y la **Presentacion** del medicamento. La Presentacion es un selector con estas opciones: Tabletas, Capsulas, Gotas, Jarabe, Spray, Crema, Unguento, Ampolla/Inyeccion, Supositorio, Ovulo, Inhalador, Polvo, Solucion, Parche u 'Otro'.
  - **PDF del recipe:** el formato del PDF depende de la opcion configurada en Plantillas → Recipe. Si el especialista eligio el formato **Vertical** (por defecto) se generan dos hojas A4: la hoja 1 ('Recipe') lista el medicamento y la dosis; la hoja 2 ('Indicaciones') lista el medicamento, la dosis, las indicaciones, la frecuencia, la duracion y la presentacion. Si eligio el formato **Horizontal** se genera una hoja tamano carta apaisada dividida en dos mitades: izquierda = recipe, derecha = indicaciones. Este formato aplica al generar, descargar y compartir por enlace el recipe.
- **Reposo:** solo puedes **generar o compartir el reposo si tiene dias configurados (mayor que 0)**. Si el reposo tiene 0 dias, no se genera ni se comparte.
- **Acciones principales:** **Guardar consulta**, **Marcar como atendida** (completa la cita) y **No asistio**.

**Estados de la cita y transiciones permitidas:**
- **Agendada** puede pasar a: Confirmada, Cancelada, Atendida o No asistio.
- **Confirmada** puede pasar a: Atendida, No asistio o Cancelada.
- **Atendida**, **Cancelada** y **No asistio** son estados FINALES: no admiten ningun cambio posterior.
- Una cita con el pago ya aprobado NO se cancela — si el paciente necesita otro dia, se REAGENDA (el pago viaja con la nueva fecha, no se pierde).
- Los botones de accion se muestran u ocultan segun el estado actual para que no puedas elegir una transicion invalida.

### 6.6 Cobros — /doctor/cobros

Gestion de los pagos de tus consultas. (Requiere plan Base o Plus.)

- **Tabla de cobros:** Servicio, Paciente, Metodo de pago, Total USD y Total Bs (convertido con la tasa BCV), Estado del pago (Pendiente / Aprobado) y Fecha. Mientras carga la tasa muestra 'Cargando tasa BCV...'; si no hay tasa, 'Tasa no disponible'.
- Un cobro puede venir de una consulta o de un **presupuesto aceptado**. Los de presupuesto se reconocen porque su referencia es el numero del presupuesto (por ejemplo #PRE-0008) y la columna Servicio aparece con un guion: no salen de una consulta agendada. Al marcarlos como aprobados suman a tus ingresos igual que cualquier otro cobro.
- **Aprobar** un pago pendiente lo pasa a Aprobado de inmediato y sincroniza la consulta.
- **Detalle del cobro:** abre el detalle; puedes **Anadir al cobro** lineas de servicio. Si se subio comprobante se muestra; si no, 'Sin comprobante adjunto'.
- **Exportar** la informacion.
- Estados de pago: solo existen **Pendiente** y **Aprobado**. No existe 'rechazado' ni 'cancelado'; un pago simplemente sigue pendiente hasta que lo apruebas.

**Bolivares congelados en cobros:**
- Los cobros que ya estan **Aprobados** muestran el monto en bolivares del DIA en que se aprobaron (tasa congelada). No se recalculan aunque la tasa BCV haya cambiado despues.
- Los cobros que siguen **Pendientes** muestran el monto en bolivares calculado con la tasa BCV de HOY, que puede variar cada dia.
- Esto es intencional: garantiza que el historial de ingresos aprobados refleje exactamente lo que entraste ese dia.

### 6.7 Finanzas — /doctor/finances

Resumen financiero mensual. (Requiere plan Base o Plus.)

- **Selector de mes.**
- **Pestanas:** Resumen e Ingresos (y las demas vistas de finanzas).
- **Tarjetas:** Ingresos (Pagos aprobados), Gastos (Gastos del consultorio) y Balance (Ingresos menos Gastos; puede ser negativo). En USD y bolivares.
- **Grafico de barras de Ingresos vs Gastos:** en las pestanas **Resumen** e **Ingresos** hay un **grafico de barras** que compara Ingresos vs Gastos (es el mismo grafico que ves en Reporteria).
- **Registrar ingreso** y registrar gasto (categorias como Alquiler, Personal, Insumos, Servicios, Impuestos, Otros).
- Tabla de conceptos por fecha. El listado de ingresos/egresos **se actualiza automaticamente** al agregar, editar o eliminar un movimiento. Si no hay datos: 'No hay conceptos aun.'
- La conversion a bolivares usa la tasa USDT/BCV; si no esta configurada, puede mostrarse como no disponible.

### 6.8 Servicios — /doctor/services

Tus servicios y tarifas, que tambien aparecen en el booking publico. (Requiere plan Base o Plus.)

- **Filtros:** por tipo, por consultorio (Todos los consultorios) y por estado.
- **Crear servicio.** Campos: Nombre, Tipo (servicio individual o plan de paquete con varias sesiones), Precio en USD (o la opcion **Precio a consultar con el especialista**, si prefieres no publicar un monto), Duracion en minutos (lista con 15, 20, 30, 40, 45, 50, 60 y 90, o **Otro…** para escribir cualquier duracion), numero de sesiones (si es paquete), Consultorio asociado (o 'General (todos los consultorios)'), Descripcion (se muestra al paciente en el booking) y **Mostrar en link de booking** (si lo activas, el servicio es 'Visible en booking').
- **Editar**, **Activar/Desactivar** y **Eliminar** cada servicio.
- Si no tienes ninguno: 'No tienes servicios configurados'.
- Solo los servicios con 'Mostrar en booking' activo aparecen en tu pagina publica /book/tu-id.
- **Precio a consultar:** el servicio se muestra en tu pagina publica como **A consultar con el especialista** y el paciente reserva **sin pagar ni subir comprobante**. No se genera ningun cobro al reservar. Cuando atiendes al paciente, al aprobar el pago de la consulta te aparece el campo **Monto de la consulta (USD)**: escribe lo que cobraste y recien ahi el cobro aparece en Cobros y en Finanzas.
- **Sin cuentas de pago cargadas:** si no configuraste ningun metodo de pago (Pago Movil, Zelle, etc.), tu pagina publica tampoco le pide pago al paciente al reservar; el cobro queda **Pendiente** con el precio del servicio, para que lo registres cuando te paguen.
- **Pagar despues:** en tu pagina publica, el paciente puede pulsar **Pagar despues** en el paso de pago sin elegir un medio: la cita queda reservada con el pago **Pendiente** y tu acuerdas con el como cobrar.

### 6.9 Consultorios — /doctor/offices

Gestiona tus sedes y horarios de atencion.

- **Crear consultorio.** Campos: Nombre (ejemplo: Consultorio Centro), Direccion, Ciudad, Telefono, **Enlace de ubicacion (Google Maps)** (opcional), **Modalidad** (Presencial, Online o Ambas), **Duracion del slot** en minutos (por defecto 30; elige de la lista o **Otro…** para escribir entre 5 y 240), **Buffer** entre citas en minutos (por defecto 10; con **Otro…** puedes poner de 0 a 120), y los **Horarios por dia** (Lunes a Domingo): para cada dia activas si trabajas y defines hora de inicio y fin.
- **Enlace de ubicacion (Google Maps):** es un campo opcional. Si lo completas, ese enlace se envia al paciente en el **correo de confirmacion de la cita**, para que abra la ubicacion del consultorio directamente en su mapa.
- **Editar**, **Activar/Desactivar** y **Eliminar** cada consultorio.
- Si no tienes ninguno: 'No tienes consultorios registrados'. Si un consultorio no tiene horario: 'Sin horarios configurados'.
- Los horarios y la modalidad de los consultorios activos son los que generan los slots disponibles en tu agenda y en el booking. La zona horaria es la de Venezuela (America/Caracas).

### 6.10 Plantillas — /doctor/templates

Aqui configuras la identidad de tus documentos PDF (informe, receta, reposo, etc.): **logo** del consultorio, **firma**, **matricula/licencia**, tipografia y color. La firma la puedes **subir como imagen** (PNG con fondo transparente) o **dibujarla** en pantalla con el boton **Dibujar**. Una vez configurados, el **logo, la firma y la matricula aparecen automaticamente en todos los PDF** que genera la plataforma (informes, recetas, reposo, prescripciones). La generacion de PDF ya esta operativa. Consejo: en el Inicio veras una tarjeta que te invita a configurar tus plantillas mientras no hayas subido logo y firma.

**Formato del recipe (solo en la pestana Recipe):** cuando tienes seleccionada la pestana **Recipe**, aparece la seccion **Formato del recipe** con dos opciones:
- **Vertical · 2 hojas A4** (opcion por defecto): genera dos hojas A4 en vertical, igual que siempre. La hoja 1 es el recipe (medicamento + dosis) y la hoja 2 son las indicaciones (medicamento + dosis + frecuencia + duracion + presentacion + indicaciones).
- **Horizontal · carta apaisada**: genera una sola hoja tamano carta en horizontal, dividida por una linea punteada vertical. La mitad izquierda es el recipe y la mitad derecha son las indicaciones. Cada mitad lleva el encabezado, los datos del paciente, la fecha, el codigo y la firma del especialista, de modo que la hoja se puede cortar y cada mitad es un documento independiente. Si hay mas de 7 medicamentos se generan hojas adicionales con el mismo formato. Guarda la plantilla para aplicar el cambio.

### 6.11 Recordatorios — /doctor/reminders

Recordatorios a pacientes. (Requiere plan Base o Plus.)

- **Envio manual:** seleccionas citas proximas y tocas **'Enviar recordatorio'** por WhatsApp (se abre tu WhatsApp con el mensaje listo para enviarlo desde tu numero) o por correo.
- **Vista previa de los mensajes automaticos** de WhatsApp (no editables).
- **Interruptor 'Recordatorios automaticos'** (arriba en la pantalla): encendido por defecto. Si lo apagas, tus pacientes dejan de recibir los recordatorios automaticos por WhatsApp y por correo; puedes seguir enviandolos a mano. No hay opciones para elegir canal, tiempos de aviso ni horas de silencio.
- El correo de recordatorio que envias al paciente muestra su **codigo de consulta** (el mismo DLT-… que ve en sus documentos).
- **Los recordatorios automaticos ya estan activos:** el sistema envia por email de forma automatica el recordatorio de **24 horas antes** y el de **1 hora antes** de cada cita, sin que tengas que hacer nada. El recordatorio de 24 horas incluye un **enlace para que el paciente confirme la cita** por si mismo (confirmacion por token); al confirmar, la cita pasa a Confirmada. Ademas puedes enviar un recordatorio manual desde la cita. Si conectas Google Calendar, este envia su propio recordatorio 30 minutos antes.

**Recordatorios por WhatsApp:**
- El sistema envia automaticamente mensajes de WhatsApp al telefono del paciente: uno **24 horas antes** y otro **3 horas antes** de la cita. No necesitas activar nada; solo se detienen si apagas el interruptor 'Recordatorios automaticos'.
- El mensaje de 24 horas (cuando la cita no esta pagada) incluye **tres botones**: 'Confirmar', 'Reagendar' y 'Cancelar'. El paciente puede tocar uno directamente desde WhatsApp sin entrar a ningun portal.
- El mensaje de 24 horas (cuando la cita ya esta pagada) trae solo 'Confirmar' y 'Reagendar': una cita pagada no se puede cancelar desde WhatsApp.
- El mensaje de 3 horas es un aviso del dia sin botones de accion.
- **Boton Confirmar:** NO cambia el estado de la cita; deja registrado que el paciente confirmo su asistencia (marca verde en tu agenda) y le responde "¡Gracias…! Tu asistencia quedo confirmada para el (fecha) a las (hora)". Si ya habia confirmado, le responde que ya tenemos su confirmacion. Recibes un aviso en la campana.
- **Boton Reagendar:** le responde al paciente con un enlace a tu pagina de reservas que mueve **la misma cita** (no crea otra): elige un nuevo dia y hora dentro de tus horarios disponibles y pulsa "Mover mi cita…". La fecha de la consulta se actualiza sola y recibes un aviso en la campana. Al reagendar se borra la confirmacion anterior (la marca verde desaparece hasta que vuelva a confirmar). El enlace deja de servir cuando la hora de la cita ya paso.
- **Boton Cancelar:** cancela la cita, te avisa en la campana y le responde al paciente con el enlace de tu pagina de reservas por si quiere agendar una nueva. Si la cita ya esta pagada no se cancela: el paciente recibe el enlace para reagendarla.
- Los botones siguen visibles en WhatsApp despues de usarlos (es como funciona WhatsApp); si el paciente toca otro despues, el sistema aplica la accion que corresponda.
- **Para todos los pacientes:** el recordatorio por WhatsApp no es opcional para el paciente: lo recibe todo paciente con telefono cargado en la cita (no hay casilla para desactivarlo en la reserva).
- El limite diario es de 240 destinatarios unicos por dia (limite de la API de Meta TIER_250). Si la agenda tiene mas citas, el sistema omite las que superen el tope y las envía por email normalmente.
- **Indicador 'Paciente confirmo por WhatsApp':** cuando el paciente toca el boton Confirmar del mensaje de WhatsApp, su cita queda marcada con una **marca verde de verificacion** (icono de cheque verde) visible en las tarjetas de tu agenda (vistas mes, semana y dia) y en la lista de citas pendientes. Al abrir el detalle de la cita tambien aparece la fecha y hora exactas en que el paciente confirmo. Este indicador es de solo lectura; no es necesario que hagas nada.

### 6.12 Configuracion / Perfil — /doctor/settings

Perfil, metodos de pago, notificaciones y mas. Incluye:

- **Perfil:** Nombre, Email (no editable, viene del login), Cedula (no editable, del onboarding), Especialidad (no editable), Titulo profesional, **N.º MPPS** (opcional, se usa para verificar tu registro profesional), Telefono, Ciudad, Estado, **Consultas online** (activar/desactivar) y **Foto de perfil**. Si registras tu **fecha de nacimiento**, esta debe corresponder a una persona de **18 anios o mas** (no se aceptan menores de edad como especialista) y no puede ser una fecha futura.
- **Metodos de pago:** agregar/editar/eliminar (Pago Movil, Transferencia, Zelle, Binance, Efectivo, Punto de venta), con sus datos. Cada metodo/opcion de pago es **colapsable** (se expande o contrae para ordenar la vista). Tambien puedes configurar seguros. **La tasa de cambio ahora vive DENTRO de esta seccion de Metodos de pago** (ya no es una pantalla aparte): eliges la tasa con la que cobras en bolivares entre **BCV USD**, **BCV EUR** o una **tasa personalizada** que tu defines.
- **Tu link publico de booking** (solo si tu plan habilita booking): muestra tu enlace publico, un boton **Copiar**, el **Codigo QR de tu link** (descargable como PNG con el boton bajo el codigo) y **Ver mi pagina** para previsualizar como lo ve el paciente. Tambien una descripcion de perfil que se muestra en tu pagina publica. Nota: 'El booking (link publico + QR) se habilita por plan.'
- **Compartir por WhatsApp:** mensaje de WhatsApp/Correo configurable (con emojis), para enviar tu link a tus contactos. La integracion plena con WhatsApp Business API esta en desarrollo.
- **Google Calendar:** boton **Conectar Google Calendar y Meet** (inicia el permiso de Google). Una vez conectado, se muestra la cuenta conectada y el boton **Desconectar**. Si lo conectas, tus citas online crean automaticamente un evento con link de Google Meet y un recordatorio 30 minutos antes. Si NO lo conectas, se usa una videollamada alternativa (Jitsi) y un correo. Si hay un problema: 'Error al conectar Google'.
- **Tasa de cambio:** la configuras DENTRO de **Metodos de pago** (BCV USD, BCV EUR o una tasa personalizada). Es la tasa con la que se convierten los montos a bolivares para cobrar. Ya NO es una pantalla/seccion aparte.
- **Dar de baja mi cuenta:** al final de la pagina de Configuracion (y tambien al final de /doctor/upgrade) hay una tarjeta **'Dar de baja mi cuenta'**. Esta es una DESACTIVACION, no un borrado: tus pacientes, consultas e historia clinica quedan guardados. Al confirmar, tu enlace publico deja de aceptar reservas y pierdes el acceso al portal. Para reactivarla debes contactar al soporte de Delta Salud. Restricciones: el backend rechaza la baja si tienes citas agendadas a futuro (te dice cuantas son). Confirmacion: debes escribir exactamente 'DAR DE BAJA' para habilitar el boton. Si tienes un plan pagado vigente, la baja queda PROGRAMADA para el final de ese periodo (conservas el acceso completo hasta entonces); si no, la cuenta se desactiva de inmediato y se cierra tu sesion.

### 6.13 Bloques de consulta — /doctor/settings/consultation-blocks

**Como se llega:** desde **Plantillas**, con el boton **'Ir a Bloques de consulta'** del aviso amarillo de arriba (no esta dentro de Configuracion). Aqui defines los bloques que apareceran al registrar una consulta. Puedes crear, editar, ordenar y eliminar bloques (por ejemplo Motivo de consulta, Diagnostico, Evaluacion actual, Plan de tratamiento). Cada bloque es un campo de texto que luego rellenas en el detalle de la consulta. Debes tener al menos un bloque y todos deben tener nombre.

**Reordenar bloques (incluidos los fijos):** con las flechas **arriba/abajo (↑↓)** puedes reordenar **TODOS los bloques, incluidos los bloques fijos**. El orden que definas aqui es exactamente el orden en que apareceran las secciones dentro del **informe** de la consulta.

**Nota sobre 'Evaluacion actual':** el bloque que antes se llamaba 'Indicaciones' ahora se llama **'Evaluacion actual'** y su contenido se **integra al informe** (ya no produce un documento separado).

### 6.14 Otras pantallas

- **Sugerencias** — /doctor/suggestions: envia comentarios o ideas al equipo Delta y ve el historial con el estado (Nuevo, En progreso, Resuelto, Rechazado) y la respuesta del administrador.
- **Historia clinica (EHR)** — /doctor/ehr: diagnosticos y planes de tratamiento cifrados por paciente.
- **Facturacion** — /doctor/billing: documentos fiscales (factura, recibo, comprobante) con IVA e IGTF.
- **Reportes** — /doctor/reports: tabla de tus consultas con filtro de fechas y boton **Exportar a CSV** (incluye la columna Estado). La tarjeta **Ingresos** suma los montos de las consultas del rango y **no cuenta las citas canceladas**: en la tabla aparecen con el monto tachado y la etiqueta 'Cancelada'. La **Tasa de no-show** es el porcentaje de citas marcadas **No asistio** sobre las ya resueltas (Atendidas + No asistio); las canceladas y las que todavia no ocurren no cuentan.
- **Mensajes** — /doctor/messages: funcion complementaria, en desarrollo.
- **CRM** — /doctor/crm: gestion de prospectos (leads) que aun no son pacientes.

### 6.15 Inventario — /doctor/inventory

(Requiere plan con modulo 'inventory' habilitado; si no, aparece con candado en el menu.)

Tu catalogo de productos vendibles (cremas, lentes, suplementos, insumos, etc.) con control de stock.

**Pantalla principal (lista de productos):**
- Busqueda por nombre o proveedor.
- Cada producto muestra nombre, descripcion, proveedor, precio de venta (en USD o Bs), stock actual y si tiene alerta de stock bajo.
- **Alerta de stock bajo:** si el stock actual es menor o igual al umbral configurado, aparece un aviso visual.
- Boton **Nuevo producto** para agregar.
- Por producto: editar, ver movimientos y desactivar (borrado suave — el producto queda inactivo pero no se elimina).

**Campos al crear o editar un producto:**
- Nombre (obligatorio), Descripcion, Proveedor, Foto (imagen opcional), Precio de venta y su moneda (USD o Bs), Cantidad en stock inicial, Umbral de stock bajo (opcional — cuando el stock llega a este numero o menos, aparece la alerta).

**Movimientos de stock:**
- Desde el detalle de un producto puedes ver su historial de movimientos (entradas, salidas, ajustes).
- Tipos de movimiento: Compra (entrada), Ajuste manual y Perdida (salida manual). Las ventas se registran automaticamente cuando se aprueba una consulta que incluyo ese producto como extra.
- Puedes revertir un movimiento manual (no los de venta).
- **Compra masiva:** boton para registrar la entrada de varios productos en una sola operacion.

**Venta de productos en una consulta:**
Desde el detalle de la consulta, al usar **Cobrar aparte**, puedes agregar productos del inventario. Al aprobar ese cobro, el sistema descuenta automaticamente la cantidad del stock del producto y registra el movimiento de venta.

### 6.16 Presupuestos — /doctor/quotes y /doctor/quotes/[id]

(Requiere plan con modulo 'quotes' habilitado; si no, aparece con candado en el menu.)

Crea y envia cotizaciones a tus pacientes o prospectos (leads del CRM).

**Lista de presupuestos (/doctor/quotes):**
- Muestra todos tus presupuestos con numero, destinatario, total en USD, estado y fecha.
- Filtros por estado y por nombre del producto/servicio.
- Boton **Nuevo presupuesto** para crear uno.
- Al tocar una fila abre el detalle del presupuesto.

**Estados de un presupuesto:**
- **Borrador:** recien creado, aun no enviado. Puedes editarlo y eliminarlo.
- **Enviado:** ya lo enviaste al paciente. Solo puedes cambiar su estado (a Aceptado, Rechazado o Vencido). No se puede editar.
- **Aceptado:** el destinatario acepto la cotizacion desde el enlace publico. Al aceptarse se genera automaticamente un COBRO PENDIENTE en Finanzas > Cobros, con el numero del presupuesto como referencia. ACEPTAR NO ES PAGAR: el cobro queda pendiente hasta que tu lo marques como aprobado cuando el paciente abone. Recien ahi suma a tus ingresos.
- **Rechazado:** el destinatario rechazo la cotizacion.
- **Vencido:** paso la fecha de validez sin que se aceptara. Un presupuesto vencido NO es un callejon sin salida: puedes pulsar **Editar**, cambiarle la fecha de vigencia y volver a **Enviar**. Se genera un enlace nuevo.

**Crear un presupuesto (Borrador):**
- Elige el destinatario: un paciente existente o un prospecto (lead) del CRM.
- Agrega items: cada item tiene nombre, cantidad, precio unitario y monto total (calculado).
- Descuento opcional: por monto fijo en USD o por porcentaje del subtotal.
- El total y el descuento los calcula el backend — no los puedes manipular manualmente.
- Fecha de validez ('Valido hasta'): opcional. Si la configuras, el presupuesto vence automaticamente al final de ese dia (hora Venezuela).
- Notas internas: visibles en el PDF.
- Al elegir un servicio o producto del catalogo, el primero REEMPLAZA la fila vacia inicial; del segundo en adelante se van agregando.
- Abajo tienes dos botones: **Crear presupuesto** deja el borrador para revisarlo despues, y **Crear y enviar** lo crea y lo manda en un solo paso, sin tener que abrir el detalle.
- El modal NO se cierra si tocas fuera: se cierra con Cancelar o con la X, para que no pierdas lo que cargaste.

**Enviar un presupuesto:**
Si la fecha de vigencia ya paso, el sistema NO deja enviarlo y te avisa: "La fecha de vigencia ya vencio. Actualiza la fecha de vigencia del presupuesto para poder enviarlo." Es a proposito: con la vigencia vencida el enlace le llegaria al paciente ya muerto.
Al pulsar **Enviar**, el sistema:
1. Congela la tasa BCV del momento y calcula el total en bolivares. Esos bolivares ya NO se recalculan despues aunque la tasa cambie: el PDF siempre muestra los bolivares de cuando se envio.
2. Crea un enlace publico y lo muestra junto a la URL copiable.
3. Envia por correo al destinatario (si tiene email registrado) con el enlace para ver y responder el presupuesto.
Una vez enviado, el presupuesto pasa a estado 'Enviado' y ya no se puede editar.

**Enlace publico del presupuesto:**
El destinatario puede abrir el presupuesto sin login, ver el PDF y elegir Aceptar o Rechazar. Al aceptar o rechazar, el estado cambia automaticamente. Aceptar NO genera un pago automatico.

**Recordatorio de vencimiento:**
El sistema envia automaticamente un correo de aviso cuando el presupuesto esta proximo a vencer (en la ventana configurada). Solo se envia una vez por presupuesto.

### 6.17 Consultas por agendar (preconsultas) — /doctor/pending-consultations

Siempre visible en el menu, sin candado de plan.

Son las sesiones 2..N de un paquete de varias consultas que el paciente ya pago pero que todavia no tienen fecha asignada.

**Como se crean:**
Al reservar o crear una consulta para un plan de paquete (ej. 3 sesiones), la primera sesion se agenda normalmente. Las sesiones restantes se generan automaticamente como 'consultas por agendar'. Si la generacion falla, NO se recuperan solas — el sistema no las recrea; en ese caso el especialista debe crearlas manualmente desde esta pantalla.

**Pantalla:**
- Lista de preconsultas con: nombre del paciente, plan (nombre del paquete), numero de sesion, estado, fecha de vencimiento y botones de accion.
- Filtros por estado.
- Cada fila muestra cuantos dias quedan para que venza (si tiene fecha limite).

**Estados de una preconsulta:**
- **Por agendar (pending_scheduling):** lista para agendarse; el especialista puede seleccionar fecha y datos.
- **Agendada (scheduled):** ya tiene cita asignada. Aparece tambien en la Agenda.
- **Completada (completed):** la cita asociada se marco como Atendida.
- **Vencida (expired):** paso la fecha limite sin que se agendara.
- **Cancelada (cancelled):** se cancelo manualmente.

**Acciones:**
- **Agendar** (solo desde estado 'por agendar'): abre un modal donde eliges fecha y hora, consultorio y modalidad. Al confirmar se crea la cita.
- **Cancelar** (solo desde estado 'por agendar'): cancela la preconsulta. Confirmacion requerida.

**Recordatorios:**
El sistema envia recordatorios automaticos al paciente cuando una preconsulta sigue sin agendarse.

### 6.18 Solicitudes al paciente — /doctor/patient-requests

Siempre visible en el menu (bajo 'Solicitudes'), sin candado de plan. Tambien accesible desde la ficha del paciente mediante el boton 'Solicitar documentos al paciente'.

Permite pedirle al paciente que suba documentos (examenes, resultados, comprobantes) o que escriba una respuesta, sin que el paciente necesite entrar al portal.

**Como funciona:**
1. Desde /doctor/patient-requests (o desde la ficha del paciente), pulsa **Nueva solicitud**.
2. Elige el paciente (debe tener email registrado).
3. Escribe un **Titulo** (obligatorio) y una **Descripcion** opcional.
4. Al crear, el sistema genera automaticamente un enlace unico y envia por correo al paciente un **codigo de 6 digitos** para acceder.

**El paciente abre el enlace:**
- Ingresa el codigo de 6 digitos y su cedula.
- Ve el titulo y la descripcion de lo que le pides.
- Puede subir archivos (jpg, png, webp, pdf; maximo 10 MB por archivo) y/o escribir un texto de respuesta.
- Cuando termina, pulsa **Enviar respuesta**, que marca la solicitud como 'Respondida'.

**Estados de una solicitud:**
- **Pendiente:** el paciente aun no respondio.
- **Respondida (fulfilled):** el paciente envio su respuesta o subio archivos.
- **Revocada:** ya no esta activa.

**Seguridad:**
- Si el paciente falla el codigo 10 veces acumuladas, el enlace se bloquea permanentemente. El especialista debe crear una nueva solicitud.
- El paciente puede pedir un nuevo codigo si no lo recibio (hay un cooldown de 60 segundos entre solicitudes de codigo).

---

### 6.19 Plantillas de contenido — Plantillas → pestana Mis plantillas (/doctor/templates)

Disponible en planes **Delta Base y Delta Plus** (y durante el periodo de prueba). Se entra por el menu **Plantillas** (/doctor/templates) y luego la pestana **Mis plantillas**. No tiene una pantalla propia en el menu.

Permite guardar estructuras reutilizables para cuatro tipos de documento: **Recipe medico** (receta), **Paraclínicos** (examenes solicitados), **Reposo medico** y **Presupuesto**. Son privadas: solo las ve el especialista que las creo.

**Tipos de plantilla:**
- **Recipe:** lista de medicamentos con nombre, dosis, frecuencia y duracion.
- **Paraclínicos:** lista de examenes con nombre y descripcion opcional.
- **Reposo:** diagnostico, numero de dias y observaciones (sin fechas — las fechas se ponen al emitir el documento real).
- **Presupuesto:** lista de items con descripcion, cantidad y precio unitario (en USD). Cuando usas una plantilla de presupuesto para crear un presupuesto, los precios que se copian son los de la plantilla en ese momento — no se actualizan solos si cambias la plantilla despues.

**Crear una plantilla:**
1. En Plantillas → pestana **Mis plantillas**, pulsa **Nueva plantilla**.
2. Elige el tipo, escribe el nombre y completa los campos del contenido.
3. Guarda. La plantilla queda disponible para usar en cualquier documento del mismo tipo.

**Usar una plantilla:**
Al crear un recipe, orden de paraclínicos, reposo o presupuesto, el formulario ofrece el boton **Usar plantilla**. Al pulsarlo, se muestra la lista de tus plantillas del mismo tipo. Al seleccionar una, el sistema copia el contenido en el formulario. Si el formulario ya tenia contenido, el sistema te pregunta si deseas **Agregar** el contenido de la plantilla al que ya tenias o **Reemplazarlo** (en el reposo solo se puede reemplazar). En el recipe de una consulta, al aplicar la plantilla se abre la ventana **Editar recipe** con los medicamentos cargados: revisalos y pulsa **Guardar receta**. Hasta que no guardes la receta, los medicamentos no quedan registrados ni salen en la hoja de Indicaciones del documento.

**Editar o eliminar plantillas:**
Desde la lista de plantillas pulsa el icono de lapiz (editar) o de papelera (eliminar). La eliminacion es definitiva y no afecta documentos ya emitidos que usaron esa plantilla.

---

### 6.20 Recipes y paraclínicos sin consulta — /doctor/standalone-documents

Disponible en planes **Delta Base y Delta Plus** (y durante el periodo de prueba). Acceso desde el boton **Crear** en la pantalla **Inicio** o desde el menu **Consultorio** → **Recipes y paraclínicos**. Tambien visible en la ficha del paciente en la pestana **Recipes y paraclínicos**.

Permite emitir un recipe, una orden de paraclínicos o un reposo medico **sin necesidad de tener una consulta abierta**. Util para pacientes de seguimiento o cuando el documento se extiende fuera de una cita.

**Tipos de documento:**
- **Recipe medico (REC):** receta con lista de medicamentos.
- **Paraclínicos (PAR):** solicitud de examenes.
- **Reposo medico (REP):** certificado de reposo con diagnostico, fechas y dias de reposo.

**Estados de un documento:**
- **Borrador (draft):** recien creado, todavia editable. No tiene codigo asignado.
- **Emitido (issued):** firmado y sellado con un codigo unico (ej. REC-202610-0001). **Un documento emitido NO se puede editar** — solo se puede anular.
- **Anulado (voided):** fue invalidado despues de emitirse. Queda en el historial pero sin efecto clinico. Se puede indicar un motivo de anulacion.

**Crear un documento:**
1. Pulsa **Nuevo recipe** (o **Nueva orden** / **Nuevo reposo**), elige el paciente y completa el contenido.
2. Guarda como borrador con **Guardar**.
3. Cuando este listo, pulsa **Emitir**: el sistema asigna un codigo y cambia el estado a Emitido.
4. Opcionalmente pulsa **Crear y emitir** para hacer los dos pasos a la vez.

**Codigos de documento:**
Cada documento emitido recibe un codigo con formato TIPO-AAAAMM-NNNN (ej. REC-202610-0001). El numero es secuencial por tipo y por mes, dentro de tu cuenta. Los codigos son utiles para referencia y para verificar la autenticidad del documento.

**Anular un documento emitido:**
Abre el documento y pulsa **Anular documento**. Puedes escribir un motivo opcional. La anulacion es definitiva y no se puede deshacer.

### 6.21 Documentos frecuentes — biblioteca de archivos para adjuntar al compartir

Disponible para todos los especialistas. Acceso desde **Plantillas** (/doctor/templates) → pestana **Documentos frecuentes** (o desde el modal de compartir → seccion Adjuntos).

Permite subir archivos (PDF, imagen JPEG/PNG/WEBP) una sola vez y tenerlos disponibles para adjuntarlos a cualquier enlace de compartir sin necesidad de volver a subirlos. Util para indicaciones generales, tablas de alimentacion, instrucciones de preoperatorio, consentimientos, etc.

**Cargar un documento a la biblioteca:**
1. Pulsa **Subir documento** (o el boton equivalente en la interfaz).
2. Elige el archivo desde tu dispositivo (PDF o imagen; maximo el tamano permitido).
3. Escribe un nombre para el documento (hasta 120 caracteres).
4. Pulsa **Guardar**. El archivo queda disponible en tu biblioteca.

**Limites:**
- Maximo **50 archivos activos** en la biblioteca por especialista.
- Tipos permitidos: PDF (application/pdf), JPEG, PNG, WEBP.

**Renombrar o eliminar:**
En la lista de la biblioteca, usa el icono de edicion para cambiar el nombre o el icono de papelera para eliminar el archivo. La eliminacion es definitiva para la biblioteca, aunque no afecta los enlaces ya compartidos que incluian ese archivo.

**Adjuntar a un enlace de compartir:**
Al compartir documentos desde una consulta (boton **Compartir**), en el modal encontraras una seccion para adjuntar archivos. Puedes:
- **Elegir de la biblioteca** — selecciona los archivos que ya subiste a Documentos frecuentes.
- **Adjuntar archivo nuevo** — sube un archivo puntual sin guardarlo en la biblioteca.

Puedes compartir un enlace con **solo adjuntos** (sin seleccionar tipos de documento clinico) o combinar documentos clinicos con adjuntos. El paciente descarga cada adjunto por separado como archivo individual (no se mezclan en el PDF). Limite: 10 adjuntos por enlace.

---

## 7. Flujos completos paso a paso

### 7.1 Crear / agendar una cita (a traves del flujo de Nueva consulta)

En Delta no existe un boton 'Crear Cita' aparte: la cita se agenda como parte del flujo de **Nueva consulta** (un modal tipo acordeon, igual que el booking publico). El boton se llama **Crear Consulta** en Inicio y **Nueva consulta** en Agenda.

1. Desde **Inicio** pulsa **Crear Consulta**, o entra a **Agenda** y pulsa **Nueva consulta**.
2. Selecciona el **paciente** (busca o crea uno nuevo).
   - **Aviso de sesiones pagadas sin usar:** si ese paciente compro un paquete y le quedan sesiones
     sin agendar, arriba del acordeon aparece un recuadro ambar que dice cuantas le quedan (ej.
     'Paquete de 3 sesiones: 2 de 3 sin agendar'). NO te bloquea. Te esta avisando que, si esta
     consulta es una de esas sesiones, la agendes desde **Consultas por agendar** en vez de crear
     una cita nueva: creando una cita nueva se le vuelve a cobrar el paquete completo. Si le estas
     vendiendo otro servicio distinto, segui normal.
3. Selecciona la **fecha** y la **hora** entre los slots disponibles. Para el dia de **hoy** NO puedes elegir **horas que ya pasaron**: solo se ofrecen horarios futuros.
4. Selecciona el **consultorio y la modalidad** (presencial u online).
5. Indica el **motivo** y el **plan de consulta** (tarifa) y, si aplica, el metodo de pago.
6. Pulsa **Crear consulta**. La cita queda en estado **Agendada**.
7. Despues, desde Agenda o Inicio, abre la cita y pulsa **Confirmar cita**. Cuando llega la hora, puedes marcarla **Atendida** o **No asistio** desde el mismo detalle de la cita o desde la consulta (**Ir a consulta**).

Si conectaste Google Calendar y la cita es online, se crea automaticamente el evento con link de Google Meet.

### 7.2 Registrar una consulta con bloques dinamicos

1. Abre la consulta desde la cita: en **Agenda** pulsa la cita y luego **Ir a consulta**; o crea una desde **Pacientes** (**Nueva consulta**) o desde **Consultas** (**Nueva consulta**).
2. Se abre el detalle con tus **bloques dinamicos** (los que configuraste en Bloques de consulta).
3. Escribe el contenido en cada bloque (Motivo, Diagnostico, Tratamiento, etc.).
4. Si tienes plan Plus, usa **Mejorar con IA** para pulir la redaccion de un bloque, o **Grabar la consulta** para transcribir audio.
5. Agrega **recetas (recipes)** si corresponde: por cada medicamento indica medicamento, dosis, frecuencia, duracion, indicaciones y **Presentacion** (Tabletas, Capsulas, Gotas, Jarabe, Spray, Crema, Unguento, Ampolla/Inyeccion, Supositorio, Ovulo, Inhalador, Polvo, Solucion, Parche u 'Otro'). El recipe se genera como un **PDF de 2 hojas** (hoja 1 'Recipe' con medicamento+dosis; hoja 2 'Indicaciones' con medicamento+dosis+indicaciones+frecuencia+duracion+presentacion), tanto al generar como al descargar y al compartir por enlace.
6. Pulsa **Guardar**. Para cerrar la cita, **Marcar como atendida**.

### 7.3 Usar la IA (solo plan Delta Plus)

- **Mejorar bloque (Mejorar con IA):** dentro de un bloque, pulsa el boton; la IA reescribe/mejora el texto. Puedes **Copiar texto** o aplicarlo.
- **Resumir informe (Resumen del informe):** genera un resumen del contenido clinico.
- **Resumen de historial (Resumir historial del paciente / Historial del paciente):** trae contexto de consultas anteriores del mismo paciente.
- **Transcripcion de audio (Grabar la consulta):** graba durante la consulta; al detener, la IA transcribe y sugiere que bloques llenar. Mientras procesa muestra 'Transcribiendo audio...' y 'Procesando con IA — no cierres esta pagina...'. Puedes **Grabar otra vez**.

Si ves estos botones desactivados o ausentes, es porque tu plan no es Plus: mejora tu plan en /doctor/upgrade.

### 7.4 Compartir un documento con el paciente (enlace + codigo de 6 digitos + cedula, 48 horas)

1. En el detalle de la consulta pulsa el boton **Compartir**, que abre el modal 'Compartir documentos'.
2. En el modal, marca que **secciones/documentos** compartir (puedes elegir varios, de los mismos 5 tipos que en Generar Documento):
   - **Informe de la consulta** (diagnostico, motivo y notas clinicas).
   - **Receta** (medicamentos, dosis e indicaciones).
   - **Paraclinicos** (examenes/estudios).
   - **Reposo** (solo si tiene dias > 0).
   - **Historia clinica / EHR** (historial clinico electronico del paciente).
   - Debes seleccionar al menos una seccion **o agregar al menos un adjunto** (ver mas abajo). El PDF que descarga el paciente es el MISMO documento branded (con tu logo y firma) que generas tu.
3. Pulsa **Generar enlace y enviar**. Mientras procesa muestra 'Generando enlace...'.
4. El sistema:
   - Genera un **enlace de descarga** y un **codigo de acceso de 6 digitos**, ambos copiables (boton **Copiar**).
   - Envia automaticamente un email al paciente con el enlace y el codigo: 'Se envio un email al paciente con el enlace y el codigo.'
   - Muestra la fecha de vencimiento: el enlace vence en **48 horas**. Pasada esa fecha el paciente debe solicitar uno nuevo.
5. El paciente abre el enlace y, para descargar el PDF, debe ingresar el **codigo de 6 digitos** y su **cedula**. La cedula es tolerante al formato (V-12345678 equivale a 12345678 o E-12345678).

**Adjuntos al compartir (Documentos frecuentes):**
Dentro del mismo modal de compartir encontraras una seccion de adjuntos. Puedes:
- **Elegir de tu biblioteca** (Documentos frecuentes): selecciona los archivos que ya guardaste en tu biblioteca.
- **Adjuntar un archivo nuevo**: sube un archivo puntual para este envio en particular.
Los adjuntos NO se mezclan en el PDF — el paciente los descarga como archivos individuales desde el enlace. Limite: 10 adjuntos por enlace. Si solo quieres compartir adjuntos (sin documentos clinicos), deja las secciones sin marcar y agrega al menos un adjunto.

**Requisito:** el paciente DEBE tener cedula registrada. Si no la tiene, al compartir veras un error accionable indicando que la cedula del paciente es requerida para compartir; agrega la cedula en Pacientes y vuelve a intentar. Por seguridad, el codigo tiene un limite de 5 intentos.

### 7.5 Registrar un pago/cobro y un gasto

- **Cobro de una consulta:** en **Cobros** pulsa **Aprobar**, o dentro del detalle de la consulta pulsa **Marcar pago como aprobado**. El pago pasa de Pendiente a Aprobado y se cuenta como ingreso.
- **Registrar pago manual:** en Cobros puedes registrar un pago indicando paciente, monto (USD/Bs), metodo y referencia.
- **Registrar ingreso manual:** en **Finanzas**, boton **Registrar ingreso** (monto, descripcion, moneda).
- **Registrar gasto:** en **Inicio** (boton **Registrar gasto**) o en **Finanzas**: elige categoria (Alquiler, Personal, Insumos, Servicios, Impuestos, Otros), monto, moneda y nota.

### 7.6 Cobro / compartir por WhatsApp

En **Configuracion** tienes **Compartir por WhatsApp**: redactas un mensaje (con emojis si quieres) para enviar tu link de booking o de cobro a cualquier contacto. La integracion automatica con WhatsApp Business API esta en desarrollo; por ahora envias el mensaje manualmente.

### 7.7 Configurar consultorios (presencial/virtual, Google Calendar/Meet, fallback)

1. Entra a **Consultorios** y crea uno con su **Modalidad** (Presencial, Online o Ambas). Opcionalmente carga el **Enlace de ubicacion (Google Maps)**: si lo completas, ese enlace se incluye en el correo de confirmacion de la cita para que el paciente abra la ubicacion en su mapa.
2. Define **Duracion del slot** (ej. 30 min) y **Buffer** entre citas (ej. 10 min).
3. Activa los **dias** que atiendes y sus horas de inicio/fin.
4. Para videoconsultas: en **Configuracion**, conecta **Google Calendar y Meet** (opt-in). Con Google conectado, las citas online generan link de Meet y recordatorio de Google. Sin Google, el sistema usa una videollamada alternativa (Jitsi) y envia el link por correo. El paciente tambien puede anadir la cita a su calendario (se ofrece 'Anadir a Google Calendar' o un archivo .ics).

### 7.8 Bloqueos de disponibilidad y horizonte de semanas

En **Agenda**, abre la seccion **Disponibilidad** (subtitulo 'Bloqueos · Horizonte de booking'): en **Bloqueos de disponibilidad**, con **Agregar bloqueo** marcas ausencias (vacaciones, feriado, reunion) por rango de fechas — en esos dias no se agendan citas. El campo **Semanas visibles en el booking** define cuantas semanas hacia adelante pueden reservarte los pacientes (se guarda con su boton **Guardar**).

### 7.9 Generar el QR del link publico de booking

En **Configuracion**, seccion 'Tu link publico de booking': ahi esta el **Codigo QR de tu link**. Descargalo como PNG con el boton bajo el codigo, o **Copia** el enlace y usa **Ver mi pagina** para previsualizar. Esto solo esta disponible si tu plan habilita booking (Base o Plus).

### 7.10 Configurar servicios con descripcion

En **Servicios**, crea un servicio con Nombre, Precio USD, Duracion, Consultorio (o General) y una **Descripcion** (que vera el paciente en tu booking). Activa **Mostrar en link de booking** para que aparezca en tu pagina publica.

### 7.11 Gestionar el inventario de productos

1. Entra a **Inventario** y pulsa **Nuevo producto**.
2. Completa Nombre, Descripcion, Proveedor, Precio de venta y moneda (USD o Bs), Stock inicial y Umbral de stock bajo (opcional).
3. Guarda. El producto aparece en la lista.
4. Para entrar mas stock: abre el producto y pulsa **Registrar movimiento** (tipo 'Compra'). Para ajustar por perdida o diferencia de conteo, usa tipo 'Ajuste' o 'Perdida'.
5. Para agregar un producto a una consulta y cobrar su precio: dentro del detalle de la consulta, abre el panel de **Pago** y usa **Agregar productos o adicionales** (o **Cobrar aparte** si la sesion esta cubierta por un paquete), agrega el producto y confirma. El stock se descuenta al aprobar.

### 7.12 Crear y enviar un presupuesto

1. Ve a **Presupuestos** y pulsa **Nuevo presupuesto**.
2. Elige el destinatario (paciente existente o prospecto del CRM).
3. Agrega los items con nombre, cantidad y precio unitario.
4. Opcionalmente agrega un descuento (monto fijo o porcentaje) y una fecha de validez.
5. Guarda. El presupuesto queda en estado Borrador.
6. Cuando este listo, abre el detalle y pulsa **Enviar**. Se congelan los bolivares con la tasa del momento y se envia el correo al paciente.
7. El paciente abre el enlace, ve el PDF y puede Aceptar o Rechazar. Cuando acepta, el estado cambia a 'Aceptado'. Eso NO genera el pago: el especialista lo cobra por separado.

### 7.13 Agendar una sesion desde 'Consultas por agendar'

1. Ve a **Consultas por agendar** (/doctor/pending-consultations).
2. Localiza la preconsulta con estado 'Por agendar'.
3. Pulsa **Agendar** en esa fila.
4. En el modal elige la fecha y hora, el consultorio y la modalidad.
5. Confirma. La cita queda creada y vinculada al paquete del paciente.

### 7.14 Enviarle una solicitud de documentos al paciente

1. Ve a **Solicitudes** (/doctor/patient-requests) o abre la ficha del paciente y pulsa 'Solicitar documentos al paciente'.
2. Pulsa **Nueva solicitud**, elige el paciente (debe tener email), escribe el titulo y la descripcion.
3. Al crear, el sistema envia el correo con el codigo al paciente.
4. El paciente abre el enlace, ingresa su codigo y cedula, sube los archivos o escribe su respuesta y pulsa 'Enviar respuesta'.
5. En tu lista de solicitudes la fila pasa a estado 'Respondida' y puedes ver los archivos y el texto del paciente.

### 7.15 Dar de baja la cuenta

1. Ve a **Configuracion** (/doctor/settings) y baja hasta el final de la pagina, o ve a /doctor/upgrade (al pie de esa pagina).
2. En la tarjeta **'Dar de baja mi cuenta'**, pulsa el boton.
3. En el modal, escribe el motivo opcional, luego escribe exactamente 'DAR DE BAJA' en el campo de confirmacion.
4. El boton 'Confirmar baja' se activa. Al pulsar:
   - Si tienes citas futuras agendadas: el backend rechaza con un mensaje que dice cuantas citas tienes; debes cancelarlas o completarlas primero.
   - Si tienes plan pagado vigente: la baja queda programada — conservas el acceso hasta el final del periodo pagado.
   - Si no tienes plan vigente: la cuenta se desactiva de inmediato y se cierra tu sesion.
5. Para reactivar tu cuenta despues, contacta al soporte de Delta Salud.

---

## 8. Pagina publica de booking — /book/tu-id

Es la pagina donde tus pacientes reservan cita, sin necesidad de iniciar sesion (modo invitado). Es un formulario tipo acordeon con estos pasos:

1. **Tipo de consulta (plan):** el paciente elige el servicio/plan; si tiene un paquete prepagado activo, aparece como 'Paquete activo' y se marca como ya pagado.
2. **Consultorio:** si tienes varios, el paciente elige sede; si tienes uno solo, se selecciona automaticamente; si solo atiendes online, se indica 'Solo disponible por videoconsulta'.
3. **Fecha de la cita:** elige dia y hora entre los horarios disponibles. Los horarios bloqueados aparecen deshabilitados ('Horario bloqueado por el especialista').
4. **Modalidad:** Presencial o Videoconsulta (online).
5. **Datos del paciente y metodo de pago:** el paciente ingresa Nombre, email, telefono y **cedula** (obligatorios). Tambien hay un campo opcional **'¿Algo que tu especialista deba saber? (alergias, condiciones, medicamentos)'** donde el paciente puede escribir una nota de salud de hasta 500 caracteres. Si paga por un metodo que requiere comprobante, lo adjunta; con paquete prepagado se salta el pago.
6. **Confirmacion:** muestra un resumen y, al confirmar, un **Codigo de cita**, la fecha, el plan, la modalidad y, si es online, el link de videoconsulta. El paciente puede anadir la cita a su calendario.

Cuando el paciente completa el campo de salud opcional, esa nota se guarda en la cita y tambien se agrega automaticamente al campo **Alergias** de su ficha de paciente (con la indicacion 'indicado por el paciente al reservar el DD/MM/AAAA'). Si el campo ya contenia esa misma nota, no se duplica.

El mensaje final indica: 'El especialista confirmara tu cita y se pondra en contacto contigo.' Si tu mismo (como doctor) o un administrador abren su propia pagina, se muestra un banner de modo previsualizacion y no se generan citas reales.

---

## 9. Seguridad y reglas clinicas para el doctor

- **Solo ves tus datos:** todos tus pacientes, citas, consultas y finanzas son tuyos; el sistema valida que no accedas a datos de otro especialista.
- **Datos cifrados:** nombre, cedula, telefono, email de pacientes, asi como diagnosticos, tratamientos, historia clinica y recetas, se guardan cifrados.
- **Enmascarado en listas:** los datos sensibles pueden aparecer enmascarados en listados. Revelar el dato completo queda registrado en una auditoria de acceso.
- **Cedula obligatoria del paciente:** es requerida para crear/editar un paciente y para poder compartirle documentos.
- **Auditoria:** los cambios de estado de citas, los cambios de suscripcion, los accesos a datos de pacientes y los envios de email quedan registrados de forma inmutable. Los registros de email NO guardan datos personales (solo identificadores internos y el estado del envio).
- **Compartir documentos** usa doble factor: codigo de 6 digitos (vence en 48 horas, 5 intentos) mas la cedula del paciente.
- **No se registra informacion sensible del paciente** en los registros tecnicos del sistema.

---

## 10. Preguntas frecuentes (FAQ)

**Por que veo un candado en un modulo del menu?**
Porque tu plan actual no incluye esa funcion. Pulsa el item con candado o el boton **Mejorar** del pie del menu para ir a /doctor/upgrade y subir de plan (Base o Plus). Por ejemplo, Agenda, Cobros, Finanzas, Servicios y Recordatorios requieren Base o Plus; la IA requiere Plus.

**Donde subo de plan y como pago?**
En /doctor/upgrade. Eliges el plan y el ciclo de pago, realizas el pago por transferencia o Pago Movil, envias el comprobante y el equipo Delta activa tu plan en minutos tras aprobarlo. Es un proceso manual.

**Vencio mi plan, perdi mis datos?**
No. Si tu suscripcion vence, tu cuenta baja a Delta Free al iniciar sesion (downgrade perezoso), pero todos tus datos siguen guardados. Al pagar de nuevo recuperas el acceso a los modulos.

**Como agrego un paciente?**
En **Pacientes** pulsa **Nuevo paciente** (o **Crear Paciente** desde Inicio). La cedula es obligatoria.

**Como comparto un informe o receta con mi paciente?**
Abre la consulta, pulsa el boton **Compartir** (abre 'Compartir documentos'), elige las secciones (Informe, Recetas, EHR), pulsa **Generar enlace y enviar** y se envia por email al paciente con un codigo de 6 digitos. El paciente entra con el codigo y su cedula. El enlace vence en 48 horas. Requiere que el paciente tenga cedula.

**El paciente no tiene cedula y no puedo compartir, que hago?**
Ve a **Pacientes**, edita el paciente y agrega su cedula; luego vuelve a compartir.

**Como uso la inteligencia artificial?**
Necesitas el plan **Delta Plus**. Dentro de una consulta veras **Mejorar con IA**, **Resumen del informe**, **Resumir historial del paciente** y **Grabar la consulta** (transcripcion de audio). Si no aparecen, tu plan no es Plus.

**Donde esta mi link de reservas y el codigo QR?**
En **Configuracion** (/doctor/settings), seccion 'Tu link publico de booking': ahi copias el link, descargas el **Codigo QR** como PNG y previsualizas con **Ver mi pagina**. Disponible con plan Base o Plus.

**Como conecto Google Calendar / Meet?**
En **Configuracion**, boton **Conectar Google Calendar y Meet**. Con Google conectado, las citas online crean link de Meet automaticamente; sin Google, se usa una videollamada alternativa (Jitsi) y se envia por correo.

**Como configuro mis horarios de atencion?**
En **Consultorios** (/doctor/offices): crea un consultorio, define modalidad, duracion del slot, buffer y los dias/horas que atiendes. Esos horarios generan los slots de tu agenda y del booking.

**Como bloqueo dias (vacaciones)?**
En **Agenda**, seccion **Disponibilidad** ('Bloqueos · Horizonte de booking'), usa **Agregar bloqueo** con el rango de fechas. En esos dias no se podran agendar citas.

**Como apruebo un pago?**
En **Cobros** (/doctor/cobros) usa **Aprobar**, o dentro del detalle de la consulta pulsa **Marcar pago como aprobado**. El pago pasa de Pendiente a Aprobado. No existen estados 'rechazado' ni 'cancelado' para pagos.

**Como registro un gasto o un ingreso manual?**
Gasto: en **Inicio** (boton **Registrar gasto**) o en **Finanzas**, eligiendo categoria, monto y moneda. Ingreso manual: en **Finanzas**, **Registrar ingreso**.

**Cual es la diferencia entre Confirmar, Atendida y No asistio?**
**Confirmar cita** (en Agenda) pasa una cita Agendada a Confirmada. **Marcar como atendida** (dentro de la consulta) indica que el paciente asistio (cuenta como ingreso). **No asistio** (dentro de la consulta) indica que no vino (no devuelve sesiones de paquete).

**Mi cuenta dice 'Cuenta bloqueada', que hago?**
Tu cuenta fue bloqueada por un administrador. Comunicate con el soporte de Delta Salud. Esto es distinto de la verificacion de credenciales y del plan.

**Que significa que mi verificacion esta 'Pendiente'?**
Significa que aun no se han confirmado tus credenciales (MPPS/colegiado). No te impide usar el portal. Si no se logra verificar, Delta te contactara por correo.

**Que campos del onboarding son obligatorios?**
El formulario inicial exige: nombre completo, cedula (V/E/P) y especialidad. El numero MPPS y el
numero de colegiado son opcionales. Para completar la activacion del portal (segundo paso del
onboarding) ademas necesitas: un **telefono de contacto** guardado en tu perfil, al menos un
**consultorio activo** y al menos un **servicio activo**. Sin telefono, el sistema bloquea la
activacion y muestra el aviso "Falta tu telefono de contacto. Completalo para activar tu cuenta."

**Donde edito mi perfil, telefono o metodos de pago?**
En **Configuracion** (/doctor/settings). El email, la cedula y la especialidad no se pueden editar ahi (vienen del login y del onboarding).

**Por que esta consulta dice 'Cubierta' y no me deja cobrar?**
Porque es una sesion 2..N de un paquete que el paciente ya pago (o que esta por pagar). El paquete se cobra UNA SOLA VEZ en la primera sesion; las siguientes estan cubiertas. Si necesitas cobrar algo adicional (productos, extras), usa el boton **Cobrar aparte**: ese cobro es independiente del paquete y requiere elegir un metodo de pago.

**Que significan los iconos del listado de consultas?**
- Estetoscopio sobre fondo turquesa: la consulta es HOY.
- Reloj azul: la consulta es futura (tiene fecha posterior a hoy).
- Check gris: la consulta es pasada (fecha anterior a hoy).
No indican si el pago esta aprobado ni si el paciente asistio — son solo indicadores de fecha relativa.

**Por que no puedo cancelar esta cita?**
Hay dos razones posibles: (1) La cita ya esta en un estado final: si aparece como 'Atendida', 'Cancelada' o 'No asistio', no admite ningun cambio posterior. (2) El pago ya esta aprobado: una cita con pago aprobado no se cancela directamente. Si el paciente necesita cambiar la fecha, se REAGENDA — el pago aprobado viaja con la nueva fecha. Contacta al soporte si necesitas una excepcion.

**Por que veo dos ingresos iguales del mismo paciente en Cobros?**
Son dos consultas distintas del mismo paciente, no un duplicado. El listado de Cobros muestra una fila por cada CONSULTA, no por paciente. Cada fila indica de que consulta proviene (con la fecha de la cita y el servicio). Si las fechas de cobro son iguales puede ser porque las aprobaste el mismo dia. Revisa el codigo de consulta de cada fila para confirmar que son citas diferentes.

**Como creo un presupuesto y como lo envio?**
En **Presupuestos** (/doctor/quotes) pulsa **Nuevo presupuesto**, elige el destinatario (paciente o prospecto del CRM), agrega los items, configura el descuento y la fecha de validez opcionales y guarda. El presupuesto queda en Borrador. Cuando este listo abre el detalle y pulsa **Enviar**: se congela la tasa BCV y se envia el enlace por correo al paciente para que pueda ver y responder la cotizacion.

**Cuando el paciente acepta un presupuesto, queda pagado?**
No. Aceptar es solo confirmar el interes. El pago se gestiona por separado, igual que cualquier consulta. El presupuesto pasa a estado 'Aceptado' pero el especialista cobra normalmente cuando el paciente abone.

**Como doy de baja mi cuenta?**
En **Configuracion** (/doctor/settings), baja hasta el final y usa la tarjeta 'Dar de baja mi cuenta'. Debes escribir 'DAR DE BAJA' para confirmar. No es un borrado: tu informacion queda guardada y un administrador de Delta puede reactivarla. Si tienes citas futuras el sistema no te deja hasta que las canceles o completes. Si tu plan esta vigente, la baja se programa para el final del periodo.

**Que es la alerta de salud que aparece en algunas citas?**
Cuando un paciente reserva por tu pagina publica y completa el campo opcional '¿Algo que tu especialista deba saber?', esa nota queda visible en cuatro lugares: (1) en las tarjetas de la **Agenda** (icono triangulo amarillo junto al nombre del paciente en las vistas de dia, semana y mes), (2) en el **modal de detalle de la cita** como un recuadro amarillo titulado 'Alerta del paciente' debajo del estado de pago, (3) en el **editor de consulta** como una banda amarilla 'Alergias y alertas del paciente' encima del formulario medico, y (4) dentro de la **pestana Recete** del editor de consulta para que la veas mientras prescribes medicamentos. La nota tambien se agrega automaticamente al campo **Alergias** de la ficha del paciente con la fecha en que reservo. Si la ficha ya contenia esa informacion, no se duplica. El campo es voluntario: las citas sin esa nota no muestran ninguna alerta.

**Que son las 'Consultas por agendar'?**
Son las sesiones 2..N de un paquete de varias sesiones que el paciente ya compro pero que aun no tienen fecha. Las ves en /doctor/pending-consultations. Desde ahi las agendas eligiendo fecha, consultorio y modalidad. Esas sesiones NO se generan solas si algo fallo al crearlas — si no las ves y deberias verlas, avisale al soporte de Delta.

**Puedo pedir documentos a un paciente sin que el tenga cuenta en Delta?**
Si. Desde **Solicitudes** (/doctor/patient-requests) crea una solicitud: el paciente recibe un correo con un enlace y un codigo de 6 digitos. Con eso abre la pagina, sube los archivos y escribe su respuesta, sin necesidad de registrarse en la plataforma.

**Para que sirven las plantillas de contenido?**
Las plantillas de contenido (menu Plantillas → pestana Mis plantillas) guardan estructuras reutilizables para recipes, ordenes de paraclínicos, reposos y presupuestos. Cuando creas uno de esos documentos, puedes cargar una plantilla para no volver a escribir siempre los mismos medicamentos, examenes o items. Son privadas (solo las ves tu) y requieren plan Delta Base o Delta Plus.

**Puedo editar una plantilla de presupuesto y que se actualicen los presupuestos que ya use con ella?**
No. Los presupuestos existentes conservan los precios que tenian cuando se creo el presupuesto. Cambiar la plantilla solo afecta los nuevos presupuestos que la usen a partir de ese momento.

**Puedo crear un recipe sin tener una consulta abierta?**
Si. Desde **Inicio** (boton Crear) o desde el menu Consultorio → Recipes y paraclínicos, puedes emitir un recipe, orden de paraclínicos o reposo medico de forma independiente. Estos documentos sin consulta estan disponibles en plan Delta Base y Delta Plus.

**Por que no puedo editar un recipe que ya emiti?**
Los documentos en estado Emitido estan bloqueados para garantizar su integridad. Si necesitas corregirlo, anulalo (boton Anular documento) y crea uno nuevo con el contenido correcto. El documento anulado queda en el historial con el motivo.

**Que significa el codigo REC-202610-0001 en un recipe?**
Es el codigo unico del documento: tipo (REC = recipe, PAR = paraclínicos, REP = reposo), anio y mes de emision (202610 = octubre 2026) y numero secuencial del mes (0001 = el primero de ese mes en tu cuenta). Sirve como referencia y para verificar autenticidad.

---

## Contáctame ya

**Que es el boton Contactame ya?**
Es un boton visible en la barra superior del panel del especialista (junto al icono de Ayuda).
Te permite pedirle al equipo de Delta que te contacte. Esta disponible para todos los especialistas,
sin importar el plan.

**Como uso el boton Contactame ya?**
1. Pulsa el boton "Contactame ya" en la barra superior. Se abre un modal.
2. Elige como prefieres que te contactemos:
   - "Llamame ya" — te llamamos en los proximos 15 minutos (disponible solo en horario de atencion).
   - "WhatsApp" — te escribimos por WhatsApp.
   - "Llamada" — coordinamos una llamada.
   - "Correo electronico" — te respondemos por correo.
3. Opcionalmente, escribe un mensaje (hasta 500 caracteres) para describir tu consulta.
4. Pulsa Enviar. El equipo de Delta recibe una notificacion inmediata.

**Cual es el compromiso de respuesta?**
- Con "Llamame ya": te llamamos en los proximos 15 minutos.
- Con cualquier otro canal: te contactamos en menos de 1 hora.
- Si estan fuera del horario de atencion, el compromiso cambia a "Te contactamos al iniciar nuestro horario de atencion (lunes a sabado, 8:00 a. m.)".

**En que horario esta disponible la opcion Llamame ya?**
De lunes a sabado, de 8:00 a. m. a 6:00 p. m., hora de Caracas. Fuera de ese horario la opcion
"Llamame ya" no aparece en el modal. El sistema evalua el horario con la hora exacta del servidor,
no la del navegador.

**Que pasa si envio una solicitud cuando ya tenia una abierta?**
Si ya tienes una solicitud pendiente, la nueva actualiza la anterior con el canal y mensaje mas recientes.
No se crean solicitudes duplicadas.

**Puedo escribirles directamente por WhatsApp?**
Si. En el mismo modal hay un enlace "Escribir por WhatsApp ahora" que abre una conversacion con el numero
de soporte de Delta: +58 422 103 3582. Ese es el unico numero oficial de soporte.

**Donde mas aparece el numero de soporte de Delta?**
El numero +58 422 103 3582 es el unico numero de contacto oficial. Aparece en el modal de Contactame ya,
en la pantalla de Ayuda (/doctor/help) y en la pantalla de Actualizacion de plan (/doctor/upgrade).

---

## Novedades de version

**Que son las Novedades de version?**
Son anuncios del equipo de Delta sobre funciones nuevas, mejoras y cambios en la plataforma.
Cada novedad tiene fecha, titulo y una descripcion en texto plano. Pueden incluir una imagen.

**Donde veo las Novedades?**
Al entrar a Inicio (/doctor), si hay novedades que no has visto aparece automaticamente un modal
llamado "Novedades". Solo aparece una vez por visita (si lo cierras sin pulsar "Entendido",
vuelve a aparecer la proxima vez que entres).
Tambien puedes ver el historial completo en cualquier momento desde:
- **Configuracion → pestana Novedades** (/doctor/settings?tab=novedades).
- La tarjeta **Actualizate con las novedades de la plataforma** en Inicio, que te lleva directo a esa pestana.

**Como funciona el modal de Novedades?**
El modal muestra las novedades mas recientes que aun no has visto (maximo 5 a la vez), de la mas
nueva a la mas antigua. Cada novedad muestra la fecha de publicacion, el titulo y el contenido
en texto plano (con listas con guiones si el redactor las incluyo). Puede haber una imagen.
El boton "Entendido" cierra el modal y marca todas esas novedades como vistas. Si cierras el
modal de otra forma (sin pulsar "Entendido"), las novedades vuelven a aparecer la proxima visita.

**Que es el historial de Novedades?**
En Configuracion, la pestana "Novedades" muestra todas las novedades publicadas
para tu plan, ordenadas de la mas reciente a la mas antigua (limite: 50). Ahi puedes revisar
cualquier novedad aunque ya la hayas marcado como vista.

**Por que algunas novedades no me aparecen?**
El equipo de Delta puede publicar novedades dirigidas solo a ciertos planes. Si una novedad es
solo para Delta Plus y tu tienes Delta Base, no te aparecera ni en el modal ni en el historial.
Las novedades sin restriccion de plan llegan a todos los especialistas.

**Cuando deja de aparecer el modal de Novedades?**
El modal no aparece si no hay novedades nuevas para tu plan desde la ultima vez que pulsaste
"Entendido". Si el equipo publica una novedad nueva, el modal vuelve a aparecer la proxima vez
que entres a Inicio.

---

## Reunion de equipo Delta (Queremos conocerte)

**Que es la reunion de equipo Delta?**
Es una videollamada de 30 minutos entre tu y el equipo de Delta. Es gratis, voluntaria, y sirve
para que el equipo te conozca mejor y entienda como puede ayudarte a crecer en la plataforma.
La reunion se programa directamente desde tu panel, sin necesidad de salir de Delta.

**Como agendo una reunion de equipo Delta?**
Si eres elegible, un modal llamado "Queremos conocerte" aparece automaticamente en tu pantalla
de Inicio. Puedes:
1. Pulsar "Agendar reunion" — se abre un selector de fechas y horas.
2. Elegir el dia y la hora que te convenga (de lunes a sabado, dentro de tu horario disponible).
3. Confirmar. Recibiras un correo con el enlace de la videollamada.

**Donde veo y gestiono mi reunion ya agendada?**
En Inicio (/doctor), si tienes una reunion agendada, aparece un bloque mostrando la fecha, hora
y el enlace de acceso. Desde ese mismo lugar puedes reagendarla o cancelarla.

**Puedo reagendar la reunion?**
Si, siempre que falten mas de 2 horas para el inicio. Pulsa "Reagendar" en el bloque de la reunion,
elige el nuevo horario y confirma. Recibiras un correo con la nueva hora.

**Puedo cancelar la reunion?**
Si, siempre que falten mas de 2 horas para el inicio. Pulsa "Cancelar" en el bloque de la reunion
y confirma. Recibiras un correo de confirmacion de la cancelacion.

**Por que no puedo reagendar ni cancelar?**
Si faltan menos de 2 horas para el inicio ya no se puede modificar. Contacta al equipo de Delta
usando el boton "Contactame ya" si necesitas un cambio urgente.

**A traves de que plataforma es la videollamada?**
La videollamada se realiza por Google Meet o por Jitsi, segun la configuracion del equipo de Delta.
El enlace de acceso llega en el correo de confirmacion y tambien esta visible en tu panel.

**Recibo algun recordatorio de la reunion?**
Si. El sistema envia dos recordatorios automaticos por correo: uno 24 horas antes y otro 1 hora antes.

**Que pasa si ya tuve una reunion con el equipo?**
El modal no vuelve a aparecer una vez que agendas o ya realizaste una reunion. Si el equipo quiere
coordinar otra, te contactaran directamente.

**Recibi un correo de invitacion a la reunion. Que hago?**
Si estas en el periodo de prueba o tu prueba vencio recientemente, puedes recibir un correo con
asunto "Queremos conocerte" invitandote a programar una reunion con el equipo. Ese correo incluye
un boton "Iniciar sesion en Delta" que te lleva directamente a tu panel. Una vez dentro, el modal
"Queremos conocerte" estara disponible para que agendes tu cita.

**Me ofrecieron un mes de gracia. Que significa?**
Despues de tu reunion con el equipo Delta, el equipo puede otorgarte un mes adicional de acceso
sin costo. Si te lo otorgaron, tu suscripcion se extendera automaticamente y recibiras un correo
de confirmacion. No necesitas hacer nada: el cambio se aplica de inmediato.
`;
