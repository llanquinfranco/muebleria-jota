import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../contexts/AuthContext.js";
import { Link, useNavigate } from "react-router-dom";
import { API_URL } from "../api.js";

function ProfilePage() {
    const { token, logout } = useContext(AuthContext);
    const [perfil, setPerfil] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    function formatearFecha(fechaIso, conHora = false) {
        const opciones = { day: "numeric", month: "long", year: "numeric" };
        if (conHora) {
            opciones.hour = "2-digit";
            opciones.minute = "2-digit";
        }
        return new Date(fechaIso).toLocaleDateString("es-AR", opciones);
    }
    
    const handleLogout = () => {
        logout();
        navigate("/", { replace: true });
    };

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
            <dl className="tarjeta-perfil">
                <dt>Nombre</dt>
                <dd>{perfil.nombre}</dd>

                <dt>Email</dt>
                <dd>{perfil.email}</dd>

                <dt>Tipo de cuenta</dt>
                <dd>{perfil.rol === "admin" ? "Administrador" : "Cliente"}</dd>

                {perfil.createdAt && (
                    <>
                        <dt>Cliente desde</dt>
                        <dd>{formatearFecha(perfil.createdAt)}</dd>
                    </>
                )}
            </dl>
            <div>
                <Link className="boton-primario" to="/mis-pedidos">
                    Ver mis pedidos
                </Link>
                <button className="boton-secundario" type="button" onClick={handleLogout}>
                    Cerrar sesión
                </button>
            </div>
        </section>
    );
}

export default ProfilePage;
