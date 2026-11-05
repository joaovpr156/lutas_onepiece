import Styles from './cssLutas/sectionl3.module.css'
import TransImg from '../../assets/visibilidadetrans.jpg'

function SectionL3() {
    return (
        <section className={Styles.section}>
            <div className={Styles.textContent}>
                <h1 className={Styles.h1}>A Luta pela Liberdade: Movimento Trans (ANTRA)</h1>
                <p className={Styles.subtitulo}>
                    A afirmação corajosa da própria identidade nos mares reflete a resistência diária de pessoas trans e travestis pelo direito fundamental à vida, respeito e dignidade.
                </p>
                
                <div className={Styles.contentWrapper}>
                    <div className={Styles.imageCol}>
                        <img className={Styles.imgTrans} src={TransImg} alt="Visibilidade Trans" />
                    </div>

                    <div className={Styles.textCol}>
                        <p className={Styles.p}>
                            O movimento de pessoas trans e travestis é uma mobilização histórica pela garantia do direito à vida, dignidade, acesso básico à saúde e justiça social. No Brasil, essa luta tem sido intensamente liderada por coletivos e pela Associação Nacional de Travestis e Transexuais (ANTRA), que enfrentam não apenas a violência direta e a precariedade, mas também a marginalização institucional e a escalada de propostas transexcludentes no cenário político nacional. O movimento aponta que a luta pela sobrevivência trans e travesti é um dos maiores desafios de direitos humanos contemporâneos.
                            A urgência dessas pautas é escancarada pelo cenário crônico de violência estrutural no país:
                            Em 2023, o Brasil completou o seu 15º ano consecutivo como o país que mais assassina pessoas trans e travestis em todo o mundo.
                            Foram registrados 145 assassinatos de pessoas trans ao longo de 2023, representando um aumento de 10% em relação ao ano anterior.
                            A violência de gênero na população trans possui um violento recorte racial e socioeconômico: cerca de 74% das pessoas mortas eram negras (pretas e pardas) e 57% dependiam da prostituição como principal fonte de renda.
                            O perfil majoritário das vítimas contínua sendo de travestis e mulheres trans jovens, com assassinatos ocorrendo predominantemente em espaços públicos.
                        </p>
                    </div>
                </div>

                <div className={Styles.linksWrapper}>
                    <span className={Styles.fontesLabel}>Fontes:</span>
                    <a 
                        className={Styles.linkFonte} 
                        href="https://antrabrasil.org/" 
                        target="_blank" 
                        rel="noopener noreferrer"
                    >
                        Portal ANTRA - Associação Nacional de Travestis e Transexuais
                    </a>
                    <a 
                        className={Styles.linkFonte} 
                        href="https://www.cnnbrasil.com.br/nacional/assassinatos-de-pessoas-transexuais-aumentaram-mais-de-10-em-2023/" 
                        target="_blank" 
                        rel="noopener noreferrer"
                    >
                        CNN Brasil - Dossiê de Assassinatos de Pessoas Trans
                    </a>
                    <a 
                        className={Styles.linkFonte} 
                        href="https://www.poder360.com.br/brasil/assassinatos-de-pessoas-trans-aumentam-10-em-2023-diz-associacao/" 
                        target="_blank" 
                        rel="noopener noreferrer"
                    >
                        Poder360 - Estatísticas e Recortes Demográficos da População Trans
                    </a>
                </div>
            </div>
        </section>
    )
}

export default SectionL3
