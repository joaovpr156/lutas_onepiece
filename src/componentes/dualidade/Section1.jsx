import Styles from './cssDualidade/section1.module.css'
import MolduraCelular from '../../assets/dualidades/molduracelular.png'
import Video1 from '../../assets/dualidades/Video1.mp4'

function Section1() {
    return (
        <section className={Styles.section}>
            <div className={Styles.textContent}>
                <h1 className={Styles.h1}>A Luta pela Liberdade: Além dos Mares</h1>
                <p className={Styles.p}>
                    One Piece vai muito além de piratas e aventuras. Por trás de suas histórias, encontramos conflitos, injustiças e 
                    batalhas que também fazem parte da nossa sociedade. Explore as conexões entre a obra e o mundo real e descubra como a ficção pode nos ajudar a compreender a realidade.
                </p>

                <div className={Styles.contentWrapper}>
                    <div className={Styles.textCol}>
                        <h2 className={Styles.h2}> Raízes, Resistência & Liberdade </h2>
                        <p className={Styles.p}>
                            One Piece transcende a ficção ao se conectar diretamente com a ancestralidade e as lutas históricas dos povos marginalizados. Desde as raízes brasileiras e indígenas atribuídas a Luffy e ao mito de Joy Boy, até o ato revolucionário de 
                            Fisher Tiger quebrando as correntes da escravidão em Mary Geoise, a obra deixa claro de qual lado da história o bando está: caminhando lado a lado com negros, pessoas LGBTQIAPN+ e os povos oprimidos pelo sistema — e nunca com os privilégios da burguesia e dos Dragões Celestiais.
                        </p>
                    </div>

                    <div className={Styles.molduraCol}>
                        <div className={Styles.phoneWrapper}>
                            <img 
                                className={Styles.imgMoldura} 
                                src={MolduraCelular} 
                                alt="Moldura Celular" 
                            />
                            <div className={Styles.videoScreenArea}>
                                <video 
                                    className={Styles.videoInsidePhone}
                                    src={Video1}
                                    controls
                                    playsInline
                                    preload="metadata"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Section1
