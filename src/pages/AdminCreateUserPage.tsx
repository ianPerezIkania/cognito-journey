import { useState } from "react";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:3000/api/v1/me";

export const AdminCreateUserPage = () => {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [roleCode, setRoleCode] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    setError(null);
    setLoading(true);

    try {
      const res = await fetch(`${API_BASE_URL}/admin/users`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          name: name || null,
          roleCode: roleCode || null,
          sendEmail: true,
        }),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(body?.message ?? "Error al crear usuario");
      }

      setMessage("Usuario creado correctamente. Cognito enviará el correo con la contraseña temporal.");
      setEmail("");
      setName("");
      setRoleCode("");
    } catch (err: any) {
      console.error(err);
      setError(err?.message ?? "Error inesperado al crear usuario");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <h1 style={{ marginBottom: "16px" }}>Crear nuevo usuario</h1>

      <form
        onSubmit={handleSubmit}
        style={{ display: "flex", flexDirection: "column", gap: "8px" }}
      >
        <label>
          Correo electrónico
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{ width: "100%", padding: "8px", marginTop: "4px" }}
          />
        </label>

        <label>
          Nombre (opcional)
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{ width: "100%", padding: "8px", marginTop: "4px" }}
          />
        </label>

        <label>
          Rol (código opcional)
          <input
            type="text"
            value={roleCode}
            onChange={(e) => setRoleCode(e.target.value)}
            placeholder="ADMIN, LAWYER, etc."
            style={{ width: "100%", padding: "8px", marginTop: "4px" }}
          />
        </label>

        <button
          type="submit"
          style={{ marginTop: "8px", padding: "8px" }}
          disabled={loading}
        >
          {loading ? "Creando..." : "Crear usuario"}
        </button>
      </form>

      {message && (
        <p style={{ marginTop: "12px", color: "green", fontSize: "0.9rem" }}>
          {message}
        </p>
      )}
      {error && (
        <p style={{ marginTop: "12px", color: "red", fontSize: "0.9rem" }}>
          {error}
        </p>
      )}
    </>
  );
};
