
function ThemeToggle({ isDark, setIsDark }) {

  const toggleTheme = () => {
    const newTheme = !isDark;

    // Guardar el nuevo tema
    localStorage.setItem(
      "theme",
      newTheme ? "dark" : "light"
    );

    // Actualizar el estado
    setIsDark(newTheme);

    // Notificar el cambio de tema
    window.dispatchEvent(
      new Event("themechange")
    );

    // Recargar la página para aplicar todos los estilos
    window.location.reload();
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
        {isDark ? "DARK" : "LIGHT"}
      </span>
    </button>
  );
}

export default ThemeToggle;
