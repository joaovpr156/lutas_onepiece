import Styles from './cssDualidade/section2.module.css'
import MolduraCelular from '../../assets/dualidades/molduracelular.png'
import Video2 from '../../assets/dualidades/Video2.mp4'

function Section2() {
    return (
        <section className={Styles.section}>
            <div className={Styles.textContent}>
                <div className={Styles.contentWrapper}>
                    <div className={Styles.textCol}>
                        <h2 className={Styles.h2}>Manifestações Contra as Opressões</h2>
                        <p className={Styles.p}>
                            As manifestações populares retratadas em One Piece, onde populações inteiras se rebelam contra governos tiranos e líderes autoritários, refletem os levantes da história humana. Quando o povo se organiza coletivamente para derrubar correntes invisíveis impostas pelo poder estatal ou corporativo, a ficção e a realidade se fundem no mesmo desejo inabalável por dignidade e soberania popular.
                        </p>
                    </div>

                    <div className={Styles.molduraCol}>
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

                    <div className={Styles.rightCol}></div>
                </div>
            </div>
        </section>
    )
}

export default Section2
