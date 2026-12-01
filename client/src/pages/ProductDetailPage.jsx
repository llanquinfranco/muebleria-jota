import { useContext, useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import ProductDetail from "../components/ProductDetail";
import { AuthContext } from "../contexts/AuthContext";
import { API_URL } from "../api.js";

function ProductDetailPage({ cargarProductos }) {
    const { id } = useParams();
    const navigate = useNavigate();
    const { token } = useContext(AuthContext);
    const [producto, setProducto] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [eliminando, setEliminando] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchProducto = async () => {
            setCargando(true);
            setError(null);
            try {
                const res = await fetch(`${API_URL}/api/products/${id}`);
                const data = await res.json();
                if (!res.ok) {
                    throw new Error(data.message || "No se pudo cargar el producto");
                }
                setProducto(data);
            } catch (err) {
                console.error("Error al cargar el detalle:", err);
                setError(err.message);
            } finally {
                setCargando(false);
            }
        };

        fetchProducto();
    }, [id]);

    const handleDelete = async () => {
        setError(null);
        setEliminando(true);
        try {
            const res = await fetch(`${API_URL}/api/products/${id}`, {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            const data = await res.json();
            if (!res.ok) {
                throw new Error(data.message || "No se pudo eliminar el producto");
            }
            await cargarProductos?.();
            navigate("/productos");
        } catch (err) {
            console.error("Error al eliminar el producto:", err);
            setError(err.message);
        } finally {
            setEliminando(false);
        }
    };

    if (cargando) {
        return <h2 className="mensaje-estado">Cargando detalle del producto...</h2>;
    }

    if (error) {
        return (
            <h2 className="mensaje-estado">
                Error al cargar el detalle del producto:
                <br />
                {error}
            </h2>
        );
    }

    return (
        <>
            <ProductDetail producto={producto} handleDelete={handleDelete} eliminando={eliminando} error={error}/>
        </>
    );
}

export default ProductDetailPage;
