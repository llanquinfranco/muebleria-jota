import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";

function HomePage({ productos, cargando, error }) {
    const destacados = productos.filter((producto) => producto.destacado).slice(0, 4);

    return (
        <>
            <section id="hero-banner">
                <div className="hero-contenido">
                    <h1>Muebles que alimentan el alma</h1>
                    <p>Existimos en la intersección entre herencia e innovación. La calidez del optimismo de los años 60 se encuentra con la conciencia de la sustentabilidad del 2026.</p>
                    <Link to={"/productos"} className="boton-primario">
                        Explorar Catalogo
                    </Link>
                </div>
            </section>
            <section id="productos-destacados">
                <div id="cabecera-destacados">
                    <h2>Productos Destacados</h2>
                    <Link to={"/productos"} className="boton-secundario">
                        Ver Todo
                    </Link>
                </div>
                <div id="contenedor-destacados">
                    {cargando ? (
                        <h2 className="mensaje-estado">Cargando productos destacados...</h2>
                    ) : error ? (
                        <h2 className="mensaje-estado">
                            Error al cargar productos destacados:
                            <br />
                            {error}
                        </h2>
                    ) : destacados.length === 0 ? (
                        <h2 className="mensaje-estado">Todavía no hay productos destacados</h2>
                    ) : (
                        destacados.map((producto) => <ProductCard key={producto._id} producto={producto} esDestacado />)
                    )}
                </div>
            </section>
        </>
    );
}

export default HomePage;
