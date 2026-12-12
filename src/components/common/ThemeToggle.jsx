import { useNotification } from "../../hooks/useNotification";

function ThemeToggle({ isDark, setIsDark }) {

  const notification = useNotification();

  const toggleTheme = () => {

    const newTheme = !isDark;

    setIsDark(newTheme);

    localStorage.setItem(
      "theme",
      newTheme ? "dark" : "light"
    );

    window.dispatchEvent(
      new Event("themechange")
    );

    notification.info({
      title: "Tema actualizado",
      description:
        "Si algunos elementos visuales no se actualizan correctamente, puedes volver a cargar la página presionando Ctrl + R en Windows o ⌘ + R en Mac para aplicar todos los cambios de estilo.",
      placement: "topRight",
      duration: 5,
      showProgress: true,
      pauseOnHover: true,
      closable: true,
      className: "welcome-notification",
    });

  };


  return (
    <button
      type="button"
      className={`theme-toggle ${isDark ? "dark" : "light"}`}
      onClick={toggleTheme}
      aria-label={
        isDark
          ? "Cambiar a modo claro"
          : "Cambiar a modo oscuro"
      }
    >

      <span className="theme-toggle-icon">

        <i
          className={`bi ${
            isDark
              ? "bi-moon-stars-fill"
              : "bi-sun-fill"
          }`}
        ></i>

      </span>

      <span className="theme-toggle-label">

        {isDark
          ? "DARK"
          : "LIGHT"
        }

      </span>

    </button>
  );

}

export default ThemeToggle;
