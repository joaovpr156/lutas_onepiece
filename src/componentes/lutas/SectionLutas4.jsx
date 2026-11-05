import Styles from './cssLutas/sectionl4.module.css'
import HomoImg from '../../assets/homoseuxualismo.jpg'

function SectionL4() {
    return (
        <section className={Styles.section}>
            <div className={Styles.textContent}>
                <h1 className={Styles.h1}>A Luta pela Liberdade: Movimento LGBTQIAPN+</h1>
                <p className={Styles.subtitulo}>
                    A celebração da diversidade e o combate ao preconceito rompem barreiras históricas, exigindo amor livre, respeito e plenos direitos civis para toda a comunidade.
                </p>
                
                <div className={Styles.contentWrapper}>
                    <div className={Styles.imageCol}>
                        <img className={Styles.imgHomo} src={HomoImg} alt="Movimento LGBTQIAPN+" />
                    </div>

                    <div className={Styles.textCol}>
                        <p className={Styles.p}>
                            O movimento pelos direitos dos homossexuais, historicamente englobado na luta da comunidade LGBTQIAPN+, é uma mobilização social, cultural e política que reivindica o fim da discriminação, a garantia de direitos civis plenos e a proteção à vida. O marco central do movimento moderno ocorreu em 1969, com a Revolta de Stonewall, em Nova York. No Brasil, o ativismo estruturou-se de forma mais contundente durante a ditadura militar, no final da década de 1970, ganhando tração com o surgimento do Grupo Gay da Bahia (GGB) em 1980. O movimento pauta o direito ao casamento igualitário, a criminalização da homofobia e a desconstrução de estigmas sociais.
                            A urgência dessas mobilizações reflete-se diretamente na extrema violência sofrida por essa população no país. Os dados mais recentes do monitoramento nacional evidenciam a gravidade do cenário:
                            Um relatório divulgado pelo Grupo Gay da Bahia (GGB) documentou 257 mortes violentas de pessoas LGBTQIA+ no Brasil ao longo de 2025, englobando 237 homicídios e 20 casos de suicídio.
                            Os homicídios contra homens gays, lésbicas e bissexuais são frequentemente executados com intenso requinte de crueldade e uso de força física, utilizando armas brancas, asfixia ou objetos domésticos como fios elétricos e facas.
                        </p>
                    </div>
                </div>

                <div className={Styles.linksWrapper}>
                    <span className={Styles.fontesLabel}>Fontes:</span>
                    <a 
                        className={Styles.linkFonte} 
                        href="https://grupogaydabahia.com.br/wp-content/uploads/2026/01/RELEASE-Mortes-Violentas-de-LGBT%5EM%5EJ-2025-GGB.pdf" 
                        target="_blank" 
                        rel="noopener noreferrer"
                    >
                        Grupo Gay da Bahia (GGB) - Relatório de Mortes Violentas de LGBT+ (2025)
                    </a>
                    <a 
                        className={Styles.linkFonte} 
                        href="https://agenciabrasil.ebc.com.br/direitos-humanos/noticia/2023-05/pesquisa-revela-dados-sobre-violencia-contra-populacao-lgbtqia" 
                        target="_blank" 
                        rel="noopener noreferrer"
                    >
                        Agência Brasil - Panorama e Dados sobre Direitos LGBTQIAPN+ no Brasil
                    </a>
                </div>
            </div>
        </section>
    )
}

export default SectionL4
