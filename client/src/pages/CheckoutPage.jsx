import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";
import { CartContext } from "../contexts/CartContext";
import { API_URL } from "../api.js";

function CheckoutPage() {
    const { token } = useContext(AuthContext);
    const { carrito, totalPrecio, vaciarCarrito, cantidad } = useContext(CartContext);
    const [error, setError] = useState(null);
    const [enviando, setEnviando] = useState(false);
    const navigate = useNavigate();

    async function finalizarCompra() {
        setError(null);
        setEnviando(true);
        try {
            const res = await fetch(`${API_URL}/api/orders`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({
                    items: carrito.map((item) => ({
                        producto: item._id,
                        cantidad: item.cantidad,
                    })),
                }),
            });
            const data = await res.json();
            if (!res.ok) {
                throw new Error(data.message || "No se pudo crear el pedido");
            }
            vaciarCarrito();
            navigate("/mis-pedidos", { replace: true });
        } catch (err) {
            console.error("Error al crear el pedido:", err);
            setError(err.message);
        } finally {
            setEnviando(false);
        }
    }

    return (
        <section id="contenedor-checkout">
            <h2>Confirmar pedido</h2>
            {cantidad === 0 ? (
                <h2 className="mensaje-estado">El carrito está vacío.</h2>
            ) : (
                <>
                    <ul className="lista-checkout">
                        {carrito.map((item) => (
                            <li key={item._id} className="item-checkout">
                                <img src={item.imagenUrl} alt={item.nombre} className="imagen-checkout" />
                                <div className="info-checkout">
                                    <p>{item.nombre}</p>
                                    <p>
                                        {item.cantidad} x ${Number(item.precio).toLocaleString("es-AR")}
                                    </p>
                                </div>
                                <span className="subtotal-checkout">Subtotal: ${(item.cantidad * item.precio).toLocaleString("es-AR")}</span>
                            </li>
                        ))}
                    </ul>

                    <div className="resumen-checkout">
                        <p className="total-checkout">Total estimado: ${totalPrecio.toLocaleString("es-AR")}</p>
                        <p>El stock y el total final se validan al confirmar el pedido.</p>

                        <button className="boton-primario" type="button" onClick={finalizarCompra} disabled={enviando}>
                            {enviando ? "Procesando pedido..." : "Confirmar pedido"}
                        </button>
                    </div>
                </>
            )}

            {error && <h2 className="mensaje-estado">Error al confirmar el pedido: {error}</h2>}
        </section>
    );
}

export default CheckoutPage;
