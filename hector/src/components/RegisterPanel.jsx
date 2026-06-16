import { useState } from "react";

function RegisterPanel({ onClose, onLogin }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const user = {
      name,
      email,
    };

    localStorage.setItem(
      "currentUser",
      JSON.stringify(user)
    );

    onLogin(user);
  };

  return (
    <div className="modal">
      <div className="modal-content">
        <button onClick={onClose}>
          ✕
        </button>

        <h2>Crear Cuenta</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Nombre"
            value={name}
            onChange={(e) =>
              setName(e.target.value)
            }
            required
          />

          <input
            type="email"
            placeholder="Correo"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            required
          />

          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
            required
          />

          <button type="submit">
            Registrar
          </button>
        </form>
      </div>
    </div>
  );
}

export default RegisterPanel;