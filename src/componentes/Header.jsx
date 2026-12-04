import { Link, NavLink } from 'react-router-dom'
import Styles from './css/header.module.css'
import Caveira from '../assets/caveira_header.png'

function Header() {
    const getLinkClass = ({ isActive }) =>
        isActive ? `${Styles.link} ${Styles.activeLink}` : Styles.link

    return (
        <header className={Styles.header}>
            <nav className={Styles.navHeader}>
                <div className={Styles.navSideLeft}>
                    <NavLink className={getLinkClass} to="/jem">JEM</NavLink>
                    <NavLink className={getLinkClass} to="/lutas">Lutas</NavLink>
                </div>
                <Link to="/" className={Styles.logoLink} aria-label="Ir para a página inicial">
                    <img className={Styles.img} src={Caveira} alt="Logo One Piece" />
                </Link>
                <div className={Styles.navSideRight}>
                    <NavLink className={getLinkClass} to="/dualidade">Dualidade</NavLink>
                    <NavLink className={getLinkClass} to="/herois">Heróis</NavLink>
                </div>
            </nav>
        </header>
    )
}

export default Header
