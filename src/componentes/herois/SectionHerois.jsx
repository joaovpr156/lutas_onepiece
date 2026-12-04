import Styles from './cssHerois/herois.module.css'
import HeroImg from '../../assets/hero.jpg'
import MarieleImg from '../../assets/mariele.webp'
import BigHilton from '../../assets/bighilton.jpg'
import JonesGate from '../../assets/jonesgate.jpg'
import Vinslherme from '../../assets/vinslherme.jpg'

const heroisReais = [
    {
        nome: 'Marielle Franco',
        imagem: MarieleImg,
        papel: 'Socióloga, Vereadora e Defensora dos Direitos Humanos',
        descricao:
            'Mulher negra, cria da Maré e voz incansável contra o racismo, a violência policial e a desigualdade de gênero, Marielle Franco teve sua vida interrompida, mas jamais silenciada. Assim como em One Piece, onde uma pessoa só morre de verdade quando é esquecida, lendas nunca morrem: sua luta segue viva como semente em cada movimento por justiça e liberdade.'
    },
    {
        nome: 'Erika Hilton',
        imagem: BigHilton,
        papel: 'Deputada Federal e Ativista pelos Direitos Humanos e LGBTQIAPN+',
        descricao:
            'Primeira mulher negra e trans eleita deputada federal por São Paulo, Erika Hilton atua na linha de frente contra a transfobia, o racismo e a precarização do trabalho. Sua voz no parlamento ecoa a coragem de personagens que desafiam estruturas opressoras para garantir o direito de existir com dignidade.'
    },
    {
        nome: 'Jones Manoel',
        imagem: JonesGate,
        papel: 'Historiador, Educador Popular e Comunicador',
        descricao:
            'Através da educação popular e do debate público, Jones Manoel expõe as raízes do racismo estrutural e da desigualdade social no Brasil. Assim como os revolucionários de One Piece que enfrentam a censura do Século Perdido, sua atuação busca resgatar a memória histórica e fortalecer a organização popular.'
    },
    {
        nome: 'Guilherme Cortez',
        imagem: Vinslherme,
        papel: 'Deputado Estadual e Ativista pelos Direitos Humanos e LGBTQIAPN+',
        descricao:
            'Jovem liderança política e defensor incansável dos direitos humanos, da população LGBTQIAPN+ e da juventude trabalhadora, Guilherme Cortez atua no parlamento paulista enfrentando discursos de ódio e lutando por políticas públicas que garantam dignidade, igualdade e liberdade para todos.'
    }
]

function SectionHerois() {
    return (
        <>
            <section className={Styles.section}>
                <div className={Styles.textContent}>
                    <h1 className={Styles.h1}>Heróis da Ficção &amp; da Realidade</h1>
                    <p className={Styles.subtitulo}>
                        Em One Piece, Luffy diz que não quer ser um herói porque heróis dividem a carne — mas, na prática, ele e seus aliados arriscam tudo para libertar povos inteiros da tirania. No mundo real, os verdadeiros heróis são ativistas, educadores e lideranças populares que enfrentam o preconceito diariamente.
                    </p>

                    <div className={Styles.heroBanner}>
                        <img
                            src={HeroImg}
                            alt="Heróis da Liberdade"
                            className={Styles.heroImg}
                        />
                        <div className={Styles.heroText}>
                            <h2 className={Styles.h2}>A Coragem de Enfrentar o Sistema</h2>
                            <p className={Styles.p}>
                                Assim como o Exército Revolucionário e os Piratas do Chapéu de Palha desafiam o Governo Mundial para proteger os mais vulneráveis, na nossa sociedade existem figuras públicas e coletivos que dedicam suas vidas ao combate ao racismo, à misoginia, à homofobia e à transfobia.
                            </p>
                            <p className={Styles.p}>
                                Conhecer essas histórias é fundamental para perceber que a transformação social não depende de poderes sobrenaturais, mas de organização, solidariedade e compromisso com os direitos humanos.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section className={Styles.gallerySection}>
                <div className={Styles.galleryContainer}>
                    <h2 className={Styles.galleryTitle}>Vozes que Inspiram a Mudança</h2>
                    <div className={Styles.cardsGrid}>
                        {heroisReais.map((heroi) => (
                            <article key={heroi.nome} className={Styles.heroCard}>
                                <div className={Styles.cardImgWrapper}>
                                    <img
                                        src={heroi.imagem}
                                        alt={heroi.nome}
                                        className={Styles.cardImg}
                                    />
                                </div>
                                <div className={Styles.cardBody}>
                                    <h3 className={Styles.cardTitle}>{heroi.nome}</h3>
                                    <p className={Styles.cardRole}>{heroi.papel}</p>
                                    <p className={Styles.cardText}>{heroi.descricao}</p>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>
        </>
    )
}

export default SectionHerois
