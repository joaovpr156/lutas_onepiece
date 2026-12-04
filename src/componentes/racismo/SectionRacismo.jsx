import { Link } from 'react-router-dom'
import Styles from './cssRacismo/racismo.module.css'
import JinbeImg from '../../assets/jinbe.png'
import EscravidaoImg from '../../assets/escravidao.png'
import SereiaImg from '../../assets/sereia.png'

function SectionRacismo() {
    return (
        <>
            <section className={Styles.section}>
                <div className={Styles.container}>
                    <h1 className={Styles.h1}>Racismo &amp; Escravidão: A Marca da Libertação</h1>
                    <p className={Styles.subtitulo}>
                        Na Ilha dos Homens-Peixe e no Arquipélago de Sabaody, Eiichiro Oda escancara a brutalidade do racismo, da segregação e da escravidão institucionalizada — espelhos diretos das feridas históricas da nossa sociedade.
                    </p>

                    <div className={Styles.heroSplit}>
                        <img src={JinbeImg} alt="Jinbe" className={Styles.charImg} />
                        <div className={Styles.textBlock}>
                            <h2 className={Styles.h2}>Jinbe e os Piratas do Sol</h2>
                            <p className={Styles.p}>
                                Fisher Tiger escalou a Red Line com as próprias mãos para libertar escravos de todas as raças em Mary Geoise. Para apagar a marca da escravidão dos Dragões Celestiais, os Piratas do Sol a cobriram com o símbolo do sol — transformando dor em identidade, orgulho e resistência coletiva.
                            </p>
                            <p className={Styles.p}>
                                Quando Jinbe doa seu sangue para salvar Luffy, ele rompe séculos de leis segregacionistas e prova que a solidariedade é mais forte que o ódio herdado. Na vida real, o combate ao racismo estrutural exige o mesmo compromisso: memória histórica, reparação e justiça.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section className={Styles.sectionAlt}>
                <div className={Styles.container}>
                    <h2 className={Styles.h2}>Da Ficção à Realidade</h2>
                    <div className={Styles.cardsRow}>
                        <article className={Styles.infoCard}>
                            <img src={EscravidaoImg} alt="Escravidão e resistência" className={Styles.cardImg} />
                            <div className={Styles.cardContent}>
                                <h3 className={Styles.cardTitle}>Escravidão e Herança Colonial</h3>
                                <p className={Styles.p}>
                                    O Brasil foi o último país das Américas a abolir formalmente a escravidão, em 1888, sem políticas de reparação ou inclusão. Hoje, essa herança se reflete na desigualdade de renda, no encarceramento em massa e na letalidade policial contra a população negra.
                                </p>
                            </div>
                        </article>

                        <article className={Styles.infoCard}>
                            <img src={SereiaImg} alt="Xenofobia e preconceito" className={Styles.cardImg} />
                            <div className={Styles.cardContent}>
                                <h3 className={Styles.cardTitle}>Segregação e Xenofobia</h3>
                                <p className={Styles.p}>
                                    Assim como os Homens-Peixe eram tratados como cidadãos de segunda classe na superfície, povos racializados, indígenas e migrantes enfrentam diariamente estigmas, barreiras de acesso a direitos básicos e apagamento cultural.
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

export default SectionRacismo
