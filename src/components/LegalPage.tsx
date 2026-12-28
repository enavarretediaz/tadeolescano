import { ArrowLeft } from 'lucide-react';
import { Language } from '../data/i18n';
import { LegalRoute } from './Footer';

interface LegalPageProps {
  page: LegalRoute;
  lang: Language;
  onClose: () => void;
  onSwitchPage: (page: LegalRoute) => void;
}

interface LegalSection {
  heading: string;
  body?: string[];
  details?: Array<{ label: string; value: string }>;
  bullets?: string[];
  afterBullets?: string[];
}

const LEGAL_COPY: Record<
  Language,
  Record<
    LegalRoute,
    {
      eyebrow: string;
      title: string;
      updated: string;
      sections: LegalSection[];
    }
  > & {
    backLabel: string;
    otherNoticeLabel: string;
    otherPrivacyLabel: string;
  }
> = {
  es: {
    backLabel: 'Volver al portafolio',
    otherNoticeLabel: 'Ver Aviso Legal',
    otherPrivacyLabel: 'Ver Política de Privacidad',
    'aviso-legal': {
      eyebrow: 'Cumplimiento UE · LSSI-CE',
      title: 'Aviso Legal',
      updated: 'Última actualización: diciembre de 2026.',
      sections: [
        {
          heading: '1. Información general',
          body: [
            'En cumplimiento del deber de información establecido en la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI-CE), se facilitan a continuación los datos identificativos del titular del presente sitio web:',
          ],
          details: [
            { label: 'Titular', value: 'Tadeo Lescano' },
            { label: 'NIF / NIE', value: 'Y7835303E' },
            { label: 'Domicilio profesional', value: 'Valencia, España' },
            { label: 'Correo electrónico de contacto', value: 'info@tadeolescano.com' },
            {
              label: 'Actividad',
              value:
                'Servicios profesionales de Growth Marketing y GTM Engineering (consultoría, estrategia y desarrollo de sistemas de crecimiento).',
            },
          ],
        },
        {
          heading: '2. Objeto y condiciones de uso',
          body: [
            'El presente sitio web tiene como finalidad informar sobre los servicios profesionales, trayectoria y proyectos de Tadeo Lescano, así como facilitar el contacto con potenciales clientes o colaboradores.',
            'El acceso y la navegación por este sitio web atribuyen la condición de usuario e implican la aceptación plena de las presentes condiciones. El usuario se compromete a hacer un uso adecuado de los contenidos y servicios ofrecidos, a no emplearlos para realizar actividades ilícitas, contrarias a la buena fe o al orden público, y a no provocar daños en los sistemas físicos o lógicos del titular o de terceros.',
          ],
        },
        {
          heading: '3. Propiedad intelectual e industrial',
          body: [
            'Todos los contenidos de este sitio web —incluyendo, a título enunciativo pero no limitativo, textos, diseños, gráficos, logotipos, código fuente, diagramas y material audiovisual propio— están protegidos por la normativa de propiedad intelectual e industrial y son titularidad de Tadeo Lescano o se utilizan con la debida autorización.',
            'Las marcas, nombres comerciales, logotipos y casos de estudio de terceros mostrados (como clientes o proyectos anteriores) pertenecen a sus respectivos propietarios y se mencionan únicamente con fines informativos y de portfolio.',
            'Queda prohibida la reproducción, distribución, comunicación pública o transformación total o parcial de los contenidos de esta web sin autorización previa y expresa del titular, salvo en los casos legalmente permitidos.',
          ],
        },
        {
          heading: '4. Enlaces a terceros',
          body: [
            'Este sitio web puede contener enlaces a páginas externas (por ejemplo, LinkedIn u otras plataformas). Tadeo Lescano no asume responsabilidad alguna por los contenidos, políticas de privacidad o disponibilidad técnica de dichos sitios de terceros.',
          ],
        },
        {
          heading: '5. Exclusión de responsabilidad',
          body: [
            'El titular no se responsabiliza de los daños o perjuicios que pudieran derivarse de interrupciones en el servicio, errores técnicos, presencia de virus u otros elementos lesivos ajenos a su control, aunque adopta las medidas razonables para mantener la seguridad y disponibilidad del sitio.',
          ],
        },
        {
          heading: '6. Legislación aplicable y jurisdicción',
          body: [
            'El presente Aviso Legal se rige íntegramente por la legislación española. Para la resolución de cualquier controversia que pudiera surgir en relación con el acceso o uso de este sitio web, las partes se someterán a los juzgados y tribunales competentes de acuerdo con la normativa vigente en España.',
          ],
        },
      ],
    },
    'politica-privacidad': {
      eyebrow: 'Cumplimiento UE · RGPD / LOPDGDD',
      title: 'Política de Privacidad',
      updated: 'Última actualización: diciembre de 2026.',
      sections: [
        {
          heading: '1. Responsable del tratamiento',
          body: [
            'De conformidad con el Reglamento (UE) 2016/679 (RGPD) y la Ley Orgánica 3/2018 (LOPDGDD), se informa al usuario de que los datos personales que facilite a través de este sitio web serán tratados por:',
          ],
          details: [
            { label: 'Responsable', value: 'Tadeo Lescano' },
            { label: 'NIF / NIE', value: 'Y7835303E' },
            { label: 'Domicilio', value: 'Valencia, España' },
            { label: 'Correo electrónico', value: 'info@tadeolescano.com' },
          ],
        },
        {
          heading: '2. Datos personales que se recogen y finalidad del tratamiento',
          body: [
            'Dependiendo de cómo interactúe el usuario con la web, se podrán tratar los siguientes datos:',
          ],
          bullets: [
            'Contacto por correo electrónico o formulario (si lo hubiera): Nombre, dirección de correo electrónico, empresa (si se facilita) y el contenido del mensaje. Finalidad: Atender consultas, solicitudes de información, propuestas comerciales o reuniones.',
            'Navegación y seguridad técnica: Datos técnicos básicos (como dirección IP, tipo de navegador o registros del servidor). Finalidad: Garantizar el correcto funcionamiento técnico, rendimiento y seguridad del sitio web.',
          ],
          afterBullets: [
            'No se utilizarán los datos para elaborar perfiles automatizados ni se tomarán decisiones automatizadas con efectos jurídicos sobre el usuario.',
          ],
        },
        {
          heading: '3. Base legal del tratamiento',
          bullets: [
            'Consentimiento del interesado (art. 6.1.a RGPD) al contactar voluntariamente o enviar una consulta.',
            'Aplicación de medidas precontractuales o ejecución de un contrato (art. 6.1.b RGPD) cuando la comunicación esté dirigida a valorar o prestar servicios profesionales.',
            'Interés legítimo (art. 6.1.f RGPD) para garantizar la seguridad técnica y el correcto funcionamiento del sitio web.',
          ],
        },
        {
          heading: '4. Plazo de conservación de los datos',
          body: [
            'Los datos personales proporcionados para consultas se conservarán durante el tiempo estrictamente necesario para atender la solicitud y, en caso de iniciarse una relación profesional, durante la vigencia de la misma y los plazos legales de prescripción fiscal o contractual aplicables. Una vez finalizados dichos plazos, serán suprimidos de forma segura.',
          ],
        },
        {
          heading: '5. Destinatarios y transferencias internacionales',
          body: [
            'No se cederán datos personales a terceros, salvo obligación legal o cuando sea estrictamente necesario para la prestación de servicios técnicos auxiliares (por ejemplo, proveedores de alojamiento web, CDN o correo electrónico), que actúan como encargados del tratamiento bajo sus correspondientes contratos y garantías de seguridad.',
            'En el caso de que alguno de los proveedores tecnológicos (como servicios de infraestructura en la nube o enlaces a plataformas externas) esté ubicado fuera del Espacio Económico Europeo, las transferencias se realizarán bajo los mecanismos adecuados previstos por el RGPD, como decisiones de adecuación de la Comisión Europea o Cláusulas Contractuales Tipo.',
          ],
        },
        {
          heading: '6. Derechos del usuario',
          body: ['El usuario puede ejercer en cualquier momento sus derechos de:'],
          bullets: [
            'Acceso a sus datos personales.',
            'Rectificación de datos inexactos o incompletos.',
            'Supresión cuando los datos ya no sean necesarios para los fines para los que fueron recogidos.',
            'Oposición al tratamiento de sus datos.',
            'Limitación del tratamiento en determinados supuestos.',
            'Portabilidad de sus datos cuando el tratamiento sea automatizado y se base en el consentimiento o un contrato.',
            'Retirada del consentimiento en cualquier momento, sin que ello afecte a la licitud del tratamiento previo.',
          ],
          afterBullets: [
            'Para ejercer estos derechos, basta con enviar una solicitud por correo electrónico a info@tadeolescano.com indicando el derecho que se desea ejercer.',
            'Asimismo, el usuario tiene derecho a presentar una reclamación ante la autoridad de control competente en España, la Agencia Española de Protección de Datos (AEPD), a través de su sede electrónica (www.aepd.es), si considera que el tratamiento de sus datos no se ajusta a la normativa vigente.',
          ],
        },
        {
          heading: '7. Medidas de seguridad',
          body: [
            'Tadeo Lescano aplica las medidas técnicas y organizativas razonables para garantizar la confidencialidad, integridad y disponibilidad de los datos personales tratados, evitando su pérdida, alteración o acceso no autorizado.',
          ],
        },
        {
          heading: '8. Cambios en la presente Política de Privacidad',
          body: [
            'El titular se reserva el derecho a modificar esta política para adaptarla a novedades legislativas o cambios en los servicios ofrecidos en la web. En tal caso, la fecha de última actualización reflejará el cambio.',
          ],
        },
      ],
    },
  },
  en: {
    backLabel: 'Back to portfolio',
    otherNoticeLabel: 'View Legal Notice',
    otherPrivacyLabel: 'View Privacy Policy',
    'aviso-legal': {
      eyebrow: 'EU Compliance · LSSI-CE',
      title: 'Legal Notice',
      updated: 'Last updated: December 2026.',
      sections: [
        {
          heading: '1. General Information',
          body: [
            'In compliance with the information duty established by Spanish Law 34/2002 of 11 July on Information Society Services and Electronic Commerce (LSSI-CE), the identifying details of the owner of this website are provided below:',
          ],
          details: [
            { label: 'Owner', value: 'Tadeo Lescano' },
            { label: 'NIF / NIE', value: 'Y7835303E' },
            { label: 'Professional address', value: 'Valencia, Spain' },
            { label: 'Contact email', value: 'info@tadeolescano.com' },
            {
              label: 'Activity',
              value:
                'Professional Growth Marketing and GTM Engineering services (consulting, strategy, and growth systems development).',
            },
          ],
        },
        {
          heading: '2. Purpose & Terms of Use',
          body: [
            'The purpose of this website is to provide information on the professional services, background, and projects of Tadeo Lescano, as well as to facilitate contact with prospective clients or collaborators.',
            'Accessing and browsing this website confers the status of user and implies full acceptance of these terms. The user agrees to make proper use of the content and services offered, not to use them for unlawful activities or actions contrary to good faith or public order, and not to cause damage to the physical or logical systems of the owner or third parties.',
          ],
        },
        {
          heading: '3. Intellectual & Industrial Property',
          body: [
            'All contents of this website—including, without limitation, texts, designs, graphics, logos, source code, diagrams, and original audiovisual material—are protected by intellectual and industrial property regulations and are owned by Tadeo Lescano or used with proper authorization.',
            'Third-party trademarks, trade names, logos, and case studies shown (such as former clients or projects) belong to their respective owners and are referenced solely for informational and portfolio purposes.',
            'Any reproduction, distribution, public communication, or total or partial transformation of the contents of this website without the express prior authorization of the owner is prohibited, except as permitted by law.',
          ],
        },
        {
          heading: '4. Third-Party Links',
          body: [
            'This website may contain links to external pages (for example, LinkedIn or other platforms). Tadeo Lescano assumes no responsibility for the content, privacy policies, or technical availability of such third-party websites.',
          ],
        },
        {
          heading: '5. Disclaimer of Liability',
          body: [
            'The owner shall not be held liable for damages or losses arising from service interruptions, technical errors, viruses, or other harmful elements beyond his control, although reasonable measures are adopted to maintain the security and availability of the site.',
          ],
        },
        {
          heading: '6. Governing Law & Jurisdiction',
          body: [
            'This Legal Notice is governed entirely by Spanish law. For the resolution of any dispute arising in connection with access to or use of this website, the parties submit to the competent courts and tribunals in accordance with applicable Spanish legislation.',
          ],
        },
      ],
    },
    'politica-privacidad': {
      eyebrow: 'EU Compliance · GDPR / LOPDGDD',
      title: 'Privacy Policy',
      updated: 'Last updated: December 2026.',
      sections: [
        {
          heading: '1. Data Controller',
          body: [
            'In accordance with Regulation (EU) 2016/679 (GDPR) and Spanish Organic Law 3/2018 (LOPDGDD), the user is informed that any personal data provided through this website will be processed by:',
          ],
          details: [
            { label: 'Controller', value: 'Tadeo Lescano' },
            { label: 'NIF / NIE', value: 'Y7835303E' },
            { label: 'Address', value: 'Valencia, Spain' },
            { label: 'Email', value: 'info@tadeolescano.com' },
          ],
        },
        {
          heading: '2. Personal Data Collected & Purpose of Processing',
          body: [
            'Depending on how the user interacts with the website, the following data may be processed:',
          ],
          bullets: [
            'Email or contact form inquiries (where applicable): Name, email address, company (if provided), and message content. Purpose: To respond to inquiries, information requests, business proposals, or meetings.',
            'Browsing and technical security: Basic technical data (such as IP address, browser type, or server logs). Purpose: To ensure proper technical operation, performance, and security of the website.',
          ],
          afterBullets: [
            'Data will not be used to create automated profiles, nor will automated decisions with legal effects be made regarding the user.',
          ],
        },
        {
          heading: '3. Legal Basis for Processing',
          bullets: [
            'Consent of the data subject (Art. 6(1)(a) GDPR) when voluntarily making contact or sending an inquiry.',
            'Application of pre-contractual measures or performance of a contract (Art. 6(1)(b) GDPR) when communication is aimed at evaluating or providing professional services.',
            'Legitimate interest (Art. 6(1)(f) GDPR) to ensure the technical security and proper operation of the website.',
          ],
        },
        {
          heading: '4. Data Retention Period',
          body: [
            'Personal data provided for inquiries will be kept for the time strictly necessary to address the request and, if a professional relationship begins, for the duration of that relationship plus the applicable statutory tax or contractual limitation periods. Once those periods expire, the data will be securely deleted.',
          ],
        },
        {
          heading: '5. Recipients & International Transfers',
          body: [
            'Personal data will not be disclosed to third parties unless required by law or when strictly necessary for the provision of auxiliary technical services (for example, web hosting, CDN, or email providers), which act as data processors under their respective agreements and security safeguards.',
            'Should any technology provider (such as cloud infrastructure services or links to external platforms) be located outside the European Economic Area, transfers will take place under appropriate GDPR safeguards, such as European Commission adequacy decisions or Standard Contractual Clauses.',
          ],
        },
        {
          heading: '6. User Rights',
          body: ['Users may exercise their rights at any time to:'],
          bullets: [
            'Access their personal data.',
            'Rectify inaccurate or incomplete data.',
            'Erase data when it is no longer necessary for the purposes for which it was collected.',
            'Object to the processing of their data.',
            'Restrict processing in certain circumstances.',
            'Port their data when processing is automated and based on consent or a contract.',
            'Withdraw consent at any time, without affecting the lawfulness of prior processing.',
          ],
          afterBullets: [
            'To exercise these rights, simply send a request by email to info@tadeolescano.com specifying the right you wish to exercise.',
            'Users also have the right to lodge a complaint with the competent supervisory authority in Spain, the Spanish Data Protection Agency (AEPD), via its electronic headquarters (www.aepd.es), if they consider that the processing of their data does not comply with applicable regulations.',
          ],
        },
        {
          heading: '7. Security Measures',
          body: [
            'Tadeo Lescano implements reasonable technical and organizational measures to ensure the confidentiality, integrity, and availability of the personal data processed, preventing its loss, alteration, or unauthorized access.',
          ],
        },
        {
          heading: '8. Changes to this Privacy Policy',
          body: [
            'The owner reserves the right to modify this policy to adapt it to legislative developments or changes in the services offered on the website. In such cases, the last updated date will reflect the change.',
          ],
        },
      ],
    },
  },
};

export function LegalPage({ page, lang, onClose, onSwitchPage }: LegalPageProps) {
  const dict = LEGAL_COPY[lang];
  const content = dict[page];
  const otherPage: LegalRoute =
    page === 'aviso-legal' ? 'politica-privacidad' : 'aviso-legal';
  const otherLabel =
    page === 'aviso-legal' ? dict.otherPrivacyLabel : dict.otherNoticeLabel;

  return (
    <section className="min-h-[75vh] bg-white dark:bg-[#0B0B0A] py-16 sm:py-24 transition-colors duration-300">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#0B0B0A]/12 dark:border-white/12 pb-6">
          <button
            type="button"
            onClick={onClose}
            className="group inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#0B0B0A] dark:text-white hover:text-[#FF6B3D] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF6B3D] rounded-sm"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-1" />
            <span>{dict.backLabel}</span>
          </button>

          <button
            type="button"
            onClick={() => onSwitchPage(otherPage)}
            className="font-mono text-xs text-[#FF6B3D] hover:underline underline-offset-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF6B3D] rounded-sm"
          >
            {otherLabel}
          </button>
        </div>

        <div className="mt-10 flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#FF6B3D]">
          <span aria-hidden="true" className="h-[2px] w-6 bg-[#FF6B3D]" />
          <span>{content.eyebrow}</span>
        </div>

        <h1 className="mt-4 text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#0B0B0A] dark:text-white">
          {content.title}
        </h1>

        <p className="mt-3 font-mono text-xs text-[#0B0B0A]/55 dark:text-white/55">
          {content.updated}
        </p>

        <div className="mt-12 space-y-10 border-t border-[#0B0B0A]/10 dark:border-white/10 pt-10">
          {content.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-lg sm:text-xl font-semibold tracking-[-0.015em] text-[#0B0B0A] dark:text-white">
                {section.heading}
              </h2>
              <div className="mt-3 space-y-3 text-sm sm:text-base text-[#0B0B0A]/75 dark:text-white/75 leading-relaxed">
                {section.body?.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}

                {section.details && (
                  <dl className="mt-4 space-y-2 rounded-xl border border-[#0B0B0A]/10 dark:border-white/10 bg-[#F5F5F4]/60 dark:bg-white/[0.03] p-4 sm:p-5">
                    {section.details.map((item) => (
                      <div
                        key={item.label}
                        className="flex flex-col sm:flex-row sm:gap-2"
                      >
                        <dt className="font-semibold text-[#0B0B0A] dark:text-white shrink-0">
                          {item.label}:
                        </dt>
                        <dd>{item.value}</dd>
                      </div>
                    ))}
                  </dl>
                )}

                {section.bullets && (
                  <ul className="list-disc pl-5 space-y-2">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}

                {section.afterBullets?.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
