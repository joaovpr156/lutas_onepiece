import Styles from './css/header.module.css'
import Caveira from '../assets/caveira_header.png'

function Header() {
    return (
        <header className={Styles.header}>
            <nav className={Styles.navHeader}>
                <a className={Styles.link} href="#">Home</a>
                <a className={Styles.link} href="#">Lutas</a>
                <img className={Styles.img} src={Caveira} alt="Logo One Piece" />
                <a className={Styles.link} href="#">Dualidade</a>
                <a className={Styles.link} href="#">Heróis</a>
            </nav>
        </header>
    )
}

export default Header