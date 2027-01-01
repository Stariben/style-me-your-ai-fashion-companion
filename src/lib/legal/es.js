import { toSections } from './toSections';

export default {
  terms: {
    updated: 'Última actualización: diciembre de 2026',
    introTitle: 'Estas condiciones se aplican a las marcas clientes de StyleMe.',
    intro: 'Regulan el acceso al espacio de marcas, al widget de probador virtual y a la API. El uso de estos servicios implica su aceptación.',
    sections: toSections([
      ['Objeto y público', 'StyleMe ofrece a los profesionales de la moda un servicio de probador virtual mediante inteligencia artificial, para integrarlo en su tienda online con un widget o una API. La oferta está destinada a empresas, no a consumidores.'],
      ['Acceso', 'El acceso es por invitación, tras una solicitud de demostración, y queda sujeto a la validación de la marca. Una solicitud de demostración no compromete a ninguna de las partes. La marca garantiza la exactitud de su información y el poder de la persona que actúa en su nombre.'],
      ['Cuenta, claves y tienda', 'La marca protege sus credenciales, su clave API, su clave de widget y las credenciales de acceso a su tienda, y comunica sin demora cualquier uso no autorizado.'],
      ['Catálogo y contenidos', 'La marca conserva sus derechos sobre su catálogo, sus imágenes y sus signos distintivos. Autoriza a StyleMe a importarlos y tratarlos para prestar el servicio, y garantiza que dispone de los derechos necesarios.'],
      ['Obligaciones con los visitantes', 'La marca informa a sus visitantes del uso del probador virtual y del tratamiento de su foto, dispone de una base jurídica válida, también a través de la API, y no ofrece el servicio a menores sin la autorización requerida. No lo utiliza con fines ilícitos, engañosos o que perjudiquen a las personas.'],
      ['Cuotas y límites', 'Cada marca dispone de una cuota mensual de pruebas. El widget limita además el número de intentos por visitante y por hora. Los intentos fallidos pueden contabilizarse.'],
      ['Condiciones económicas', 'El precio, la facturación y la cuota aplicables son los acordados por escrito con la marca antes de la puesta en servicio.'],
      ['Resultados generados por IA', 'Las vistas previas son orientativas. No garantizan la talla, el corte, los colores ni el aspecto real de un artículo. La marca mantiene su señalización como contenidos generados por IA.'],
      ['Disponibilidad y responsabilidad', 'El servicio se presta sin garantía de disponibilidad continua ni de ausencia de errores. En la medida permitida por la ley, StyleMe no responde de las pérdidas indirectas ni de las decisiones de compra o devoluciones relacionadas con las vistas previas.'],
      ['Suspensión y finalización', 'StyleMe puede suspender o retirar un acceso en caso de incumplimiento, abuso o riesgo para la seguridad. La marca puede dejar de usar el servicio en cualquier momento, sin perjuicio de los compromisos acordados por escrito.'],
      ['Datos personales', 'La Política de privacidad describe los tratamientos. En cuanto a las fotos de los visitantes, la marca es la responsable del tratamiento y StyleMe actúa por cuenta de ella.'],
      ['Antiguas cuentas de particulares', 'El análisis de conjuntos para particulares ya no se ofrece. Para cualquier solicitud sobre créditos comprados y no utilizados, contáctenos. Sus derechos legales no cambian.'],
      ['Modificaciones y contacto', 'Estas condiciones pueden cambiar; se puede pedir una nueva aceptación a los titulares de una cuenta. Para cualquier pregunta, utilice la página de Contacto.'],
    ]),
  },
  privacy: {
    updated: 'Última actualización: diciembre de 2026',
    commitment: 'No utilizamos las fotos de los visitantes para entrenar nuestros modelos de IA y no vendemos datos personales.',
    sections: toSections([
      ['A quién afecta y quién es el responsable', 'Esta política se refiere a las personas que solicitan una demostración, a los usuarios del espacio de marcas y a los visitantes que se prueban un artículo. StyleMe es responsable del tratamiento de las solicitudes y las cuentas. En las pruebas en la tienda de una marca, la marca es la responsable del tratamiento y StyleMe actúa por cuenta de ella.'],
      ['Solicitudes de demostración', 'Recogemos el nombre de la marca, su nombre, su correo profesional, el sitio web, la plataforma y su mensaje, únicamente para responder a su solicitud (medidas precontractuales e interés legítimo). Solo nuestros administradores acceden a ellos. Puede pedir su eliminación.'],
      ['Cuentas y tiendas de las marcas', 'Tratamos el nombre y el correo de la cuenta, la información de la marca, el catálogo importado, la dirección de la tienda y sus credenciales de acceso (secreto cifrado), los datos de las claves y el historial de pruebas, para ejecutar el contrato y proteger el servicio.'],
      ['Fotos de los visitantes', 'Con el consentimiento del visitante, su foto se almacena de forma privada y se transmite a un proveedor de IA para crear la vista previa. La marca puede ver el resultado. No se necesita ninguna cuenta.'],
      ['Datos técnicos', 'Para limitar los abusos, el widget registra una huella de la dirección IP del visitante, el artículo probado y la fecha. El sitio utiliza el almacenamiento local del navegador para la conexión y las preferencias.'],
      ['Destinatarios', 'Los datos son tratados por nuestros proveedores de alojamiento, inteligencia artificial y envío de correos, así como por Stripe para los pagos y la plataforma de comercio electrónico de la marca (Shopify, WooCommerce o PrestaShop) para importar el catálogo. Algunos pueden estar situados fuera de la Unión Europea.'],
      ['Plazos de conservación', 'Un resultado de prueba deja de poder consultarse en el espacio de marcas cuando vence el plazo elegido por la marca (30 días por defecto). Esto no garantiza el borrado físico del archivo, y las fotos enviadas no se borran automáticamente. Puede solicitar su borrado a través de la página de Contacto. Las solicitudes de demostración y las cuentas se conservan mientras sean necesarias para su finalidad o hasta su eliminación.'],
      ['Sus derechos', 'Puede solicitar el acceso, la rectificación, la supresión, la limitación y la portabilidad, oponerse al tratamiento o retirar su consentimiento. Un visitante puede dirigirse a la marca o a nosotros. También puede presentar una reclamación ante la autoridad de protección de datos (en Francia, la CNIL).'],
      ['Eliminación de una cuenta', 'Los ajustes de la cuenta permiten exportar los datos y eliminar la cuenta, la marca, el catálogo y el historial de pruebas. Entonces se corta el acceso a los archivos; su borrado físico puede solicitarse a través de la página de Contacto.'],
      ['Antiguas cuentas de particulares', 'Las fotos y los análisis de las cuentas antiguas pueden seguir exportándose y eliminándose desde los ajustes de la cuenta. Los justificantes de pago y de renuncia al derecho de desistimiento (identificador, correo, paquete, referencia, fecha, idioma, dirección IP) se conservan 5 años.'],
    ]),
  },
};