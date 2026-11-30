import { useContext } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";

function ProtectedRoute({ children, soloAdmin = false }) {
    const { currentUser, cargando } = useContext(AuthContext);
    const location = useLocation();

    if (cargando) {
        return <h2 className="mensaje-estado">Verificando sesión...</h2>;
    }

    if (!currentUser) {
        return <Navigate to="/login" replace state={{ desde: location.pathname }} />;
    }

    if (soloAdmin && currentUser.rol !== "admin") {
        return <h2 className="mensaje-estado">Necesitás ser administrador para ver esta página</h2>;
    }

    return children;
}

export default ProtectedRoute;
