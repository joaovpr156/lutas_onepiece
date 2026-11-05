import Styles from './cssLutas/sectionl1.module.css'
import MatterImg from '../../assets/matter.jpg'

function SectionL1() {
    return (
        <section className={Styles.section}>
            <div className={Styles.textContent}>
                <h1 className={Styles.h1}>A Luta pela Liberdade: Black Lives Matter</h1>
                <p className={Styles.subtitulo}>
                    Assim como Luffy e o bando dos Chapéus de Palha travam batalhas pela liberdade, essa luta vive na realidade contra o racismo estrutural e a violência sistêmica.
                </p>

                <div className={Styles.contentWrapper}>
                    <div className={Styles.imageCol}>
                        <img className={Styles.imgMatter} src={MatterImg} alt="Black Lives Matter" />
                    </div>

                    <div className={Styles.textCol}>
                        <p className={Styles.p}>
                            O movimento Black Lives Matter ("Vidas Negras Importam") é uma mobilização que luta contra o racismo sistêmico e a brutalidade policial direcionada à população negra. Esse movimento ganhou intensa visibilidade internacional em 2020, impulsionado pelo assassinato de George Floyd.
                            No dia 25 de maio de 2020, George Floyd, um homem negro de 46 anos, foi morto na cidade de Minneapolis, nos Estados Unidos, após um policial branco se ajoelhar sobre o seu pescoço por mais de nove minutos. Durante a violenta abordagem, Floyd alertou repetidamente aos policiais que não conseguia respirar. O ex-policial Derek Chauvin foi posteriormente julgado e condenado à prisão pela morte.
                            O crime gerou uma forte onda de indignação, resultando em dias consecutivos de protestos massivos em dezenas de cidades americanas. As manifestações ultrapassaram as fronteiras dos EUA e alcançaram diversos continentes, com marchas registradas em cidades como Londres, Berlim, Varsóvia e Seul. O evento trágico reacendeu o debate urgente sobre a desigualdade e o racismo estrutural, destacando estatísticas de que homens negros têm quase três vezes mais chances de serem mortos pela polícia do que homens brancos.
                        </p>
                    </div>
                </div>

                <div className={Styles.linksWrapper}>
                    <span className={Styles.fontesLabel}>Fontes:</span>
                    <a 
                        className={Styles.linkFonte} 
                        href="https://g1.globo.com/mundo/noticia/2020/05/31/entenda-os-protestos-nos-eua-apos-a-morte-do-ex-seguranca-negro-george-floyd.ghtml" 
                        target="_blank" 
                        rel="noopener noreferrer"
                    >
                        G1 - Entenda os Protestos e o Histórico do Black Lives Matter
                    </a>
                    <a 
                        className={Styles.linkFonte} 
                        href="https://www.bbc.com/portuguese/internacional-52877546" 
                        target="_blank" 
                        rel="noopener noreferrer"
                    >
                        BBC News Brasil - As Raízes e o Impacto Global do Movimento Negro
                    </a>
                </div>
            </div>
        </section>
    )
}

export default SectionL1
