
import { useCallback, useEffect, useMemo, useState } from "react";
import "../styles/fiscal-quiz.css";

const API_BASE = (
  import.meta.env.VITE_FISCAL_QUIZ_API_URL ||
  "https://fiscal-quiz-api.onrender.com/api/v1"
).replace(/\/+$/, "");

const QUESTION_LIMIT = 10;

async function requestJson(url, options = {}) {
  const response = await fetch(url, {
    ...options,
    headers: {
      Accept: "application/json",
      ...(options.body ? { "Content-Type": "application/json" } : {}),
      ...options.headers,
    },
    cache: "no-store",
  });

  const payload = await response.json().catch(() => ({}));

  if (!response.ok) {
    const details =
      payload?.message ?? payload?.error ?? payload?.issues;

    let message;

    if (typeof details === "string") {
      message = details;
    } else if (Array.isArray(details)) {
      message = details
        .map((item) =>
          typeof item === "string"
            ? item
            : item?.message || JSON.stringify(item)
        )
        .join(" ");
    } else if (details && typeof details === "object") {
      message = JSON.stringify(details);
    } else {
      message = `Error de conexión con la API (${response.status}).`;
    }

    throw new Error(message);
  }

  return payload;
}

function extractQuestions(payload) {
  const candidates = [
    payload?.data,
    payload?.data?.questions,
    payload?.questions,
    payload?.results,
  ];

  return candidates.find(Array.isArray) ?? [];
}

function normalizeQuestion(question, index) {
  const originalId = String(
    question?.id ?? question?._id ?? question?.questionId ?? ""
  );

  const options = Array.isArray(question?.options)
    ? question.options.map((option) => {
        if (typeof option === "string" || typeof option === "number") {
          return String(option);
        }

        return String(
          option?.text ??
            option?.label ??
            option?.value ??
            option?.respuesta ??
            option?.option ??
            ""
        );
      })
    : [];

  return {
    id: originalId || `question-${index + 1}`,
    originalId,
    text: String(
      question?.question ??
        question?.text ??
        question?.statement ??
        question?.enunciado ??
        ""
    ),
    options,
    category: question?.category ?? "",
    difficulty: question?.difficulty ?? "",
  };
}

function extractGrade(payload) {
  const data = payload?.data ?? payload;
  const results = Array.isArray(data?.results) ? data.results : [];
  const score = Number(data?.score ?? 0);

  return {
    score: Number.isFinite(score) ? score : 0,
    total: QUESTION_LIMIT,
    percentage: Math.round(
      (Number.isFinite(score) ? score : 0) / QUESTION_LIMIT * 100
    ),
    results,
  };
}

function optionLetter(index) {
  return String.fromCharCode(65 + index);
}

function formatDifficulty(value) {
  if (!value) return "";

  const text = String(value);
  return text.charAt(0).toLocaleUpperCase("es-MX") + text.slice(1);
}

function getOptionIndex(value, options) {
  if (value === undefined || value === null || value === "") return -1;

  const text = String(value);
  const exactIndex = options.findIndex((option) => option === text);

  if (exactIndex !== -1) return exactIndex;

  const numeric = Number(value);

  if (Number.isInteger(numeric) && numeric >= 0 && numeric < options.length) {
    return numeric;
  }

  if (Number.isInteger(numeric) && numeric >= 1 && numeric <= options.length) {
    return numeric - 1;
  }

  return -1;
}

function FiscalQuizButton({
  children,
  onClick,
  disabled = false,
  variant = "primary",
  type = "button",
}) {
  return (
    <button
      type={type}
      className={[
        "app-button",
        "app-button-blue",
        "fiscal-quiz__app-button",
        variant === "outline" ? "fiscal-quiz__app-button--outline" : "",
      ]
        .filter(Boolean)
        .join(" ")}
      onClick={onClick}
      disabled={disabled}
    >
      <span className="fiscal-quiz__button-content">{children}</span>
    </button>
  );
}

export default function FiscalQuiz() {
  const [isDark, setIsDark] = useState(() => {

    if (typeof window === "undefined") {
      return true;
    }

    const savedTheme = window.localStorage.getItem("theme");

    // Primera visita: modo oscuro por defecto.
    if (savedTheme === null) {
      return true;
    }

    return savedTheme === "dark";

  });

  const [phase, setPhase] = useState("intro");
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [currentIndex, setCurrentIndex] = useState(0);
  const [grade, setGrade] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const updateTheme = () => {
      const savedTheme = window.localStorage.getItem("theme");

      // Primera visita: conservar el modo oscuro por defecto.
      setIsDark(
        savedTheme === null
          ? true
          : savedTheme === "dark"
      );
    };

    updateTheme();

    window.addEventListener("themechange", updateTheme);

    return () => {
      window.removeEventListener("themechange", updateTheme);
    };
  }, []);

  const currentQuestion = questions[currentIndex];

  const answeredCount = useMemo(
    () =>
      questions.filter(
        (question) => answers[question.id] !== undefined
      ).length,
    [answers, questions]
  );

  const resultByQuestion = useMemo(() => {
    const map = new Map();

    for (const result of grade?.results ?? []) {
      if (result?.questionId) {
        map.set(String(result.questionId), result);
      }
    }

    return map;
  }, [grade]);

  const scorePercentage = grade
    ? Math.round((grade.score / QUESTION_LIMIT) * 100)
    : 0;

  const resultMessage =
    scorePercentage === 100
      ? "¡Excelente dominio fiscal!"
      : scorePercentage >= 80
        ? "¡Muy buen resultado!"
        : scorePercentage >= 60
          ? "Vas por buen camino."
          : "Cada pregunta es una oportunidad para aprender.";

  const resetQuiz = useCallback(() => {
    setPhase("intro");
    setQuestions([]);
    setAnswers({});
    setCurrentIndex(0);
    setGrade(null);
    setError("");
  }, []);

  const loadQuiz = useCallback(async () => {
    setPhase("loading");
    setError("");
    setQuestions([]);
    setAnswers({});
    setCurrentIndex(0);
    setGrade(null);

    try {
      const payload = await requestJson(
        `${API_BASE}/quiz/random?limit=${QUESTION_LIMIT}`
      );

      const normalized = extractQuestions(payload).map(normalizeQuestion);

      const validQuestions = normalized.filter(
        (question) =>
          question.originalId &&
          question.text.trim() &&
          question.options.length >= 2 &&
          question.options.every((option) => option.trim())
      );

      if (validQuestions.length !== QUESTION_LIMIT) {
        throw new Error(
          `Se esperaban ${QUESTION_LIMIT} preguntas válidas y la API devolvió ${validQuestions.length}.`
        );
      }

      setQuestions(validQuestions);
      setPhase("playing");
    } catch (requestError) {
      setError(
        requestError?.message || "No fue posible cargar las preguntas."
      );
      setPhase("error");
    }
  }, []);

  const chooseAnswer = useCallback(
    (optionIndex) => {
      if (!currentQuestion || phase !== "playing") return;

      setAnswers((previous) => ({
        ...previous,
        [currentQuestion.id]: optionIndex,
      }));
    },
    [currentQuestion, phase]
  );

  const goToQuestion = useCallback(
    (index) => {
      if (index < 0 || index >= questions.length) return;
      setCurrentIndex(index);
    },
    [questions.length]
  );

  const submitQuiz = useCallback(async () => {
    if (
      !["playing", "grade-error"].includes(phase) ||
      !questions.length
    ) {
      return;
    }

    setPhase("grading");
    setError("");

    try {
      // Solo enviamos respuestas que el usuario realmente seleccionó.
      // No se envían null ni opciones vacías al backend.
      const answeredQuestions = questions.filter(
        (question) => answers[question.id] !== undefined
      );

      let apiResults = [];
      let score = 0;

      // Si no contestó ninguna pregunta, no hacemos un POST vacío.
      if (answeredQuestions.length > 0) {
        const payload = await requestJson(`${API_BASE}/quiz/grade`, {
          method: "POST",
          body: JSON.stringify({
            answers: answeredQuestions.map((question) => ({
              questionId: question.originalId,
              selectedOption: Number(answers[question.id]),
            })),
          }),
        });

        const result = extractGrade(payload);
        apiResults = result.results;
        score = result.score;
      }

      // Añadimos al detalle las preguntas omitidas para que la revisión
      // las identifique expresamente, sin inventar su respuesta correcta.
      const answeredIds = new Set(
        answeredQuestions.map((question) => question.originalId)
      );

      const omittedResults = questions
        .filter((question) => !answeredIds.has(question.originalId))
        .map((question) => ({
          questionId: question.originalId,
          valid: false,
          correct: false,
          omitted: true,
          message:
            "No respondiste esta pregunta. No se envió a la API para calificarla.",
        }));

      setGrade({
        score,
        total: QUESTION_LIMIT,
        percentage: Math.round((score / QUESTION_LIMIT) * 100),
        results: [...apiResults, ...omittedResults],
      });

      setPhase("finished");
    } catch (requestError) {
      setError(
        requestError?.message || "No fue posible calificar el cuestionario."
      );
      setPhase("grade-error");
    }
  }, [answers, phase, questions]);

  const reviewAnswers = useCallback(() => {
    setCurrentIndex(0);
    setPhase("reviewing");
  }, []);

  return (
    <section
      className={`fiscal-quiz-section ${
        isDark ? "fiscal-quiz-theme-dark" : "fiscal-quiz-theme-light"
      }`}
      data-theme={isDark ? "dark" : "light"}
      aria-labelledby="fiscal-quiz-title"
    >
      <div className="fiscal-quiz">
        <div className="fiscal-quiz__ambient fiscal-quiz__ambient--one" />
        <div className="fiscal-quiz__ambient fiscal-quiz__ambient--two" />

        <header className="fiscal-quiz__header">
          <div className="fiscal-quiz__brand">
            <span className="fiscal-quiz__brand-icon">
              <i className="bi bi-journal-check" aria-hidden="true" />
            </span>
            <span>RETO FISCAL</span>
          </div>

          <span className="fiscal-quiz__header-tag">
            <i className="bi bi-lightning-charge-fill" aria-hidden="true" />
            CONOCIMIENTO EN ACCIÓN
          </span>
        </header>

        {phase === "intro" && (
          <div className="fiscal-quiz__intro">
            <div className="fiscal-quiz__eyebrow">
              <span />
              PON A PRUEBA TUS CONOCIMIENTOS
            </div>

            <h1 id="fiscal-quiz-title">
              ¿Qué tan fuerte
              <br />
              es tu <span>criterio fiscal?</span>
            </h1>

            <p className="fiscal-quiz__intro-description">
              Responde diez preguntas aleatorias, mide tu resultado y revisa
              las respuestas con sus explicaciones y fundamentos legales.
            </p>

            <div className="fiscal-quiz__features">
              <div className="fiscal-quiz__feature">
                <span className="fiscal-quiz__feature-icon">
                  <i className="bi bi-shuffle" aria-hidden="true" />
                </span>
                <div>
                  <strong>10 preguntas</strong>
                  <span>Selección aleatoria</span>
                </div>
              </div>

              <div className="fiscal-quiz__feature">
                <span className="fiscal-quiz__feature-icon">
                  <i className="bi bi-bullseye" aria-hidden="true" />
                </span>
                <div>
                  <strong>1 punto por acierto</strong>
                  <span>Máximo 10 puntos</span>
                </div>
              </div>

              <div className="fiscal-quiz__feature">
                <span className="fiscal-quiz__feature-icon">
                  <i className="bi bi-lightbulb" aria-hidden="true" />
                </span>
                <div>
                  <strong>Aprende al revisar</strong>
                  <span>Explicación y fuente legal</span>
                </div>
              </div>
            </div>

            <div className="fiscal-quiz__intro-footer">
              <FiscalQuizButton onClick={loadQuiz}>
                <i className="bi bi-play-fill" aria-hidden="true" />
                Iniciar reto
                <i className="bi bi-arrow-up-right" aria-hidden="true" />
              </FiscalQuizButton>

              <span>
                <i className="bi bi-shield-check" aria-hidden="true" />
                Sin registro ni almacenamiento de resultados
              </span>
            </div>
          </div>
        )}

        {(phase === "loading" || phase === "grading") && (
          <div className="fiscal-quiz__state" aria-live="polite">
            <div className="fiscal-quiz__loader">
              <span />
              <span />
              <span />
            </div>

            <h2>
              {phase === "loading"
                ? "Preparando tu reto"
                : "Calificando respuestas"}
            </h2>

            <p>
              {phase === "loading"
                ? "Seleccionando preguntas aleatorias de la biblioteca fiscal."
                : "Estamos comprobando tus respuestas y preparando la revisión."}
            </p>
          </div>
        )}

        {(phase === "error" || phase === "grade-error") && (
          <div className="fiscal-quiz__state fiscal-quiz__state--error">
            <span className="fiscal-quiz__state-icon">
              <i className="bi bi-exclamation-triangle" aria-hidden="true" />
            </span>

            <h2>
              {phase === "error"
                ? "No pudimos cargar el reto"
                : "No pudimos completar la calificación"}
            </h2>

            <p>{error}</p>

            <div className="fiscal-quiz__actions fiscal-quiz__actions--center">
              {phase === "error" ? (
                <FiscalQuizButton onClick={loadQuiz}>
                  <i className="bi bi-arrow-clockwise" aria-hidden="true" />
                  Intentar de nuevo
                </FiscalQuizButton>
              ) : (
                <>
                  <FiscalQuizButton onClick={submitQuiz}>
                    <i className="bi bi-arrow-repeat" aria-hidden="true" />
                    Reintentar calificación
                  </FiscalQuizButton>

                  <FiscalQuizButton
                    variant="outline"
                    onClick={() => setPhase("playing")}
                  >
                    Volver al cuestionario
                  </FiscalQuizButton>
                </>
              )}

              <FiscalQuizButton variant="outline" onClick={resetQuiz}>
                Volver al inicio
              </FiscalQuizButton>
            </div>
          </div>
        )}

        {(phase === "playing" || phase === "reviewing") &&
          currentQuestion && (
            <div className="fiscal-quiz__workspace">
              <div className="fiscal-quiz__workspace-top">
                <div>
                  <span className="fiscal-quiz__eyebrow">
                    {phase === "reviewing"
                      ? "ANÁLISIS DE RESPUESTAS"
                      : "TU RETO"}
                  </span>

                  <h2>
                    {phase === "reviewing"
                      ? "Revisión del reto"
                      : "Resuelve cada pregunta"}
                  </h2>
                </div>

                <div className="fiscal-quiz__counter">
                  <strong>
                    {String(currentIndex + 1).padStart(2, "0")}
                  </strong>
                  <span>/ {String(questions.length).padStart(2, "0")}</span>
                </div>
              </div>

              <div
                className="fiscal-quiz__progress"
                role="progressbar"
                aria-valuenow={currentIndex + 1}
                aria-valuemin={1}
                aria-valuemax={questions.length}
                aria-label="Progreso de preguntas"
              >
                <span
                  style={{
                    width: `${
                      ((currentIndex + 1) / questions.length) * 100
                    }%`,
                  }}
                />
              </div>

              <div className="fiscal-quiz__metadata">
                {currentQuestion.category && (
                  <span className="fiscal-quiz__chip">
                    <i className="bi bi-bookmark" aria-hidden="true" />
                    {currentQuestion.category}
                  </span>
                )}

                {currentQuestion.difficulty && (
                  <span className="fiscal-quiz__chip fiscal-quiz__chip--muted">
                    <i className="bi bi-speedometer2" aria-hidden="true" />
                    {formatDifficulty(currentQuestion.difficulty)}
                  </span>
                )}

                {phase === "playing" && (
                  <span className="fiscal-quiz__points">
                    <i className="bi bi-star" aria-hidden="true" />
                    1 punto
                  </span>
                )}
              </div>

              <article className="fiscal-quiz__question-card">
                <span className="fiscal-quiz__question-label">
                  PREGUNTA {String(currentIndex + 1).padStart(2, "0")}
                </span>

                <h3>{currentQuestion.text}</h3>

                <div className="fiscal-quiz__options">
                  {currentQuestion.options.map((option, optionIndex) => {
                    const selected =
                      answers[currentQuestion.id] === optionIndex;

                    const result = resultByQuestion.get(
                      currentQuestion.originalId
                    );

                    const selectedReviewIndex = getOptionIndex(
                      result?.selectedOption,
                      currentQuestion.options
                    );

                    const correctReviewIndex = getOptionIndex(
                      result?.correctOption,
                      currentQuestion.options
                    );

                    let optionClass = "";

                    if (phase === "reviewing") {
                      if (
                        result?.valid !== false &&
                        optionIndex === correctReviewIndex
                      ) {
                        optionClass = "is-correct";
                      } else if (
                        optionIndex === selectedReviewIndex &&
                        !result?.correct
                      ) {
                        optionClass = "is-incorrect";
                      }
                    } else if (selected) {
                      optionClass = "is-selected";
                    }

                    return (
                      <button
                        key={`${currentQuestion.id}-${optionIndex}`}
                        type="button"
                        className={`fiscal-quiz__option ${optionClass}`}
                        onClick={() => chooseAnswer(optionIndex)}
                        disabled={phase === "reviewing"}
                        aria-pressed={
                          phase === "playing" ? selected : undefined
                        }
                      >
                        <span className="fiscal-quiz__option-letter">
                          {phase === "reviewing" &&
                          result?.valid !== false &&
                          optionIndex === correctReviewIndex ? (
                            <i className="bi bi-check-lg" aria-hidden="true" />
                          ) : phase === "reviewing" &&
                            optionIndex === selectedReviewIndex &&
                            !result?.correct ? (
                            <i className="bi bi-x-lg" aria-hidden="true" />
                          ) : (
                            optionLetter(optionIndex)
                          )}
                        </span>

                        <span className="fiscal-quiz__option-text">
                          {option}
                        </span>

                        {phase === "playing" && selected && (
                          <i
                            className="bi bi-check-circle-fill fiscal-quiz__selected-icon"
                            aria-hidden="true"
                          />
                        )}

                        {phase === "reviewing" &&
                          result?.valid !== false &&
                          optionIndex === correctReviewIndex && (
                            <span className="fiscal-quiz__correct-label">
                              Correcta
                            </span>
                          )}
                      </button>
                    );
                  })}
                </div>

                {phase === "reviewing" && (
                  <div className="fiscal-quiz__review">
                    {(() => {
                      const result = resultByQuestion.get(
                        currentQuestion.originalId
                      );

                      if (!result || result.valid === false) {
                        return (
                          <div className="fiscal-quiz__review-block">
                            <h4>
                              <i
                                className="bi bi-info-circle"
                                aria-hidden="true"
                              />
                              {result?.omitted
                                ? "Pregunta sin responder"
                                : "Resultado no disponible"}
                            </h4>

                            <p>
                              {result?.message ||
                                "La API no devolvió el detalle de esta pregunta."}
                            </p>
                          </div>
                        );
                      }

                      return (
                        <>
                          <div
                            className={`fiscal-quiz__verdict ${
                              result.correct
                                ? "fiscal-quiz__verdict--correct"
                                : "fiscal-quiz__verdict--incorrect"
                            }`}
                          >
                            <i
                              className={`bi ${
                                result.correct
                                  ? "bi-check-circle-fill"
                                  : "bi-x-circle-fill"
                              }`}
                              aria-hidden="true"
                            />

                            <div>
                              <strong>
                                {result.correct
                                  ? "¡Respuesta correcta!"
                                  : "Respuesta incorrecta"}
                              </strong>

                              <span>
                                {result.correct
                                  ? "Sumaste 1 punto."
                                  : "Esta pregunta no suma puntos."}
                              </span>
                            </div>
                          </div>

                          {result.explanation && (
                            <div className="fiscal-quiz__review-block">
                              <h4>
                                <i
                                  className="bi bi-lightbulb"
                                  aria-hidden="true"
                                />
                                Explicación
                              </h4>
                              <p>{result.explanation}</p>
                            </div>
                          )}

                          <div className="fiscal-quiz__review-block fiscal-quiz__review-block--source">
                            <h4>
                              <i
                                className="bi bi-journal-text"
                                aria-hidden="true"
                              />
                              Fundamento y referencia
                            </h4>

                            <p>
                              {result.source ||
                                "No se proporcionó una fuente legal para esta pregunta."}
                            </p>
                          </div>
                        </>
                      );
                    })()}
                  </div>
                )}
              </article>

              <div className="fiscal-quiz__navigator">
                <FiscalQuizButton
                  variant="outline"
                  onClick={() => goToQuestion(currentIndex - 1)}
                  disabled={currentIndex === 0}
                >
                  <i className="bi bi-arrow-left" aria-hidden="true" />
                  Anterior
                </FiscalQuizButton>

                <div
                  className="fiscal-quiz__dots"
                  aria-label="Navegación de preguntas"
                >
                  {questions.map((question, index) => {
                    const result = resultByQuestion.get(question.originalId);

                    return (
                      <button
                        key={question.id}
                        type="button"
                        className={[
                          "fiscal-quiz__dot",
                          index === currentIndex ? "is-current" : "",
                          answers[question.id] !== undefined
                            ? "is-answered"
                            : "",
                          phase === "reviewing" && result?.correct
                            ? "is-correct"
                            : "",
                          phase === "reviewing" &&
                          result &&
                          !result.correct
                            ? "is-incorrect"
                            : "",
                        ]
                          .filter(Boolean)
                          .join(" ")}
                        onClick={() => goToQuestion(index)}
                        aria-label={`Ir a la pregunta ${index + 1}`}
                        aria-current={
                          index === currentIndex ? "step" : undefined
                        }
                      >
                        {index + 1}
                      </button>
                    );
                  })}
                </div>

                {currentIndex < questions.length - 1 ? (
                  <FiscalQuizButton
                    onClick={() => goToQuestion(currentIndex + 1)}
                  >
                    Siguiente
                    <i className="bi bi-arrow-right" aria-hidden="true" />
                  </FiscalQuizButton>
                ) : phase === "playing" ? (
                  <FiscalQuizButton onClick={submitQuiz}>
                    Calificar reto
                    <i className="bi bi-check2-circle" aria-hidden="true" />
                  </FiscalQuizButton>
                ) : (
                  <FiscalQuizButton onClick={resetQuiz}>
                    Terminar revisión
                    <i className="bi bi-check-lg" aria-hidden="true" />
                  </FiscalQuizButton>
                )}
              </div>

              <div className="fiscal-quiz__answer-status">
                {phase === "playing" ? (
                  <>
                    <span>
                      <i className="bi bi-check-circle" aria-hidden="true" />
                      {answeredCount} de {questions.length} respondidas
                    </span>

                    <span>
                      {questions.length - answeredCount} sin responder
                    </span>
                  </>
                ) : (
                  <span>
                    <i className="bi bi-info-circle" aria-hidden="true" />
                    Las respuestas correctas se muestran en verde cuando la
                    API proporciona el resultado.
                  </span>
                )}
              </div>
            </div>
          )}

        {phase === "finished" && grade && (
          <div className="fiscal-quiz__results">
            <span className="fiscal-quiz__results-icon">
              <i className="bi bi-trophy" aria-hidden="true" />
            </span>

            <span className="fiscal-quiz__eyebrow">RETO COMPLETADO</span>

            <h2>{resultMessage}</h2>

            <p className="fiscal-quiz__results-description">
              Revisa cada pregunta para conocer las respuestas correctas,
              estudiar sus explicaciones y consultar sus fuentes.
            </p>

            <div className="fiscal-quiz__score">
              <div
                className="fiscal-quiz__score-ring"
                style={{ "--score-progress": `${scorePercentage}%` }}
              >
                <div>
                  <strong>{grade.score}</strong>
                  <span>de {QUESTION_LIMIT}</span>
                </div>
              </div>

              <div className="fiscal-quiz__score-copy">
                <strong>{scorePercentage}%</strong>
                <span>Calificación final</span>
                <small>
                  {grade.score} {grade.score === 1 ? "acierto" : "aciertos"} de{" "}
                  {QUESTION_LIMIT} preguntas
                </small>
              </div>
            </div>

            <div className="fiscal-quiz__result-stats">
              <div>
                <i className="bi bi-check-circle" aria-hidden="true" />
                <strong>{grade.score}</strong>
                <span>Correctas</span>
              </div>

              <div>
                <i className="bi bi-x-circle" aria-hidden="true" />
                <strong>{QUESTION_LIMIT - grade.score}</strong>
                <span>Sin acierto</span>
              </div>

              <div>
                <i className="bi bi-journal-text" aria-hidden="true" />
                <strong>{QUESTION_LIMIT}</strong>
                <span>Evaluadas</span>
              </div>
            </div>

            <div className="fiscal-quiz__actions fiscal-quiz__actions--center">
              <FiscalQuizButton onClick={reviewAnswers}>
                <i className="bi bi-search" aria-hidden="true" />
                Revisar respuestas
              </FiscalQuizButton>

              <FiscalQuizButton variant="outline" onClick={loadQuiz}>
                <i className="bi bi-arrow-repeat" aria-hidden="true" />
                Jugar de nuevo
              </FiscalQuizButton>

              <FiscalQuizButton variant="outline" onClick={resetQuiz}>
                <i className="bi bi-house" aria-hidden="true" />
                Volver al inicio
              </FiscalQuizButton>
            </div>

            <p className="fiscal-quiz__privacy-note">
              <i className="bi bi-shield-check" aria-hidden="true" />
              Tu resultado solo existe durante esta sesión del cuestionario.
            </p>
          </div>
        )}

        <footer className="fiscal-quiz__footer">
          <span>CONOCIMIENTO · ANÁLISIS · CRITERIO</span>
          <span>
            QUIZ FISCAL <i className="bi bi-dot" aria-hidden="true" /> 01
          </span>
        </footer>
      </div>
    </section>
  );
}