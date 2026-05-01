import { Zap, Monitor, BatteryFull } from "lucide-react";
import MacBook  from "../../public/images/macbookSpolight.jpg";
import { spotlightStyles as s } from "./style";

const features = [
    {
        icon: <Zap size={18} />,
        title: "Chip M4 Pro",
        desc: "Performance até 2x mais rápida que a geração anterior.",
    },
    {
        icon: <Monitor size={18} />,
        title: "Tela Liquid Retina XDR",
        desc: "Pretos absolutos, cores vibrantes e brilho extremo.",
    },
    {
        icon: <BatteryFull size={18} />,
        title: "Até 24 horas de bateria",
        desc: "Trabalhe o dia todo sem precisar de carregador.",
    },
]

export default function Spotlight() {
    return (
        <section className={s.section}>
            <div className={s.container}>
                <div className={s.textSide}>
                    <span className={s.eyebrow}>MacBook Pro</span>
                    <h2 className={s.title}>Criado para quem cria.</h2>
                    <ul className={s.features}>
                        {features.map((f, i) => (
                            <li key={i} className={s.feature}>
                                <span className={s.featureIconWrapper}>{f.icon}</span>
                                <div>
                                    <p className={s.featureTitle}>{f.title}</p>
                                    <p className={s.featureDesc}>{f.desc}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                    <a href="#" className={s.cta}>Comprar MacBook Pro</a>
                </div>
                <div className={s.imageSide}>
                    <img src={MacBook} alt="MacBook Pro"  />
                </div>
            </div>
        </section>
    )
}
