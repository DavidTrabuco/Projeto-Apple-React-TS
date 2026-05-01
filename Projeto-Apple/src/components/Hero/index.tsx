
import { heroStyles as s } from "./style";
import Iphone from "../../public/images/iphoneHero.webp";

export default function Hero() {
    return (
        <section id="home" className={s.section}>
            <div className={s.content}>
                <span className={s.eyebrow}>Novo</span>
                <h1 className={s.title}>iPhone 16 Pro.</h1>
                <p className={s.subtitle}>O poder do Apple Intelligence.</p>
                <div className={s.ctas}>
                    <a href="#" className={s.btnPrimary}>Comprar</a>
                    <a href="#" className={s.btnLink}>Saiba mais ›</a>
                </div>
            </div>
            <div className={s.imageArea}>
                <img src={Iphone} alt="Iphone Hero" className={s.heroImage} />
                
            </div>
        </section>
    )
}
