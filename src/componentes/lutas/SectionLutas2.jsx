import Styles from './cssLutas/sectionl2.module.css'
import FemImg from '../../assets/revolucao.jpg'

function SectionL2() {
    return (
        <section className={Styles.section}>
            <div className={Styles.textContent}>
                <h1 className={Styles.h1}>A Luta pela Liberdade: Movimento Feminino Popular</h1>
                <p className={Styles.subtitulo}>
                    A bravura e resistência das mulheres pelo direito de existir e liderar encontram eco na realidade, enfrentando a violência de gênero e construindo a emancipação popular.
                </p>

                <div className={Styles.contentWrapper}>
                    <div className={Styles.imageCol}>
                        <img className={Styles.imgFem} src={FemImg} alt="Movimento Feminino Popular" />
                    </div>

                    <div className={Styles.textCol}>
                        <p className={Styles.p}>
                            O Movimento Feminino Popular (MFP) é uma organização brasileira de caráter revolucionário, anti-imperialista e classista, consolidada no ano 2000 após uma ruptura com correntes feministas reformistas. O grupo defende que a emancipação das mulheres exige a destruição das bases da sociedade de classes, combatendo a dupla exploração sofrida pelas mulheres operárias e camponesas: a opressão de classe e a opressão de gênero. O movimento atua na organização de lutas populares por creches, igualdade salarial, descriminalização do aborto e no combate direto à violência e ao feminicídio.
                            A urgência das pautas levantadas pelo movimento reflete a realidade contínua da violência de gênero estrutural no país. Segundo dados do Fórum Brasileiro de Segurança Pública (FBSP) publicados em 2026, o Brasil registrou 1.568 vítimas de feminicídio no ano de 2025, marcando um crescimento de 4,7% em relação ao ano anterior. Desde a tipificação do crime em 2015, mais de 13.700 mulheres foram assassinadas no país por sua condição de gênero. Os números também escancaram o peso da desigualdade racial, apontando que mulheres negras representam 62,6% das vítimas, enquanto companheiros e ex-companheiros são responsáveis por mais de 80% dos assassinatos.
                        </p>
                    </div>
                </div>

                <div className={Styles.linksWrapper}>
                    <span className={Styles.fontesLabel}>Fontes:</span>
                    <a 
                        className={Styles.linkFonte} 
                        href="https://movimentofemininopopular.com.br/apresentacao/" 
                        target="_blank" 
                        rel="noopener noreferrer"
                    >
                        MFP - Movimento Feminino Popular
                    </a>
                    <a 
                        className={Styles.linkFonte} 
                        href="https://www.almg.gov.br/comunicacao/noticias/arquivos/A-cada-6-horas-uma-mulher-morre-vitima-de-feminicidio-no-Brasil/" 
                        target="_blank" 
                        rel="noopener noreferrer"
                    >
                        Anuário Brasileiro de Segurança Pública (FBSP)
                    </a>
                    <a 
                        className={Styles.linkFonte} 
                        href="https://www.cnnbrasil.com.br/internacional/uma-mulher-morre-a-cada-10-minutos-vitima-de-parceiros-ou-familiares-diz-onu/" 
                        target="_blank" 
                        rel="noopener noreferrer"
                    >
                        ONU Mulheres - Relatório Global de Violência de Gênero
                    </a>
                </div>
            </div>
        </section>
    )
}

export default SectionL2
