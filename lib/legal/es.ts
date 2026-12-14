import type { LegalDict } from "./types";

const es: LegalDict = {
  code: "es",
  label: "Español",
  navPrivacy: "Política de privacidad",
  navTerms: "Términos del servicio",
  back: "Volver al inicio",
  opTitle: "Información del negocio",
  opCompany: "Empresa",
  opCeo: "Representante",
  opBiz: "Número de registro",
  opContact: "Contacto",
  opOfficer: "Responsable de privacidad",
  companyValue: "The More Co., Ltd. (주식회사 더모아)",
  ceoValue: "Lee Woo Yeol",
  opContactValue: "Formulario 24 h o lwy2016@naver.com",
  privacy: {
    eyebrow: "LEGAL · PRIVACY",
    title: "Política de privacidad",
    lead: "{brand} solo recoge la información necesaria para una consulta de desarrollo y la elimina en cuanto termina la consulta.",
    updated: "Vigente desde el 13 de diciembre de 2026",
    sections: [
      {
        h: "1. Alcance",
        p: [
          "Esta política explica cómo {brand} (piworks-studio.vercel.app, el «Servicio»), operado por The More Co., Ltd. (la «Empresa»), trata los datos que usted envía mediante el formulario de consulta disponible 24 horas.",
          "Cumplimos las leyes de privacidad aplicables y solo recogemos lo necesario para la consulta. Si esta política cambia, publicamos el cambio y su fecha de entrada en vigor en esta página.",
        ],
      },
      {
        h: "2. Qué datos recogemos",
        p: ["Al enviar una consulta recibimos:"],
        ul: [
          "Obligatorio — su nombre o el de su negocio",
          "Obligatorio — correo electrónico o teléfono",
          "Obligatorio — descripción de la app que desea",
          "Obligatorio — el paquete de su interés",
          "Opcional — si desea una llamada telefónica (solo si lo marca)",
          "Automático — idioma y modo de vista",
        ],
        p2: [
          "Su dirección IP y datos del navegador pueden quedar brevemente en los registros del proveedor de alojamiento. Solo los usamos para operar el Servicio y prevenir abusos.",
        ],
      },
      {
        h: "3. Para qué los usamos",
        p: [
          "Usamos sus datos para responder con un presupuesto y la consulta, informarle del calendario y mantener un registro de la solicitud.",
          "No los usamos para publicidad ni marketing, ni los reutilizamos para otro fin.",
        ],
      },
      {
        h: "4. Cuánto tiempo los conservamos",
        p: [
          "Eliminamos sus datos sin demora cuando termina la consulta o cuando usted lo solicita. Aunque un proyecto se alargue, los borramos en cuanto dejan de ser necesarios.",
          "Las consultas se guardan de forma privada (private) en Vercel Blob y los datos en tránsito se cifran con HTTPS. Al eliminar, se borran los archivos guardados.",
        ],
      },
      {
        h: "5. Cesión a terceros",
        p: [
          "No cedemos ni vendemos sus datos personales. La única excepción es una solicitud legal de las autoridades conforme a la ley.",
        ],
      },
      {
        h: "6. Encargados y transferencia internacional",
        p: ["Usamos el siguiente proveedor para tratar la información del Servicio."],
        ul: [
          "Vercel Inc. — alojamiento web y almacenamiento de consultas / país: Estados Unidos / datos: contenido de la consulta / método: transferencia HTTPS / conservación: el periodo anterior",
        ],
        p2: ["Si cambia el proveedor, lo anunciaremos en esta política."],
      },
      {
        h: "7. Sus derechos",
        p: [
          "Puede solicitar en cualquier momento el acceso, la corrección o la supresión de sus datos, o la suspensión de su tratamiento.",
          "Envíe la solicitud por el formulario o al correo de abajo; la verificamos y actuamos sin demora.",
        ],
      },
      {
        h: "8. Cookies y almacenamiento del navegador",
        p: [
          "No usamos cookies publicitarias ni de seguimiento. Solo guardamos el idioma elegido en el almacenamiento del navegador (localStorage), y nunca se envía al servidor.",
        ],
      },
      {
        h: "9. Inicio de sesión y pagos con Pi",
        piOnly: true,
        p: [
          "Si inicia sesión con Pi en el Pi Browser, solo vemos su nombre de usuario de Pi. Nunca pedimos ni guardamos la frase de recuperación de la billetera (24 palabras) ni la clave privada.",
          "Los pagos de revisiones extra los procesa Pi Network. Nunca recibimos números de tarjeta ni secretos de la billetera.",
        ],
      },
      {
        h: "10. Seguridad y menores",
        p: [
          "Protegemos sus datos con cifrado HTTPS en todo el recorrido, almacenamiento privado de las consultas, acceso mínimo de administradores y conservación mínima.",
          "El Servicio no está dirigido a menores. No recogemos datos de menores de 14 años sin el consentimiento de su tutor, y los eliminamos en cuanto lo sabemos.",
        ],
      },
    ],
  },
  terms: {
    eyebrow: "LEGAL · TERMS",
    title: "Términos del servicio",
    lead: "{brand} convierte una idea en una web, una app web y una app para Play Store. Aquí se explica cómo trabajamos, cuánto cuesta y de quién es el resultado.",
    updated: "Vigente desde el 13 de diciembre de 2026",
    sections: [
      {
        h: "1. Objeto y definiciones",
        p: [
          "Estos términos regulan el uso de {brand} (el «Servicio»), operado por The More Co., Ltd. (la «Empresa»), y los derechos y deberes de la Empresa y del cliente.",
          "«Cliente» es quien consulta o encarga una app a través del Servicio. «Entregable» es la app, las pantallas, el código y la configuración que la Empresa crea y entrega.",
        ],
      },
      {
        h: "2. Qué incluye el Servicio",
        p: ["Le ayudamos con lo siguiente."],
        ul: [
          "Crear una web de una página, una landing o una app web a medida",
          "Convertir su web en una app móvil y publicarla en Google Play",
          "Crear una app con planificación, diseño, desarrollo y 12 idiomas",
        ],
        ulPi: [
          "Añadir inicio de sesión y pagos con Pi a su web o app",
          "Convertir su web en una app móvil y publicarla en Google Play",
          "Crear una app con planificación, diseño, desarrollo y 12 idiomas",
          "Acompañarle en el registro en Pi y en el envío a la tienda",
        ],
        p2: ["La consulta y el presupuesto son gratuitos."],
      },
      {
        h: "3. Consulta y contrato",
        p: [
          "Usted envía la consulta por el formulario 24 h o por correo, y revisamos el contenido y le enviamos presupuesto y calendario.",
          "El contrato se formaliza cuando acepta el presupuesto y el calendario y paga el anticipo. Antes de empezar le mostramos los diseños de pantalla.",
        ],
      },
      {
        h: "4. Precios y pago",
        p: [
          "Los precios parten de Inicial ₩30,000~, Creación ₩99,000~ y Paquete completo ₩250,000~. En una web normal se paga en KRW o USD, y el importe final y el calendario se confirman en la consulta.",
        ],
        pPi: [
          "Los precios son los importes base de Inicial, Creación y Paquete completo convertidos al tipo π en vivo y mostrados solo en π.",
          "Dentro de una app Pi se paga solo en Pi. El importe final y el calendario se confirman en la consulta, y el importe en π cambia con el tipo.",
        ],
      },
      {
        h: "5. Dos revisiones incluidas y revisiones extra",
        p: [
          "Todos los paquetes incluyen dos revisiones básicas. Una revisión básica es cambiar textos, colores, disposición o corregir un fallo dentro del alcance acordado.",
          "Después, las funciones añadidas o los cambios de pantalla se pagan por unidad. Una revisión extra cuesta ₩10,000.",
        ],
        pPi: [
          "Todos los paquetes incluyen dos revisiones básicas. Una revisión básica es cambiar textos, colores, disposición o corregir un fallo dentro del alcance acordado.",
          "Después, las funciones añadidas o los cambios de pantalla se pagan por unidad en π, convertidos de la base al tipo en vivo.",
        ],
      },
      {
        h: "6. Su colaboración",
        p: [
          "Debe facilitar a tiempo los materiales, el acceso a las cuentas y sus comentarios. Si una respuesta se retrasa, el calendario se desplaza lo mismo.",
        ],
      },
      {
        h: "7. Propiedad de la app y de las cuentas",
        p: [
          "La app, el dominio y la cuenta de Google Play son suyos. Registramos todo con su cuenta y le damos los permisos de administración.",
          "Puede usar libremente el código que escribimos para operar el entregable. Las bibliotecas de código abierto mantienen sus propias licencias.",
        ],
      },
      {
        h: "8. Estudio independiente y revisión de plataformas",
        p: [
          "La Empresa es un estudio independiente y no es socio oficial de ninguna plataforma. Google Play y otros nombres son marcas de sus titulares y no afirmamos ninguna afiliación.",
          "La revisión de la tienda la decide la plataforma. No garantizamos la aprobación ni el posicionamiento.",
        ],
        pPi: [
          "La Empresa es un estudio independiente, no un socio oficial de Pi Network. Pi y Google Play son marcas de sus titulares y no afirmamos ninguna afiliación.",
          "El registro en Pi y la revisión de la tienda los decide la plataforma. No garantizamos la aprobación ni el posicionamiento.",
        ],
      },
      {
        h: "9. Calendario, cancelación y reembolsos",
        p: [
          "Los plazos son Inicial el mismo día–1 día, Creación 2–4 días y Paquete completo 3–5 días (sin la revisión de la tienda). Cambios de política de la plataforma, retrasos en la revisión o cambios en el encargo pueden ampliarlos, y se lo avisamos con antelación.",
          "Puede pedir la interrupción en cualquier momento. La cancelación y el reembolso siguen la ley aplicable y las condiciones indicadas al enviar la consulta, y se liquida lo ya realizado.",
        ],
      },
      {
        h: "10. Responsabilidad y ley aplicable",
        p: [
          "Salvo dolo o negligencia grave, la Empresa no responde de daños indirectos ni del lucro cesante derivados del uso del entregable. Estos términos no reducen los derechos que la ley le reconoce.",
          "Estos términos se rigen por las leyes de la República de Corea. Resolvemos las disputas mediante diálogo de buena fe y publicamos cualquier cambio con su fecha en esta página. Contacto: formulario o correo de abajo.",
        ],
      },
    ],
  },
};

export default es;
