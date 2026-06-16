import { useState } from "react";

function Contact() {
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Mensaje enviado");
    setMessage("");
  };

  return (
    <section>
      <h2>Contacto</h2>

      <form onSubmit={handleSubmit}>
        <textarea
          value={message}
          onChange={(e) =>
            setMessage(e.target.value)
          }
          placeholder="Escribe tu mensaje"
          rows="5"
        />

        <br />

        <button type="submit">
          Enviar
        </button>
      </form>
    </section>
  );
}

export default Contact;