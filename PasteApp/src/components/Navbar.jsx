function Navbar({ darkMode, setDarkMode }) {
  return (
    <nav className="navbar">
      <h2>📝 NoteSaver</h2>

      <button onClick={() => setDarkMode(!darkMode)}>
        {darkMode ? "☀ Light" : "🌙 Dark"}
      </button>
    </nav>
  );
}

export default Navbar;