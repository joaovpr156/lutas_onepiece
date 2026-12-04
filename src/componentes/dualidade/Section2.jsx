import Styles from './cssDualidade/section1.module.css'
import MolduraCelular from '../../assets/dualidades/molduracelular.png'
import Video2 from '../../assets/dualidades/Video2.mp4'
import BonClay from '../../assets/bonclay.png'

function Section2() {
    return (
        <section className={Styles.section}>
            <div className={Styles.textContent}>
                <h2 className={Styles.h1}>Manifestações Contra as Opressões</h2>
                <p className={Styles.subtitulo}>
                    As manifestações populares retratadas em One Piece, onde populações inteiras se rebelam contra governos tiranos e líderes autoritários, refletem os levantes da história humana. Quando o povo se organiza coletivamente para derrubar correntes invisíveis impostas pelo poder estatal ou corporativo, a ficção e a realidade se fundem no mesmo desejo inabalável por dignidade e soberania popular.
                </p>

                <div className={Styles.bannerContainer}>
                    <img
                        className={Styles.imgEscravidao}
                        src={BonClay}
                        alt="Bon Clay — Manifestações contra as opressões"
                    />
                    <div className={Styles.phoneOverlay}>
                        <div className={Styles.phoneWrapper}>
                            <img
                                className={Styles.imgMoldura}
                                src={MolduraCelular}
                                alt="Moldura Celular"
                            />
                            <div className={Styles.videoScreenArea}>
                                <video
                                    className={Styles.videoInsidePhone}
                                    src={Video2}
                                    controls
                                    playsInline
                                    preload="metadata"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Section2
