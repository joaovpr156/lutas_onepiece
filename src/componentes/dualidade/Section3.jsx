import Styles from './cssDualidade/section3.module.css'
import MolduraCelular from '../../assets/dualidades/molduracelular.png'
import Video3 from '../../assets/dualidades/Video3.mp4'

function Section3() {
    return (
        <section className={Styles.section}>
            <div className={Styles.textContent}>
                <div className={Styles.contentWrapper}>
                    <div className={Styles.textCol}>
                        <h2 className={Styles.h2}>Lições Sobre os Nossos Direitos</h2>
                        <p className={Styles.p}>
                            A jornada através das ilhas e dos conflitos de One Piece nos ensina que direitos não são concessões benevolentes dos governantes, mas conquistas históricas arrancadas através de mobilização e resistência. Cada comunidade que recupera sua voz contra a tirania dos Dragões Celestiais demonstra que a consciência crítica e a solidariedade são as armas mais poderosas contra qualquer opressão.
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
                                    src={Video3}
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

export default Section3
