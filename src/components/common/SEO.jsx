
import { Helmet } from "react-helmet-async";

const SITE_URL = "https://manuelparraflores.com/";

export default function SEO() {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Manuel Cuauhtémoc Parra Flores",
    url: SITE_URL,
    jobTitle:
      "Desarrollador de Software, Ingeniero en Computación, Doctor en Derecho Fiscal y Contador Público",
    sameAs: [
      "https://github.com/soytemo7",
    ],
  };

  return (
    <Helmet>
      {/* SEO principal */}
      <title>
        Manuel Cuauhtémoc Parra Flores | Software, Tecnología, Derecho y Finanzas
      </title>

      <meta
        name="description"
        content="Sitio profesional de Manuel Cuauhtémoc Parra Flores: desarrollador de software, ingeniero en sistemas, doctor en derecho fiscal, contador público, abogado fiscalista y docente universitario."
      />

      <meta
        name="keywords"
        content="Manuel Cuauhtémoc Parra Flores, desarrollador de software, ingeniero en computación, ingeniería de software, programación, sistemas computacionales, tecnología, transformación digital, inteligencia artificial, derecho fiscal, contador público, finanzas, administración, docente universitario"
      />

      <meta
        name="author"
        content="Manuel Cuauhtémoc Parra Flores"
      />

      <meta
        name="copyright"
        content="Manuel Cuauhtémoc Parra Flores"
      />

      <meta name="robots" content="index, follow" />
      <meta name="googlebot" content="index, follow" />

      {/* URL canónica */}
      <link rel="canonical" href={SITE_URL} />

      {/* Datos estructurados Schema.org */}
      <script type="application/ld+json">
        {JSON.stringify(personSchema)}
      </script>
    </Helmet>
  );
}
