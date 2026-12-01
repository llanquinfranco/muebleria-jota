import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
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
            const token = localStorage.getItem("authToken");
            const url = esEdicion ? `${API_URL}/api/products/${id}` : `${API_URL}/api/products`;
            const method = esEdicion ? "PUT" : "POST";
            const res = await fetch(url, {
                method,
                headers: {
                    ...(token ? { Authorization: `Bearer ${token}` } : {}),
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

            // Si estábamos creando, limpiamos el form. Si editábamos, volvemos al catálogo.
            if (!esEdicion) {
                setTimeout(() => {
                    setEnviado(false);
                    navigate("/productos");
                }, 3000);
            } else {
                setTimeout(() => navigate("/productos"), 3000);
            }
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
                    <legend>Especificaciones del mueble</legend>

                    {formData.detalles.map((detalle, indice) => (
                        <div key={indice} className="fila-detalle">
                            <label>
                                Característica
                                <input type="text" className="input-clave" placeholder="Ej.: Material" value={detalle.clave} onChange={(e) => handleDetalleChange(indice, "clave", e.target.value)} />
                            </label>
                            <label>
                                Valor
                                <input type="text" className="input-valor" placeholder="Ej.: Nogal macizo" value={detalle.valor} onChange={(e) => handleDetalleChange(indice, "valor", e.target.value)} />
                            </label>
                            <button type="button" className="boton-secundario" onClick={() => quitarDetalle(indice)}>
                                Quitar
                            </button>
                        </div>
                    ))}

                    <button type="button" className="boton-secundario" onClick={agregarDetalle}>
                        Agregar especificación
                    </button>
                </fieldset>

                <label>Mostrar en destacados</label>
                <input type="checkbox" name="destacado" checked={formData.destacado} onChange={handleChange} />

                <label>Stock disponible</label>
                <input type="number" name="stock" min="0" value={formData.stock} onChange={handleChange} />

                <button type="submit" className="boton-primario" disabled={cargando || enviando}>
                    {cargando ? "Cargando producto..." : enviando ? "Guardando..." : esEdicion ? "Guardar Cambios" : "Crear Producto"}
                </button>
            </form>
            {enviado && <h2 className="mensaje-estado">{esEdicion ? "¡El producto fue actualizado exitosamente!" : "¡El producto fue creado exitosamente!"}</h2>}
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
