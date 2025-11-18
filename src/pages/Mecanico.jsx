import { useState, useEffect } from "react";

export default function Mecanico() {
  const mensajes = [
    "¡Hola!",
    "¿Cómo estás?",
    "Siguiente mensaje...",
    "Y otro más!",
    "Jajaajjaaj",
    "Te quiero",
    "Como amigo pero",
    "xd",
  ];

  const [mensaje, setMensaje] = useState([]);
  const [index, setIndex] = useState(0);

  const [input, setInput] = useState("");

  useEffect(() => {
    if (index >= mensajes.length) return;

    const timeout = setTimeout(() => {
      setMensaje((prev) => [...prev, { text: mensajes[index], from: "bot" }]);
      setIndex(index + 1);
    }, 3000);

    return () => clearTimeout(timeout);
  }, [index]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    setMensaje((prev) => [...prev, { text: input, from: "yo" }]);
    setInput("");
  };

  return (
    <>
      <div className="flex flex-col items-center w-full">
        <nav className="bg-gray-700 text-white w-full p-3">Mecánico</nav>

        <main className="border w-full p-5 flex flex-col gap-4">
          <ul className="flex flex-col gap-2">
            {mensaje.map((msg, i) => (
              <li
                key={i}
                className={`text-lg p-2 rounded w-fit max-w-[70%] ${
                  msg.from === "bot"
                    ? "bg-gray-200 self-start"
                    : "bg-blue-500 text-white self-end"
                }`}
              >
                {msg.text}
              </li>
            ))}
          </ul>

          <form onSubmit={handleSubmit} className="flex gap-2 mt-4">
            <input
              type="text"
              placeholder="Escribe tu mensaje"
              className="border p-2 flex-1"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button className="bg-blue-600 text-white px-4 rounded">
              Enviar
            </button>
          </form>
        </main>
      </div>
    </>
  );
}
