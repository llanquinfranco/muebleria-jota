import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../contexts/AuthContext";
import { API_URL } from "../api.js";

function MyOrdersPage() {
    const { token } = useContext(AuthContext);
    const [pedidos, setPedidos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchPedidos = async () => {
            setCargando(true);
            setError(null);
            try {
                const res = await fetch(`${API_URL}/api/orders/my`, {
                    headers: { Authorization: `Bearer ${token}` },
                });
                const data = await res.json();
                if (!res.ok) {
                    throw new Error(data.message || "No se pudieron cargar los pedidos");
                }
                setPedidos(data);
            } catch (err) {
                console.error("Error al cargar los pedidos:", err);
                setError(err.message);
            } finally {
                setCargando(false);
            }
        };

        fetchPedidos();
    }, [token]);

    if (cargando) {
        return <h2 className="mensaje-estado">Cargando pedidos...</h2>;
    }
    if (error) {
        return (
            <h2 className="mensaje-estado">
                Error al cargar los pedidos:
                <br />
                {error}
            </h2>
        );
    }

    return (
        <section>
            <h2>Mis pedidos</h2>
            {pedidos.length === 0 ? (
                <h2 className="mensaje-estado">Todavía no tenés pedidos realizados</h2>
            ) : (
                pedidos.map((pedido) => (
                    <article key={pedido._id}>
                        <h3>Pedido {pedido._id}</h3>
                        <p>Estado: {pedido.estado}</p>
                        {pedido.items.map((item, index) => (
                            <p key={`${pedido._id}-${index}`}>
                                {item.nombre} — {item.cantidad} x ${item.precio.toLocaleString("es-AR")}
                            </p>
                        ))}
                        <p>Total: ${pedido.total.toLocaleString("es-AR")}</p>
                    </article>
                ))
            )}
        </section>
    );
}

export default MyOrdersPage;
