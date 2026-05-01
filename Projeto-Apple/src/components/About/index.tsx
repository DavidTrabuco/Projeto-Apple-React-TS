import { aboutStyles as s } from "./style";

export default function About() {
    return (
        <section id="sobre" className={s.section}>
            <div className={s.container}>
                <blockquote className={s.quote}>
                    "Technology alone is not enough. It's technology married with liberal arts,
                    married with the humanities, that yields the results that make our hearts sing."
                </blockquote>
                <cite className={s.author}>— Steve Jobs</cite>
                <div className={s.divider} />
                <p className={s.body}>
                    A Apple projeta Macs, o melhor computador pessoal do mundo, juntamente com macOS,
                    iLife, iWork e softwares profissionais. Lidera a revolução da música digital com
                    iPod e iTunes. Reinventou o celular com o iPhone e o App Store — e segue definindo
                    o futuro da tecnologia pessoal com o iPad e muito mais.
                </p>
            </div>
        </section>
    )
}
