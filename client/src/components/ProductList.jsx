import ProductCard from "./ProductCard";

function ProductList({ productos }) {
    
    return (
        <div id="contenedor-catalogo">
            {productos.length === 0 ? (
                <h2 className="mensaje-estado">No se encontraron muebles que coincidan con la búsqueda</h2>
            ) : productos.map((producto) => (
                <ProductCard key={producto._id} producto={producto} />
            ))}
        </div>
    );
}

export default ProductList;
