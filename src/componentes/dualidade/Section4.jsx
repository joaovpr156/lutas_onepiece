import Styles from './cssDualidade/section1.module.css'
import MolduraCelular from '../../assets/dualidades/molduracelular.png'
import Video4 from '../../assets/dualidades/Video4.mp4'
import Flamingo from '../../assets/flamingo.webp'

function Section4() {
    return (
        <section className={Styles.section}>
            <div className={Styles.textContent}>
                <h2 className={Styles.h1}>Manipulação dos Fatos e Criação de Narrativas</h2>
                <p className={Styles.subtitulo}>
                    O controle da informação pelo Governo Mundial, personificado pela censura ao Século Perdido e pela propaganda nos jornais de Morgans, encontra paralelo direto na desinformação contemporânea. A manipulação de dados e a distorção midiática operam para criminalizar movimentos sociais e apagar as violências cometidas pelas classes dominantes.
                </p>

                <div className={Styles.bannerContainer}>
                    <img
                        className={Styles.imgEscravidao}
                        src={Flamingo}
                        alt="Manipulação dos fatos e criação de narrativas"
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
                                    src={Video4}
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

export default Section4
