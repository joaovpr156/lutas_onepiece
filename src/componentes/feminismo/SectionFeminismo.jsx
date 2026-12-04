import { Link } from 'react-router-dom'
import Styles from '../racismo/cssRacismo/racismo.module.css'
import NamiImg from '../../assets/namiserie.webp'
import MisoginiaImg from '../../assets/misoginia.png'
import NossaBatalhaImg from '../../assets/nossabatalha.jpg'

function SectionFeminismo() {
    return (
        <>
            <section className={Styles.section}>
                <div className={Styles.container}>
                    <h1 className={Styles.h1}>Misoginia &amp; Machismo: A Força da Emancipação</h1>
                    <p className={Styles.subtitulo}>
                        Das histórias de Nami, Nico Robin e Boa Hancock às lutas cotidianas das mulheres no Brasil e no mundo, enfrentar o machismo é reivindicar autonomia, segurança e o direito de protagonizar a própria história.
                    </p>

                    <div className={Styles.heroSplit}>
                        <img src={NamiImg} alt="Nami" className={Styles.charImg} />
                        <div className={Styles.textBlock}>
                            <h2 className={Styles.h2}>Nami e a Quebra das Correntes</h2>
                            <p className={Styles.p}>
                                Por anos, Nami carregou sozinha o peso de tentar comprar a liberdade de sua vila das mãos de Arlong, sendo explorada e silenciada. Seu pedido de ajuda a Luffy não foi sinal de fraqueza, mas o momento em que a resistência individual se transformou em luta coletiva.
                            </p>
                            <p className={Styles.p}>
                                Na realidade, o machismo estrutural se manifesta na desigualdade salarial, na sobrecarga do trabalho doméstico não remunerado, no assédio e nos índices alarmantes de feminicídio — exigindo políticas públicas e organização feminista.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section className={Styles.sectionAlt}>
                <div className={Styles.container}>
                    <h2 className={Styles.h2}>Enfrentando a Violência de Gênero</h2>
                    <div className={Styles.cardsRow}>
                        <article className={Styles.infoCard}>
                            <img src={MisoginiaImg} alt="Combate à misoginia" className={Styles.cardImg} />
                            <div className={Styles.cardContent}>
                                <h3 className={Styles.cardTitle}>O Peso da Misoginia</h3>
                                <p className={Styles.p}>
                                    A misoginia naturaliza o controle sobre os corpos e as escolhas das mulheres. Combater discursos de ódio e garantir redes de acolhimento são passos indispensáveis para romper o ciclo da violência doméstica e institucional.
                                </p>
                            </div>
                        </article>

                        <article className={Styles.infoCard}>
                            <img src={NossaBatalhaImg} alt="Nossa batalha pela igualdade" className={Styles.cardImg} />
                            <div className={Styles.cardContent}>
                                <h3 className={Styles.cardTitle}>Nossa Batalha Coletiva</h3>
                                <p className={Styles.p}>
                                    Em caso de violência contra a mulher, o Brasil conta com a Central de Atendimento à Mulher — <strong>Ligue 180</strong> (serviço gratuito e 24h). A informação e a solidariedade salvam vidas.
                                </p>
                            </div>
                        </article>
                    </div>

                    <div className={Styles.ctaRow}>
                        <Link to="/lutas" className={Styles.ctaButton}>Ver Dados &amp; Movimentos</Link>
                        <Link to="/herois" className={Styles.ctaButton}>Conhecer Heróis</Link>
                    </div>
                </div>
            </section>
        </>
    )
}

export default SectionFeminismo
