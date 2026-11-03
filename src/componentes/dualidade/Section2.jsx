import Styles from './cssDualidade/section2.module.css'
import MolduraCelular from '../../assets/dualidades/molduracelular.png'
import Video2 from '../../assets/dualidades/Video2.mp4'

function Section2() {
    return (
        <section className={Styles.section}>
            <div className={Styles.textContent}>
                <div className={Styles.contentWrapper}>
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

                    <div className={Styles.textCol}>
                        <h2 className={Styles.h2}>Manifestações Contra as Opressões</h2>
                        <p className={Styles.p}>
                            
                        </p>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Section2
