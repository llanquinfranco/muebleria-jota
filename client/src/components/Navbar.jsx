import { useState, useContext } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { CartContext } from "../contexts/CartContext";
import { AuthContext } from "../contexts/AuthContext";

function Navbar() {
    const [menuAbierto, setMenuAbierto] = useState(false);
    const [menuCuentaAbierto, setMenuCuentaAbierto] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();

    const { abrirPanel, cantidad } = useContext(CartContext);
    const { currentUser, logout } = useContext(AuthContext);

    const cerrarMenus = () => {
        setMenuAbierto(false);
        setMenuCuentaAbierto(false);
    };

    const handleLogout = () => {
        logout();
        cerrarMenus();
        navigate("/");
    };

    return (
        <header>
            <div id="contenedor-header">
                <Link to={"/"} id="header-logo" onClick={cerrarMenus}>
                    <img src="/icons/logo.svg" alt="" />
                    Hermanos Jota
                </Link>

                <nav>
                    <ul id="nav-lista" className={menuAbierto ? "activo" : ""}>
                        <li>
                            <Link to={"/"} className={location.pathname === "/" ? "active" : ""} onClick={cerrarMenus}>
                                Inicio
                            </Link>
                        </li>
                        <li>
                            <Link to={"/productos"} className={location.pathname === "/productos" ? "active" : ""} onClick={cerrarMenus}>
                                Catálogo
                            </Link>
                        </li>
                        <li>
                            <Link to={"/contacto"} className={location.pathname === "/contacto" ? "active" : ""} onClick={cerrarMenus}>
                                Contacto
                            </Link>
                        </li>
                    </ul>
                </nav>
                
                <div id="header-usuario">
                    <button
                        type="button"
                        className={`boton-cuenta ${menuCuentaAbierto ? "activo" : ""}`}
                        onClick={() => setMenuCuentaAbierto((prev) => !prev)}
                    >
                        <img src="/icons/user.svg" alt="Cuenta de usuario" />
                        {currentUser && (
                            <span className="saludo-usuario">
                                Hola, {currentUser.username}
                            </span>
                        )}
                    </button>

                    {menuCuentaAbierto && (
                        <div className="menu-cuenta-lista" onClick={cerrarMenus}>
                            {currentUser ? (
                                <>
                                    <Link to="/perfil">
                                        Mi perfil
                                    </Link>
                                    <Link to="/mis-pedidos">
                                        Mis pedidos
                                    </Link>

                                    {currentUser.rol === "admin" && (
                                        <>
                                            <div className="separador-cuenta" />
                                            <Link to="/admin/crear-producto">
                                                Crear producto
                                            </Link>
                                            <Link to="/admin/mensajes">
                                                Consultas recibidas
                                            </Link>
                                        </>
                                    )}

                                    <div className="separador-cuenta" />
                                    <Link to="/" onClick={handleLogout}>
                                        Cerrar sesión
                                    </Link>
                                </>
                            ) : (
                                <>
                                    <Link to="/login">
                                        Iniciar sesión
                                    </Link>
                                    <Link to="/registro">
                                        Registrarse
                                    </Link>
                                </>
                            )}
                        </div>
                    )}
                </div>

                <button id="header-carrito" onClick={abrirPanel}>
                    <img src="/icons/carrito.svg" alt="Ver Carrito" />
                    <span id="contador-carrito">{cantidad}</span>
                </button>
                <button id="boton-menu" onClick={() => setMenuAbierto(!menuAbierto)}>
                    ☰
                </button>
            </div>
        </header>
    );
}

export default Navbar;
