import { Link } from 'react-router-dom'
import Styles from './css/header.module.css'
import Caveira from '../assets/caveira_header.png'

function Header() {
    return (
        <header className={Styles.header}>
            <nav className={Styles.navHeader}>
                <Link className={Styles.link} to="/">Home</Link>
                <Link className={Styles.link} to="/lutas">Lutas</Link>
                <img className={Styles.img} src={Caveira} alt="Logo One Piece" />
                <Link className={Styles.link} to="/dualidade">Dualidade</Link>
                <a className={Styles.link} href="#">Heróis</a>
            </nav>
        </header>
    )
}

export default Header