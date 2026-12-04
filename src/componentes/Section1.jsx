import { useNavigate } from 'react-router-dom'
import Styles from './css/section1.module.css'
import Nami from '../assets/nami.png'
import Jinbe from '../assets/jinbe.png'
import Kiku from '../assets/kiku.png'
import Black from '../assets/black.png'
import Feminismo from '../assets/feminismo.png'
import Cor from '../assets/cor.png'

function Section1() {
    const navigate = useNavigate()

    return (
        <section className={Styles.section}>
            <div className={Styles.textContent}>
                <h1 className={Styles.h1}>A Luta pela Liberdade: Da Ficção à Realidade</h1>
                <p className={Styles.p}>
                    No vasto oceano de One Piece, os Piratas do Chapéu de Palha são verdadeiros defensores da liberdade, enfrentando um mundo marcado pela injustiça e pela opressão. Mas os monstros que eles combatem não existem apenas na ficção.
                    Este site educativo é um convite para olhar a nossa própria realidade. Aqui, reunimos dados e informações essenciais sobre combates urgentes: racismo, homofobia, transfobia e misoginia. Tal como na Grande Rota, a verdadeira liberdade só é alcançada quando nos unimos para quebrar as correntes do preconceito. Explore os dados e junte-se a esta tripulação na luta por um mundo mais justo!
                </p>
                <div className={Styles.buttonsContainer}>
                    <button type="button" className={Styles.topicButton} onClick={() => navigate('/racismo')}>Racismo &amp; Escravidão</button>
                    <button type="button" className={Styles.topicButton} onClick={() => navigate('/feminismo')}>Misoginia &amp; Machismo</button>
                    <button type="button" className={Styles.topicButton} onClick={() => navigate('/homofobia')}>Homofobia &amp; Transfobia</button>
                </div>
            </div>
            <div className={Styles.cardsContainer}>
                <div className={Styles.div1}>
                    {Jinbe && <img src={Jinbe} alt="Jinbe" className={Styles.j} />}
                    <button type="button" className={Styles.cardButton} onClick={() => navigate('/racismo')}>Explorar Lutas</button>
                    <img src={Black} alt="Black Lives Matter" className={`${Styles.hoverImg} ${Styles.imgBlack}`} />
                </div>
                <div className={Styles.div2}>
                    {Nami && <img src={Nami} alt="Nami" className={Styles.n} />}
                    <button type="button" className={Styles.cardButton} onClick={() => navigate('/feminismo')}>Explorar Lutas</button>
                    <img src={Feminismo} alt="Feminismo" className={`${Styles.hoverImg} ${Styles.imgFeminismo}`} />
                </div>
                <div className={Styles.div3}>
                    {Kiku && <img src={Kiku} alt="Kiku" className={Styles.k} />}
                    <button type="button" className={Styles.cardButton} onClick={() => navigate('/homofobia')}>Explorar Lutas</button>
                    <img src={Cor} alt="LGBTQIAP+" className={`${Styles.hoverImg} ${Styles.imgCor}`} />
                </div>
            </div>
        </section>
    )
}

export default Section1