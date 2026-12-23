
import KineticType from "./KineticType";
import Blaze from "./Blaze";

function Resume() {
  return (
    <section id="resume" className="resume section">

      <style>{`
        #resume {
          position: relative;
        }

        #resume .resume-main {
          position: relative;
          isolation: isolate;
          overflow: hidden;
        }

        #resume .resume-blaze-background {
          position: absolute;
          inset: 0;
          z-index: 0;
          pointer-events: none;
          overflow: hidden;
        }

        #resume .resume-blaze-background > * {
          width: 100%;
          height: 100%;
        }

        #resume .resume-blaze-background canvas {
          display: block;
          width: 100%;
          height: 100%;
        }

        #resume .resume-main-content {
          position: relative;
          z-index: 1;
        }

        #resume .resume-kinetic {
          position: relative;
          z-index: 1;
          width: 100%;
          height: 450px;
          margin-top: 10px;
          border-radius: 16px;
          overflow: hidden;
        }

        #resume .resume-kinetic > * {
          width: 100%;
          height: 100%;
        }
      `}</style>

      {/* =====================================================
          CONTENIDO PRINCIPAL CON FONDO BLAZE
      ====================================================== */}

      <div className="resume-main">

        {/* Fondo animado Blaze */}
        <div className="resume-blaze-background">
          <Blaze />
        </div>

        {/* Contenido del currículum */}
        <div className="resume-main-content">

          <div className="container section-title" data-aos="fade-up">
            <h2>Currículum Profesional</h2>
            <p>
              Profesionista multidisciplinario con experiencia en Derecho Fiscal,
              Contaduría Pública, Finanzas y Tecnologías de la Información.
              Especializado en el desarrollo de soluciones jurídicas, fiscales y
              tecnológicas, combinando la práctica profesional, la docencia
              universitaria y el desarrollo de software para impulsar la innovación,
              la eficiencia y la transformación digital en organizaciones y
              proyectos empresariales.
            </p>
          </div>

          <div className="container">

            <div className="row">

              {/* =================================================
                  COLUMNA IZQUIERDA
              ================================================== */}

              <div
                className="col-lg-6"
                data-aos="fade-up"
                data-aos-delay="100"
              >

                <h3 className="resume-title">
                  Resumen Profesional
                </h3>

                <div className="resume-item pb-0">

                  <h4>Manuel</h4>

                  <p>
                    <em>
                      Especialista en Derecho Fiscal, Contaduría Pública,
                      Finanzas y Tecnologías de la Información, enfocado en el
                      desarrollo de soluciones innovadoras para los ámbitos
                      jurídico, financiero y empresarial, integrando experiencia
                      profesional, académica y tecnológica.
                    </em>
                  </p>

                  <ul>
                    <li>Chilpancingo, Guerrero</li>
                    <li>Telefono: 7471860174</li>
                    <li>contador.manuel0@gmail.com</li>
                  </ul>

                </div>

                <h3 className="resume-title">
                  Formación Académica
                </h3>

                <div className="resume-item">

                  <h4>
                    Técnico Programador y Analista de Sistemas
                  </h4>

                  <h5>1997 - 1999</h5>

                  <p>
                    <em>
                      Centro de Computación IPDATA
                    </em>
                  </p>

                  <p>
                    Formación en programación, análisis de sistemas,
                    desarrollo de software y resolución de problemas
                    informáticos, estableciendo las bases para la
                    especialización tecnológica.
                  </p>

                </div>

                <div className="resume-item">

                  <h4>
                    Licenciatura en Contaduría Pública
                  </h4>

                  <h5>2007 - 2011</h5>

                  <p>
                    <em>
                      Centro de Estudios Superiores Guerrero
                    </em>
                  </p>

                  <p>
                    Formación profesional en contabilidad, auditoría,
                    costos, finanzas, impuestos y administración,
                    orientada al cumplimiento de las obligaciones
                    fiscales y financieras.
                  </p>

                </div>

                <div className="resume-item">

                  <h4>
                    Licenciatura en Derecho
                  </h4>

                  <h5>2009 - 2014</h5>

                  <p>
                    <em>
                      Universidad Autónoma de Guerrero
                    </em>
                  </p>

                  <p>
                    Formación jurídica con énfasis en Derecho Fiscal,
                    Administrativo, Constitucional y Procesal, enfocada
                    en la asesoría y defensa legal de personas y empresas.
                  </p>

                </div>

                <div className="resume-item">

                  <h4>
                    Licenciatura en Administración de las Finanzas
                  </h4>

                  <h5>2019 - 2021</h5>

                  <p>
                    <em>
                      Universidad Virtual del Estado de Guanajuato (UVEG)
                    </em>
                  </p>

                  <p>
                    Especialización en administración financiera,
                    evaluación de inversiones, planeación estratégica
                    y gestión eficiente de recursos económicos.
                  </p>

                </div>

                <div className="resume-item">

                  <h4>
                    Ingeniería en Sistemas Computacionales
                  </h4>

                  <h5>2021 - 2024</h5>

                  <p>
                    <em>
                      Universidad Virtual del Estado de Guanajuato (UVEG)
                    </em>
                  </p>

                  <p>
                    Formación en programación, ingeniería de software,
                    bases de datos, redes, inteligencia artificial y
                    desarrollo de soluciones tecnológicas.
                  </p>

                </div>

                <div className="resume-item">

                  <h4>
                    Ingeniería en Biotecnología
                  </h4>

                  <h5>2022 - 2026 (En curso)</h5>

                  <p>
                    <em>
                      Universidad Abierta y a Distancia de México (UnADM)
                    </em>
                  </p>

                  <p>
                    Estudios orientados a la biotecnología,
                    bioingeniería, bioprocesos y aplicación de
                    tecnologías científicas para la innovación y
                    el desarrollo sostenible.
                  </p>

                </div>

                <div className="resume-item">

                  <h4>
                    Ingeniería en Desarrollo de Software
                  </h4>

                  <h5>2024 - 2027 (En curso)</h5>

                  <p>
                    <em>
                      Universidad Virtual del Estado de Guanajuato (UVEG)
                    </em>
                  </p>

                  <p>
                    Formación especializada en desarrollo de software,
                    arquitectura de sistemas, programación, inteligencia
                    artificial y transformación digital.
                  </p>

                </div>

                <div className="resume-item">

                  <h4>
                    Maestría en Derecho Fiscal
                  </h4>

                  <h5>2011 - 2013</h5>

                  <p>
                    <em>
                      Colegio Mayor de San Carlos
                    </em>
                  </p>

                  <p>
                    Especialización en legislación tributaria, medios
                    de defensa fiscal, interpretación normativa y
                    estrategias jurídicas aplicadas al ámbito tributario.
                  </p>

                </div>

                <div className="resume-item">

                  <h4>
                    Máster en Impuestos
                  </h4>

                  <h5>2016 - 2018</h5>

                  <p>
                    <em>
                      GVA Consultoría y Capacitación S.C.
                    </em>
                  </p>

                  <p>
                    Programa enfocado en planeación tributaria,
                    cumplimiento fiscal, análisis de reformas y
                    aplicación práctica de la legislación fiscal vigente.
                  </p>

                </div>

                <div className="resume-item">

                  <h4>
                    Maestría en Dirección e Ingeniería de Software
                  </h4>

                  <h5>2025 - Actualidad (En curso)</h5>

                  <p>
                    <em>
                      Universidad UTEL
                    </em>
                  </p>

                  <p>
                    Formación en gestión de proyectos de software,
                    arquitectura empresarial, metodologías ágiles,
                    calidad e innovación tecnológica.
                  </p>

                </div>

                <div className="resume-item">

                  <h4>
                    Doctorado en Derecho Fiscal
                  </h4>

                  <h5>2015 - 2017</h5>

                  <p>
                    <em>
                      Colegio Mayor de San Carlos
                    </em>
                  </p>

                  <p>
                    Programa de investigación avanzada en Derecho
                    Fiscal, enfocado en la defensa del contribuyente,
                    análisis jurídico y generación de conocimiento
                    especializado.
                  </p>

                </div>

              </div>

              {/* =================================================
                  COLUMNA DERECHA
              ================================================== */}

              <div
                className="col-lg-6"
                data-aos="fade-up"
                data-aos-delay="200"
              >

                <h3 className="resume-title">
                  Experiencia Profesional
                </h3>

                <div className="resume-item">

                  <h4>
                    Administración y Contabilidad en Empresas Privadas
                  </h4>

                  <h5>2005 - 2014</h5>

                  <p>
                    <em>
                      Empresas del Sector Hotelero, Comercial y de Servicios
                    </em>
                  </p>

                  <ul>
                    <li>
                      Administración general de empresas, supervisión de personal y coordinación de operaciones.
                    </li>
                    <li>
                      Control de caja, inventarios, facturación y atención directa a clientes y proveedores.
                    </li>
                    <li>
                      Elaboración de contabilidad, nóminas y estados financieros.
                    </li>
                    <li>
                      Cálculo y presentación de impuestos federales, estatales y declaraciones informativas.
                    </li>
                    <li>
                      Manejo de plataformas del SAT, IMSS, SEFINA y sistemas administrativos ASPEL.
                    </li>
                    <li>
                      Optimización de procesos administrativos, financieros y contables para mejorar la eficiencia operativa.
                    </li>
                  </ul>

                </div>

                <div className="resume-item">

                  <h4>
                    Especialista en Contabilidad e Impuestos
                  </h4>

                  <h5>2012 - 2014</h5>

                  <p>
                    <em>
                      Productos Comerciales del Pacífico (PROCOPA)
                    </em>
                  </p>

                  <ul>
                    <li>Contabilidad general y cálculo de impuestos.</li>
                    <li>Presentación de declaraciones e informativas.</li>
                    <li>Facturación electrónica y administración de nómina.</li>
                    <li>Atención a proveedores y procesos administrativos.</li>
                  </ul>

                </div>

                <div className="resume-item">

                  <h4>
                    Contador Público y Consultor Fiscal
                  </h4>

                  <h5>2014 - Actualidad</h5>

                  <p>
                    <em>
                      Despacho Contable y Práctica Independiente
                    </em>
                  </p>

                  <ul>
                    <li>Consultoría contable, fiscal y financiera.</li>
                    <li>Planeación tributaria y cumplimiento fiscal.</li>
                    <li>Asesoría a personas físicas y morales.</li>
                    <li>Automatización de procesos mediante tecnología.</li>
                  </ul>

                </div>

                <div className="resume-item">

                  <h4>
                    Abogado Fiscalista y Litigante
                  </h4>

                  <h5>2015 - Actualidad</h5>

                  <p>
                    <em>
                      Práctica Profesional Independiente
                    </em>
                  </p>

                  <ul>
                    <li>Defensa en materia fiscal y administrativa.</li>
                    <li>Litigio civil, mercantil, laboral y familiar.</li>
                    <li>Estrategias jurídicas para empresas.</li>
                    <li>Representación legal de clientes.</li>
                  </ul>

                </div>

                <div className="resume-item">

                  <h4>
                    Ingeniero de Software y Desarrollador Tecnológico
                  </h4>

                  <h5>2021 - Actualidad</h5>

                  <p>
                    <em>
                      Desarrollo de Proyectos Tecnológicos
                    </em>
                  </p>

                  <ul>
                    <li>
                      Diseño y desarrollo de aplicaciones web, sistemas administrativos y herramientas digitales.
                    </li>
                    <li>
                      Implementación de soluciones mediante programación, bases de datos e inteligencia artificial.
                    </li>
                    <li>
                      Automatización de procesos empresariales utilizando tecnologías modernas y desarrollo de software.
                    </li>
                    <li>
                      Integración de conocimientos en ingeniería, finanzas y derecho para la transformación digital.
                    </li>
                  </ul>

                </div>

                <div className="resume-item">

                  <h4>
                    Docente Universitario
                  </h4>

                  <h5>2012 - Actualidad</h5>

                  <p>
                    <em>
                      Instituciones de Educación Superior
                    </em>
                  </p>

                  <ul>
                    <li>Docencia en licenciatura, maestría y doctorado.</li>
                    <li>Asignaturas en Derecho, Contaduría, Finanzas y Software.</li>
                    <li>Dirección de tesis y proyectos de investigación.</li>
                    <li>Desarrollo de materiales y recursos académicos.</li>
                  </ul>

                </div>

                <div className="resume-item">

                  <h4>
                    Conferencista, Autor y Articulista
                  </h4>

                  <h5>2017 - Actualidad</h5>

                  <p>
                    <em>
                      Editoriales, Universidades y Revistas Especializadas
                    </em>
                  </p>

                  <ul>
                    <li>Coautor de libros especializados en Derecho Fiscal.</li>
                    <li>Más de 400 artículos publicados en revistas fiscales.</li>
                    <li>Ponente en conferencias nacionales sobre temas fiscales.</li>
                    <li>Consejero editorial y divulgador de conocimiento jurídico.</li>
                  </ul>

                </div>

                <div className="resume-item">

                  <h4>
                    Reconocimientos Profesionales
                  </h4>

                  <h5>2023 - Actualidad</h5>

                  <p>
                    <em>
                      Revista Defensa Fiscal
                    </em>
                  </p>

                  <ul>
                    <li>
                      Reconocido entre los Fiscalistas más importantes de México 2023-2026.
                    </li>
                    <li>
                      Aporte al desarrollo del Derecho Tributario en México.
                    </li>
                  </ul>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

      {/* =====================================================
          KINETICTYPE INDEPENDIENTE DEL FONDO BLAZE
      ====================================================== */}

      <div
        className="container"
        data-aos="fade-up"
        data-aos-delay="100"
      >
        <div className="resume-kinetic">
          <KineticType />
        </div>
      </div>

    </section>
  );
}

export default Resume;
