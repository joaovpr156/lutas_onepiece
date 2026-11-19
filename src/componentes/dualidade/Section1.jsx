import Styles from './cssDualidade/section1.module.css'
import MolduraCelular from '../../assets/dualidades/molduracelular.png'
import Video1 from '../../assets/dualidades/Video1.mp4'
import Escravidao from '../../assets/escravidao.png'

function Section1() {
    return (
        <section className={Styles.section}>
            <div className={Styles.textContent}>
                <h1 className={Styles.h1}>A Luta pela Liberdade: Além dos Mares</h1>
                <p className={Styles.subtitulo}>
                    One Piece vai muito além de piratas e aventuras. Por trás de suas histórias, encontramos conflitos, injustiças e batalhas que também fazem parte da nossa sociedade. Explore as conexões entre a ficção e o mundo real e compreenda a profundidade dessa obra.
                </p>

                <div className={Styles.bannerContainer}>
                    <img 
                        className={Styles.imgEscravidao} 
                        src={Escravidao} 
                        alt="Escravidão e resistência em One Piece" 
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
                                    src={Video1}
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

export default Section1
