import Styles from './cssDualidade/section4.module.css'
import MolduraCelular from '../../assets/dualidades/molduracelular.png'
import Video4 from '../../assets/dualidades/Video4.mp4'

function Section4() {
    return (
        <section className={Styles.section}>
            <div className={Styles.textContent}>
                <div className={Styles.contentWrapper}>
                    <div className={Styles.textCol}>
                        <h2 className={Styles.h2}>Manipulação dos Fatos e Criação de Narrativas</h2>
                        <p className={Styles.p}>
                            O controle da informação pelo Governo Mundial, personificado pela censura ao Século Perdido e pela propaganda nos jornais de Morgans, encontra paralelo direto na desinformação contemporânea. A manipulação de dados e a distorção midiática operam para criminalizar movimentos sociais e apagar as violências cometidas pelas classes dominantes.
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
                                    src={Video4}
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

export default Section4
