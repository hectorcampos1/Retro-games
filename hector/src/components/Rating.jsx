import { useState } from "react";

function Rating() {
  const [rating, setRating] = useState(0);

  return (
    <section>
      <h2>Valora nuestro sitio</h2>

      <div>
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            onClick={() => setRating(star)}
          >
            {star <= rating ? "⭐" : "☆"}
          </button>
        ))}
      </div>

      <p>
        Puntuación seleccionada: {rating}/5
      </p>
    </section>
  );
}

export default Rating;