import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../contexts/AuthContext";

const API_URL = import.meta.env.VITE_API_URL || "";

function MessagesPage() {
    const { token, logout } = useContext(AuthContext);
    const [mensajes, setMensajes] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchMensajes = async () => {
            try {
                setCargando(true);
                setError(null);
                const res = await fetch(`${API_URL}/api/messages`, {
                    headers: { Authorization: `Bearer ${token}` },
                });
                const data = await res.json().catch(() => ({}));
                if (res.status === 401) logout();
                if (!res.ok) throw new Error(data.message || "No se pudieron cargar las consultas");
                setMensajes(data.messages || []);
            } catch (err) {
                setError(err.message);
            } finally {
                setCargando(false);
            }
        };

        fetchMensajes();
    }, [token, logout]);

    if (cargando) {
        return <h2 className="mensaje-estado">Cargando consultas...</h2>;
    }
    
    if (error) {
        return <h2 className="mensaje-estado">Error al cargar las consultas:<br />{error}</h2>;
    }

    return (
        <section>
            <h1>Consultas recibidas</h1>
            {mensajes.length === 0 ? (
                <h2 className="mensaje-estado">No hay consultas recibidas</h2>
            ) : mensajes.map((mensaje) => (
                <article className="consulta-admin" key={mensaje._id}>
                    <h2>{mensaje.nombre}</h2>
                    <p><a href={`mailto:${mensaje.correo}`}>{mensaje.correo}</a></p>
                    <p>{mensaje.mensaje}</p>
                    <time dateTime={mensaje.createdAt}>
                        {new Date(mensaje.createdAt).toLocaleString("es-AR")}
                    </time>
                </article>
            ))}
        </section>
    );
}

export default MessagesPage;