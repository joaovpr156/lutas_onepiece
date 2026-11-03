import Styles from './cssDualidade/section3.module.css'
import MolduraCelular from '../../assets/dualidades/molduracelular.png'
import Video3 from '../../assets/dualidades/Video3.mp4'

function Section3() {
    return (
        <section className={Styles.section}>
            <div className={Styles.textContent}>
                <div className={Styles.contentWrapper}>
                    <div className={Styles.textCol}>
                        <h2 className={Styles.h2}> Lições Sobre os Nossos Direitos </h2>
                        <p className={Styles.p}>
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
                </div>
            </div>
        </section>
    )
}

export default Section3
