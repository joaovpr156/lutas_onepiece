import Styles from './cssJEM/section1.module.css'
import NewsVideo from '../../assets/News.mp4'

function Section1() {
    return (
        <section className={Styles.section}>
            <div className={Styles.textContent}>
                <h1 className={Styles.h1}>JEM - Jornal Econômico Mundial</h1>
                <p className={Styles.p}>
                    No mundo de One Piece, temos o Jornal Econômico Mundial (JEM), que é uma publicação que oferece notícias sobre os eventos globais. Em "Lutas &amp; Liberdade", o JEM é uma ferramenta essencial para informar e educar o público sobre questões sociais e políticas. Ele desempenha um papel crucial na disseminação de informações, ajudando a moldar a opinião pública e a promover a conscientização sobre os desafios enfrentados pela sociedade.
                </p>
              
                <video 
                    className={Styles.video} 
                    loop
                    autoPlay
                    muted
                    controls
                    playsInline
                    preload="metadata"
                >
                    <source src={NewsVideo} type="video/mp4" />
                </video>
            </div>
        </section>
    )
}

export default Section1
