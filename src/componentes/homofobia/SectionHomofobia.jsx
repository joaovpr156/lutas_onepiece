import { Link } from 'react-router-dom'
import Styles from '../racismo/cssRacismo/racismo.module.css'
import KikuImg from '../../assets/kiku.png'
import PoderTransImg from '../../assets/podertrans.jpg'
import TransLutasImg from '../../assets/translutas.png'

function SectionHomofobia() {
    return (
        <>
            <section className={Styles.section}>
                <div className={Styles.container}>
                    <h1 className={Styles.h1}>Homofobia &amp; Transfobia: O Direito de Ser</h1>
                    <p className={Styles.subtitulo}>
                        Em One Piece, personagens como Kikunojo (Kiku), Bon Clay e Emporio Ivankov celebram a diversidade de gênero e sexualidade com orgulho e coragem, lembrando que amar e existir livremente nunca deveria ser motivo de medo.
                    </p>

                    <div className={Styles.heroSplit}>
                        <img src={KikuImg} alt="Kikunojo (Kiku)" className={Styles.charImg} />
                        <div className={Styles.textBlock}>
                            <h2 className={Styles.h2}>Kiku — Uma Mulher de Coração</h2>
                            <p className={Styles.p}>
                                Samurai dos Nove Bainhas Vermelhas, Kiku se afirma com serenidade e firmeza como uma mulher de coração, sendo respeitada por seus aliados na batalha pela libertação de Wano. Sua presença na obra mostra que respeito à identidade de gênero é uma questão de humanidade básica.
                            </p>
                            <p className={Styles.p}>
                                No Brasil, a população LGBTQIAPN+ ainda enfrenta altos índices de violência, exclusão familiar e barreiras no mercado de trabalho. Desde 2019, o STF equiparou a homofobia e a transfobia ao crime de racismo — uma conquista histórica fruto de décadas de mobilização.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section className={Styles.sectionAlt}>
                <div className={Styles.container}>
                    <h2 className={Styles.h2}>Orgulho, Memória e Proteção</h2>
                    <div className={Styles.cardsRow}>
                        <article className={Styles.infoCard}>
                            <img src={PoderTransImg} alt="Visibilidade e direitos trans" className={Styles.cardImg} />
                            <div className={Styles.cardContent}>
                                <h3 className={Styles.cardTitle}>Vidas Trans Importam</h3>
                                <p className={Styles.p}>
                                    Garantir o uso do nome social, o acesso à saúde integral, à educação e ao emprego formal para pessoas trans e travestis é urgente para reverter o cenário que coloca o Brasil no topo das estatísticas de violência transfóbica.
                                </p>
                            </div>
                        </article>

                        <article className={Styles.infoCard}>
                            <img src={TransLutasImg} alt="Orgulho LGBTQIAPN+" className={Styles.cardImg} />
                            <div className={Styles.cardContent}>
                                <h3 className={Styles.cardTitle}>Denuncie a LGBTfobia</h3>
                                <p className={Styles.p}>
                                    Homofobia e transfobia são crimes inafiançáveis e imprescritíveis no Brasil. Violações de direitos humanos podem ser denunciadas gratuitamente pelo <strong>Disque 100</strong> (Disque Direitos Humanos), 24 horas por dia.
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

export default SectionHomofobia
