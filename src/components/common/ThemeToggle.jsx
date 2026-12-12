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
        "Si algunos elementos visuales no se actualizan correctamente, puedes recargar la página usando Ctrl + F5 en Windows o ⌘ + Shift + R en Mac para actualizar los estilos y recursos.",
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
