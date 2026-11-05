import Styles from './css/section2.module.css'
import Video from '../assets/euqueroviver.mp4'
import Existir from '../assets/existir.png'

function Section2() {
    return (
        <section className={Styles.section}>
            <div className={Styles.textContent}>
                <h2 className={Styles.h2}>Existir NÃO é um Crime!</h2>
                <video className={Styles.video} controls>
                    <source src={Video} type="video/mp4" />
                </video>

                <div className={Styles.contentWrapper}>
                    <div className={Styles.textWrapper}>
                        <p className={Styles.p}>
                            “Eu quero viver!” — esse é o grito de Robin em Enies Lobby, um pedido por algo que deveria ser um direito de todos: Viver sem medo, sem perseguição e sem precisar esconder quem somos. <br/>
                            Assim como Robin, mulheres, pessoas negras, gays e pessoas trans não deveriam precisar lutar pelo direito de existir, de serem respeitadas e de viverem livremente. Mas, infelizmente, a opressão que vemos na ficção também faz parte da realidade. O racismo, a misoginia e a homofobia continuam presentes em nossa sociedade, limitando vidas, silenciando vozes e alimentando desigualdades.<br/>
                            Este site nasceu para você que ama One Piece e acredita na força de suas histórias. Nosso objetivo é usar os ensinamentos dessa obra para ampliar conhecimentos, promover a reflexão e ajudar você a compreender as lutas históricas de pessoas que, assim como Robin, só querem ter o direito de viver em liberdade.<br/>
                            E, assim como Luffy nunca abandonou seus amigos, você também pode fazer a diferença. Conhecer a história, questionar preconceitos, compartilhar informações e respeitar as diferenças são formas de lutar por um mundo mais justo.<br/>
                            Porque a liberdade não deveria ser um privilégio. E ninguém deveria precisar gritar para ter o direito de viver.<br/>
                            A aventura não termina na ficção. Ela continua no mundo real, e você também pode fazer parte dessa luta.<br/>
                        </p>
                    </div>

                    <div className={Styles.imageWrapper}>
                        <img className={Styles.imgExistir} src={Existir} alt="Direito de existir" />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Section2
