import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Inventory from "./pages/Inventory";
import Shuttle from "./pages/Shuttle";
import Admin from "./pages/Admin";
import Auditor from "./pages/Auditor";

function App() {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");
  const page = window.location.pathname;

  if (!token) return <Login />;

  const linkStyle = {
    color: "white",
    textDecoration: "none",
  };

  return (
    <div>
      <nav
        style={{
          padding: 15,
          background: "#1e293b",
          display: "flex",
          gap: 20,
          flexWrap: "wrap",
          alignItems: "center",
        }}
      >
        <a href="/" style={linkStyle}>
          Dashboard
        </a>

        {(role === "ADMIN" || role === "TECHNICIAN") && (
          <a href="/inventory" style={linkStyle}>
            Inventory
          </a>
        )}

        <a href="/shuttle" style={linkStyle}>
          Shuttle
        </a>

        {role === "AUDITOR" && (
          <a href="/auditor" style={linkStyle}>
            Auditor Dashboard
          </a>
        )}

        {role === "ADMIN" && (
          <a href="/admin" style={linkStyle}>
            Admin Panel
          </a>
        )}

        <button
          onClick={() => {
            localStorage.clear();
            window.location.href = "/";
          }}
        >
          Logout
        </button>
      </nav>

      {page === "/inventory" && (role === "ADMIN" || role === "TECHNICIAN") ? (
        <Inventory />
      ) : page === "/shuttle" ? (
        <Shuttle />
      ) : page === "/auditor" && role === "AUDITOR" ? (
        <Auditor />
      ) : page === "/admin" && role === "ADMIN" ? (
        <Admin />
      ) : (
        <Dashboard />
      )}
    </div>
  );
}

export default App;
