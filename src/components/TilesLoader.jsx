
import {
  useEffect,
  useMemo,
  useRef,
  useState
} from "react";

import "../styles/tiles-loader.css";


/* ============================================================
   CONFIGURACIÓN
============================================================ */

const SHORT_SIDE = 7;
const INK_WINDOW = 0.04;

const LOAD_DURATION = 6;
const REVEAL_DURATION = 0.8;
const FADE_DURATION = 0.2;

const DEFAULT_BACKGROUND = "#EEEAE3";
const DEFAULT_ACCENT = "#151412";


/* ============================================================
   GENERADOR ALEATORIO DETERMINISTA
============================================================ */

function createRandom(seed) {
  let a = seed >>> 0;

  return function () {
    a = (a + 0x6d2b79f5) >>> 0;

    let t = a;

    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);

    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}


/* ============================================================
   FUNCIONES MATEMÁTICAS
============================================================ */

function clamp(value) {
  return Math.max(0, Math.min(1, value));
}


function segment(value, start, end) {
  return clamp(
    (value - start) /
    Math.max(0.000001, end - start)
  );
}


function easeOutCubic(value) {
  return 1 - Math.pow(1 - value, 3);
}


function easeInOutCubic(value) {
  return value < 0.5
    ? 4 * value * value * value
    : 1 - Math.pow(-2 * value + 2, 3) / 2;
}


/* ============================================================
   COMPONENTE TILES LOADER
============================================================ */

function TilesLoader({
  background = DEFAULT_BACKGROUND,
  accent = DEFAULT_ACCENT,
  onComplete
}) {

  /* ==========================================================
     CUADRÍCULA
  ========================================================== */

  const [grid, setGrid] = useState({
    cols: 11,
    rows: 7
  });

  const { cols, rows } = grid;

  const count = cols * rows;


  /* ==========================================================
     REFERENCIAS
  ========================================================== */

  const rootRef = useRef(null);

  const tileRefs = useRef([]);
  const paperRefs = useRef([]);

  const counterRef = useRef(null);
  const percentageRef = useRef(null);

  const gridRef = useRef(null);
  const orderRef = useRef(null);

  const onCompleteRef = useRef(null);


  /* ==========================================================
     ORDEN ALEATORIO DE MOSAICOS
  ========================================================== */

  const order = useMemo(() => {
    const random = createRandom(count * 7919 + 13);

    return Array.from(
      { length: count },
      () => random() * (1 - INK_WINDOW)
    );
  }, [count]);


  /* ==========================================================
     ACTUALIZAR REFERENCIAS
  ========================================================== */

  useEffect(() => {
    gridRef.current = grid;
    orderRef.current = order;
    onCompleteRef.current = onComplete;

  }, [grid, order, onComplete]);


  /* ==========================================================
     ADAPTAR CUADRÍCULA AL TAMAÑO DE PANTALLA
  ========================================================== */

  useEffect(() => {
    const root = rootRef.current;

    if (!root) return undefined;

    const resizeGrid = () => {
      const width = root.offsetWidth;
      const height = root.offsetHeight;

      if (!width || !height) return;

      const cell =
        Math.min(width, height) / SHORT_SIDE;

      const next = {
        cols: Math.max(
          1,
          Math.round(width / cell)
        ),

        rows: Math.max(
          1,
          Math.round(height / cell)
        )
      };

      setGrid((previous) => {
        if (
          previous.cols === next.cols &&
          previous.rows === next.rows
        ) {
          return previous;
        }

        return next;
      });
    };

    resizeGrid();

    const observer = new ResizeObserver(resizeGrid);

    observer.observe(root);

    return () => {
      observer.disconnect();
    };

  }, []);


  /* ============================================================
     MOTOR PRINCIPAL DE ANIMACIÓN
  ============================================================ */

  useEffect(() => {
    const root = rootRef.current;

    if (!root) return undefined;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const revealDuration = reducedMotion
      ? 0.4
      : REVEAL_DURATION;

    const loadDuration = reducedMotion
      ? 1
      : LOAD_DURATION;

    /* ----------------------------------------------------------
       VARIABLES DE ANIMACIÓN
    ---------------------------------------------------------- */

    let time = 0;

    let progress = 0;

    let displayedValue = 0;

    let revealAt = -1;

    let reveal = 0;

    let finished = false;

    let lastFrame = -1;

    let animationFrame = 0;

    let fadeTimeout = null;


    /* ========================================================
       DIBUJAR MOSAICOS Y CONTADOR
    ======================================================== */

    const draw = () => {
      const currentGrid = gridRef.current;
      const currentOrder = orderRef.current;

      if (!currentGrid || !currentOrder) return;

      const currentCols = currentGrid.cols;
      const currentRows = currentGrid.rows;

      const currentCount =
        currentCols * currentRows;


      /* ------------------------------------------------------
         MOSAICOS DE CARGA
      ------------------------------------------------------ */

      for (let i = 0; i < currentCount; i++) {
        const paper = paperRefs.current[i];

        if (paper) {
          const ink = segment(
            progress,
            currentOrder[i],
            currentOrder[i] + INK_WINDOW
          );

          paper.style.opacity = String(1 - ink);
        }


        /* ----------------------------------------------------
           REVELACIÓN DIAGONAL
        ---------------------------------------------------- */

        const tile = tileRefs.current[i];

        if (!tile) continue;

        const column = i % currentCols;
        const row = Math.floor(i / currentCols);

        const diagonal =
          0.5 *
          (
            currentCols > 1
              ? column / (currentCols - 1)
              : 0
          )
          +
          0.5 *
          (
            currentRows > 1
              ? (currentRows - 1 - row) /
                (currentRows - 1)
              : 0
          );

        const revealProgress = easeInOutCubic(
          segment(
            reveal,
            diagonal * 0.55,
            diagonal * 0.55 + 0.45
          )
        );

        tile.style.transform =
          `scale(${1 - revealProgress})`;
      }


      /* ------------------------------------------------------
         CONTADOR
      ------------------------------------------------------ */

      const percentage = percentageRef.current;

      if (percentage) {
        const text = String(displayedValue);

        if (percentage.textContent !== text) {
          percentage.textContent = text;
        }
      }


      /* ------------------------------------------------------
         OPACIDAD DEL CONTADOR
      ------------------------------------------------------ */

      const counter = counterRef.current;

      if (counter) {
        const visible = easeOutCubic(
          segment(time, 0.1, 0.8)
        );

        const hidden = 1 - segment(
          reveal,
          0,
          0.15
        );

        counter.style.opacity = String(
          visible * hidden
        );
      }
    };


    /* ========================================================
       PREPARAR OVERLAY
    ======================================================== */

    root.style.opacity = "1";
    root.style.visibility = "visible";
    root.style.pointerEvents = "auto";
    root.style.transition = "none";

    draw();


    /* ========================================================
       CICLO REQUEST ANIMATION FRAME
    ======================================================== */

    const tick = (timestamp) => {
      if (finished) return;

      const delta = lastFrame < 0
        ? 0
        : Math.min(
            0.05,
            (timestamp - lastFrame) / 1000
          );

      lastFrame = timestamp;

      time += delta;


      /* ======================================================
         FASE 1: CARGA Y CONTADOR
      ====================================================== */

      if (revealAt < 0) {

        progress = clamp(
          time / loadDuration
        );

        const targetValue = Math.floor(
          progress * 100
        );

        displayedValue = Math.max(
          displayedValue,
          Math.min(100, targetValue)
        );


        /* ----------------------------------------------------
           FINALIZAR CARGA
        ---------------------------------------------------- */

        if (time >= loadDuration) {
          progress = 1;
          displayedValue = 100;

          revealAt = time;
        }
      }


      /* ======================================================
         FASE 2: REVELACIÓN DIAGONAL
      ====================================================== */

      if (revealAt >= 0) {
        reveal = clamp(
          (time - revealAt) /
          revealDuration
        );
      }


      /* ======================================================
         ACTUALIZAR PANTALLA
      ====================================================== */

      draw();


      /* ======================================================
         FASE 3: DESAPARICIÓN DEL OVERLAY
      ====================================================== */

      if (
        revealAt >= 0 &&
        time - revealAt >= revealDuration
      ) {
        finished = true;

        root.style.transition =
          `opacity ${FADE_DURATION}s ease`;

        root.style.opacity = "0";
        root.style.pointerEvents = "none";

        fadeTimeout = window.setTimeout(() => {
          root.style.visibility = "hidden";

          /*
           * Avisar a AOS que el loader terminó.
           */

          window.dispatchEvent(
            new CustomEvent("tiles-loader:complete")
          );

          /*
           * Ejecutar callback de finalización.
           */

          if (
            typeof onCompleteRef.current === "function"
          ) {
            onCompleteRef.current();
          }

        }, FADE_DURATION * 1000);

        return;
      }


      /* ------------------------------------------------------
         SIGUIENTE FRAME
      ------------------------------------------------------ */

      animationFrame = requestAnimationFrame(tick);
    };


    animationFrame = requestAnimationFrame(tick);


    /* ========================================================
       LIMPIEZA
    ======================================================== */

    return () => {
      finished = true;

      cancelAnimationFrame(animationFrame);

      if (fadeTimeout !== null) {
        clearTimeout(fadeTimeout);
      }
    };

  }, []);


  /* ============================================================
     RENDERIZADO
  ============================================================ */

  return (
    <div
      ref={rootRef}
      className="tiles-loader"
      role="status"
      aria-label="Cargando página"
      style={{
        "--tiles-background": background,
        "--tiles-accent": accent
      }}
    >

      {/* MOSAICOS */}

      {Array.from(
        { length: count },
        (_, index) => {
          const column = index % cols;
          const row = Math.floor(index / cols);

          return (
            <div
              key={`${cols}x${rows}-${index}`}
              ref={(element) => {
                tileRefs.current[index] = element;
              }}
              className="tiles-loader-tile"
              style={{
                left: `${(column * 100) / cols}%`,
                top: `${(row * 100) / rows}%`,
                width: `calc(${100 / cols}% + 1px)`,
                height: `calc(${100 / rows}% + 1px)`
              }}
            >

              <div
                ref={(element) => {
                  paperRefs.current[index] = element;
                }}
                className="tiles-loader-paper"
              />

            </div>
          );
        }
      )}


      {/* CONTADOR CENTRAL */}

      <div
        ref={counterRef}
        className="tiles-loader-counter"
        aria-hidden="true"
      >

        <span className="tiles-loader-number">

          <span ref={percentageRef}>
            0
          </span>

          <span className="tiles-loader-symbol">
            %
          </span>

        </span>

      </div>

    </div>
  );
}


export default TilesLoader;
