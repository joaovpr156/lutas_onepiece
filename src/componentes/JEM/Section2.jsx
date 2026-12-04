import { Link } from 'react-router-dom'
import Styles from './cssJEM/section2.module.css'
import FomeWanoImg from '../../assets/fomewano.webp'
import LutaDireitosImg from '../../assets/lutadireitos.webp'
import VamosJuntosImg from '../../assets/vamosjuntos.jpg'

const manchetes = [
    {
        titulo: 'Fome e Justiça Social nos Mares e nas Cidades',
        imagem: FomeWanoImg,
        resumo:
            'Assim como o País de Wano sofria com a escassez imposta pela tirania enquanto a elite festejava, a insegurança alimentar no mundo real é reflexo direto da desigualdade social e exige políticas públicas urgentes.',
        rota: '/herois'
    },
    {
        titulo: 'Preconceito é Crime: Conheça Seus Direitos',
        imagem: LutaDireitosImg,
        resumo:
            'No Brasil, racismo, injúria racial, homofobia e transfobia são crimes previstos em lei. Informar-se e denunciar violações é um passo decisivo para enfrentar a impunidade.',
        rota: '/homofobia'
    },
    {
        titulo: 'Juntos Somos Mais Fortes na Luta por Liberdade',
        imagem: VamosJuntosImg,
        resumo:
            'Da ficção à realidade, nenhuma conquista histórica nasceu do silêncio. Conheça os movimentos sociais que transformam dor em organização coletiva e esperança.',
        rota: '/lutas'
    }
]

function Section2() {
    return (
        <section className={Styles.section} id="denuncias">
            <div className={Styles.container}>
                <h2 className={Styles.h2}>Edição Especial — Manchetes do JEM</h2>

                <div className={Styles.newsGrid}>
                    {manchetes.map((item) => (
                        <article key={item.titulo} className={Styles.newsCard}>
                            <img src={item.imagem} alt={item.titulo} className={Styles.newsImg} />
                            <div className={Styles.newsBody}>
                                <h3 className={Styles.newsTitle}>{item.titulo}</h3>
                                <p className={Styles.newsText}>{item.resumo}</p>
                                <Link to={item.rota} className={Styles.newsLink}>
                                    Ler mais →
                                </Link>
                            </div>
                        </article>
                    ))}
                </div>

                <div className={Styles.denunciaBox}>
                    <h3 className={Styles.denunciaTitle}>Canais Oficiais de Denúncia e Apoio (Brasil)</h3>
                    <div className={Styles.denunciaGrid}>
                        <div className={Styles.canalItem}>
                            <span className={Styles.canalNum}>Disque 100</span>
                            <p className={Styles.canalDesc}>
                                Disque Direitos Humanos — denúncias de racismo, LGBTfobia, violência contra crianças, idosos e pessoas vulneráveis (24h, gratuito).
                            </p>
                        </div>
                        <div className={Styles.canalItem}>
                            <span className={Styles.canalNum}>Ligue 180</span>
                            <p className={Styles.canalDesc}>
                                Central de Atendimento à Mulher — orientação, acolhimento e denúncias de violência de gênero em todo o país (24h, gratuito).
                            </p>
                        </div>
                        <div className={Styles.canalItem}>
                            <span className={Styles.canalNum}>Disque 190</span>
                            <p className={Styles.canalDesc}>
                                Polícia Militar — atendimento imediato em situações de emergência e risco iminente à vida.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Section2

