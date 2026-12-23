import Blaze from "./Blaze";

function Footer({ isDark }) {
  return (
    <footer
      id="footer"
      className={`footer ${
        isDark
          ? "dark-background"
          : "light-background"
      }`}
    >

      <style>{`
        #footer {
          position: relative;
          isolation: isolate;
          overflow: hidden;
        }

        #footer .footer-blaze-background {
          position: absolute;
          inset: 0;
          z-index: 0;
          pointer-events: none;
          overflow: hidden;
        }

        #footer .footer-blaze-background > * {
          width: 100%;
          height: 100%;
        }

        #footer .footer-blaze-background canvas {
          display: block;
          width: 100%;
          height: 100%;
        }

        #footer .footer-content {
          position: relative;
          z-index: 1;
        }
      `}</style>

      {/* ================================================
          FONDO ANIMADO BLAZE
      ================================================= */}

      <div className="footer-blaze-background">
        <Blaze />
      </div>

      {/* ================================================
          CONTENIDO DEL FOOTER
      ================================================= */}

      <div className="container footer-content">

        <h3 className="sitename">
          Dr. Manuel Parra
        </h3>

        <p>
          Profesional multidisciplinario en Derecho Fiscal,
          Contaduría, Administración y Sistemas,
          con experiencia en docencia, investigación y
          transformación digital.
        </p>

        <div className="social-links d-flex justify-content-center">

          {/*================================================
          # FACEBOOK
          =================================================*/}

          <a
            href="https://www.facebook.com/manuelcuauhtemoc.parraflores.9/"
            target="_blank"
            rel="noreferrer"
            aria-label="Facebook"
          >
            <i className="bi bi-facebook"></i>
          </a>

          {/*================================================
          # INSTAGRAM
          =================================================*/}

          <a
            href="https://www.instagram.com/manuelcuauhtemoc/"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
          >
            <i className="bi bi-instagram"></i>
          </a>

          {/*================================================
          # GITHUB
          =================================================*/}

          <a
            href="https://github.com/soytemo7"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <i className="bi bi-github"></i>
          </a>

        </div>

        <div className="container">

          <div className="copyright">

            <span>
              Copyright
            </span>

            <strong className="px-1 sitename">
              Manuel Parra
            </strong>

            <span>
              Todos los derechos reservados
            </span>

          </div>

          <div className="credits">

            Diseño original por{" "}

            <a
              href="https://bootstrapmade.com/"
              target="_blank"
              rel="noreferrer"
            >
              BootstrapMade (Alex Smith)
            </a>

            {" "}distribuido por{" "}

            <a
              href="https://themewagon.com/"
              target="_blank"
              rel="noreferrer"
            >
              ThemeWagon
            </a>

            <br />

            Adaptación, personalización y contenido realizado por{" "}

            <strong>
              Manuel Parra
            </strong>

          </div>

        </div>

      </div>

    </footer>
  );
}

export default Footer;