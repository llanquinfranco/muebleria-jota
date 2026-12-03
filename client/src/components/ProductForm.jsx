import { useState, useEffect, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext.js";
import { API_URL } from "../api.js";

const crearDetalleVacio = () => ({ clave: "", valor: "" });

const crearEstadoVacio = () => ({
    nombre: "",
    categoria: "",
    precio: "",
    imagenUrl: "",
    descripcion: "",
    detalles: [crearDetalleVacio()],
    destacado: false,
    stock: "",
});

function convertirDetalles(detalles) {
    const filas = Object.entries(detalles ?? {}).map(([clave, valor]) => ({ clave, valor }));
    return filas.length > 0 ? filas : [crearDetalleVacio()];
}

function ProductForm({ cargarProductos }) {
    const { id } = useParams();
    const navigate = useNavigate();
    const esEdicion = Boolean(id);
    const { token } = useContext(AuthContext);
    const [enviado, setEnviado] = useState(false);
    const [formData, setFormData] = useState(crearEstadoVacio);
    const [cargando, setCargando] = useState(esEdicion);
    const [enviando, setEnviando] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!esEdicion) {
            setTimeout(() => setFormData(crearEstadoVacio()), 0);
            return;
        }

        const fetchProducto = async () => {
            setCargando(true);
            setError(null);
            try {
                const res = await fetch(`${API_URL}/api/products/${id}`);
                const data = await res.json();
                if (!res.ok) {
                    throw new Error(data.message || "No se pudo cargar el producto");
                }
                setFormData({
                    nombre: data.nombre ?? "",
                    categoria: data.categoria ?? "",
                    precio: data.precio ?? "",
                    imagenUrl: data.imagenUrl ?? "",
                    descripcion: data.descripcion ?? "",
                    detalles: convertirDetalles(data.detalles),
                    destacado: data.destacado ?? false,
                    stock: data.stock ?? 0,
                });
            } catch (err) {
                console.error("Error al cargar el producto:", err);
                setError(err.message);
            } finally {
                setCargando(false);
            }
        };

        fetchProducto();
    }, [id, esEdicion]);

    const handleChange = (e) => {
        const { name, type, value, checked } = e.target;
        setFormData((previo) => ({
            ...previo,
            [name]: type === "checkbox" ? checked : value,
        }));
    };

    const agregarDetalle = () => {
        setFormData((anterior) => ({
            ...anterior,
            detalles: [...anterior.detalles, crearDetalleVacio()],
        }));
    };

    const quitarDetalle = (indice) => {
        setFormData((anterior) => ({
            ...anterior,
            detalles: anterior.detalles.filter((_, i) => i !== indice),
        }));
    };

    const handleDetalleChange = (indice, campo, valor) => {
        setFormData((anterior) => ({
            ...anterior,
            detalles: anterior.detalles.map((detalle, i) => (i === indice ? { ...detalle, [campo]: valor } : detalle)),
        }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError(null);
        setEnviado(false);

        const filaIncompleta = formData.detalles.some(({ clave, valor }) => Boolean(clave.trim()) !== Boolean(valor.trim()));
        if (filaIncompleta) {
            setError("Completá tanto la característica como su valor, o dejá ambos vacíos.");
            return;
        }
        const objetoDetalles = {};
        for (const { clave, valor } of formData.detalles) {
            const claveLimpia = clave.trim();
            const valorLimpio = valor.trim();
            if (!claveLimpia || !valorLimpio) continue;
            const claveCamelCase = claveLimpia
                .split(/\s+/)
                .map((palabra, indice) => (indice === 0 ? palabra.toLowerCase() : palabra.charAt(0).toUpperCase() + palabra.slice(1).toLowerCase()))
                .join("");
            objetoDetalles[claveCamelCase] = valorLimpio;
        }

        setEnviando(true);
        try {
            // Definimos dinámicamente si es un POST (crear) o PUT (editar)
            const url = esEdicion ? `${API_URL}/api/products/${id}` : `${API_URL}/api/products`;
            const method = esEdicion ? "PUT" : "POST";
            const res = await fetch(url, {
                method,
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    ...formData,
                    precio: Number(formData.precio),
                    stock: Number(formData.stock),
                    detalles: objetoDetalles,
                }),
            });
            const data = await res.json();
            if (!res.ok) {
                throw new Error(data.message || (esEdicion ? "No se pudo actualizar el producto" : "No se pudo crear el producto"));
            }

            setEnviado(true);
            await cargarProductos?.();
        } catch (err) {
            console.error("Error al crear/modificar un producto:", err);
            setError(err.message);
        } finally {
            setEnviando(false);
        }
    };

    return (
        <>
            <form className="formulario-base" onSubmit={handleSubmit}>
                <label>Nombre del mueble *</label>
                <input type="text" name="nombre" required value={formData.nombre} onChange={handleChange} />

                <label>Categoría</label>
                <input type="text" name="categoria" required value={formData.categoria} onChange={handleChange} />

                <label>Precio ($) *</label>
                <input type="number" name="precio" min="0" required value={formData.precio} onChange={handleChange} />

                <label>URL de la imagen</label>
                <input type="text" name="imagenUrl" value={formData.imagenUrl} onChange={handleChange} />

                <label>Descripción</label>
                <textarea name="descripcion" rows="4" value={formData.descripcion} onChange={handleChange}></textarea>

                <fieldset className="fieldset-detalles">
                    <legend>Ficha técnica</legend>

                    {formData.detalles.map((detalle, indice) => (
                        <div key={indice} className="fila-detalle">
                            <input type="text" className="input-detalle" placeholder="Dato (ej.: Material)" value={detalle.clave} onChange={(e) => handleDetalleChange(indice, "clave", e.target.value)} />
                            <input type="text" className="input-detalle" placeholder="Detalle (ej.: Roble macizo)" value={detalle.valor} onChange={(e) => handleDetalleChange(indice, "valor", e.target.value)} />
                            <button type="button" className="boton-secundario boton-quitar-detalle" onClick={() => quitarDetalle(indice)}>
                                Quitar
                            </button>
                        </div>
                    ))}

                    <button type="button" className="boton-secundario" onClick={agregarDetalle}>
                        Agregar dato
                    </button>
                </fieldset>

                <div className="bloque-destacado">
                    <label className="label-destacado">
                        <input type="checkbox" name="destacado" checked={formData.destacado} onChange={handleChange} />
                        <span className="texto-destacado">
                            <strong>Mostrar en destacados</strong>
                            <small>Destaca este mueble en la portada y catálogo principal</small>
                        </span>
                    </label>
                </div>

                <label>Stock disponible</label>
                <input type="number" name="stock" min="0" value={formData.stock} onChange={handleChange} />

                <button type="submit" className="boton-primario" disabled={cargando || enviando}>
                    {cargando ? "Cargando producto..." : enviando ? "Guardando..." : esEdicion ? "Guardar Cambios" : "Crear Producto"}
                </button>
            </form>
            {enviado && (
                <>
                    <h2 className="mensaje-estado">{esEdicion ? "¡El producto se actualizó correctamente!" : "¡El producto se creó correctamente!"}</h2>
                    <button type="button" className="boton-secundario" onClick={() => navigate("/productos")}>
                        Volver al catálogo
                    </button>
                </>
            )}
            {error && (
                <h2 className="mensaje-estado">
                    {esEdicion ? "Error al actualizar el producto:" : "Error al crear el producto:"}
                    <br />
                    {error}
                </h2>
            )}
        </>
    );
}

export default ProductForm;
