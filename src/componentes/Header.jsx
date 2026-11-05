import { Link } from 'react-router-dom'
import Styles from './css/header.module.css'
import Caveira from '../assets/caveira_header.png'

function Header() {
    return (
        <header className={Styles.header}>
            <nav className={Styles.navHeader}>
                <div className={Styles.navSideLeft}>
                    <Link className={Styles.link} to="/jem">JEM</Link>
                    <Link className={Styles.link} to="/lutas">Lutas</Link>
                </div>
                <Link to="/" className={Styles.logoLink} aria-label="Ir para a página inicial">
                    <img className={Styles.img} src={Caveira} alt="Logo One Piece" />
                </Link>
                <div className={Styles.navSideRight}>
                    <Link className={Styles.link} to="/dualidade">Dualidade</Link>
                    <a className={Styles.link} href="#">Heróis</a>
                </div>
            </nav>
        </header>
    )
}

export default Header
