import { contactStyles as s } from "./style";

export default function Contact() {
    return (
        <section id="contato" className={s.section}>
            <div className={s.container}>
                <h2 className={s.title}>Fale com a gente</h2>
                <p className={s.subtitle}>Tem dúvidas ou quer um orçamento? Entre em contato.</p>
                <form className={s.form}>
                    <div className={s.row}>
                        <input type="text" placeholder="Nome" className={s.input} />
                        <input type="email" placeholder="E-mail" className={s.input} />
                    </div>
                    <textarea placeholder="Mensagem" rows={5} className={s.textarea} />
                    <button type="submit" className={s.button}>Enviar</button>
                </form>
            </div>
        </section>
    )
}
