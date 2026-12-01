import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../contexts/AuthContext.js";
import { API_URL } from "../api.js";

function ProfilePage() {
    const { token, logout } = useContext(AuthContext);
    const [perfil, setPerfil] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchPerfil = async () => {
            setCargando(true);
            setError(null);
            try {
                const res = await fetch(`${API_URL}/api/users/profile`, {
                    headers: { Authorization: `Bearer ${token}` },
                });
                if (res.status === 401) {
                    logout();
                    return;
                }
                const data = await res.json();
                if (!res.ok) {
                    throw new Error(data.message || "No se pudo cargar el perfil");
                }
                setPerfil(data);
            } catch (err) {
                console.error("Error al cargar el perfil:", err);
                setError(err.message);
            } finally {
                setCargando(false);
            }
        };

        fetchPerfil();
    }, [token, logout]);

    if (cargando) {
        return <h2 className="mensaje-estado">Cargando perfil...</h2>;
    }

    if (error) {
        return (
            <h2 className="mensaje-estado">
                Error al cargar el perfil:
                <br />
                {error}
            </h2>
        );
    }

    return (
        <section id="contenedor-perfil">
            <h2>Mi perfil</h2>
            <div className="tarjeta-perfil">
                <p>
                    <strong>Nombre:</strong> {perfil.username}
                </p>
                <p>
                    <strong>Email:</strong> {perfil.email}
                </p>
                <p>
                    <strong>Rol:</strong> {perfil.rol}
                </p>
            </div>
        </section>
    );
}

export default ProfilePage;
