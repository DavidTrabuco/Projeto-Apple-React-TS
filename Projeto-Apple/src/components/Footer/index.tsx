import { footerStyles as s } from "./styles";

interface FooterSection {
    category: string;
    links: string[];
}

const footerSections: FooterSection[] = [
    { category: "Loja",     links: ["iPhone", "Mac", "iPad", "AirPods", "Apple Watch"] },
    { category: "Serviços", links: ["Apple Music", "Apple TV+", "iCloud", "Apple Arcade"] },
    { category: "Empresa",  links: ["Sobre a Apple", "Carreiras", "Imprensa", "Investidores"] },
    { category: "Suporte",  links: ["Central de Ajuda", "Apple Care", "Contato", "Status do Sistema"] },
]

export default function Footer() {
    return (
        <footer className={s.footer}>
            <div className={s.container}>
                <div className={s.grid}>
                    {footerSections.map(({ category, links }) => (
                        <div key={category}>
                            <h3 className={s.category}>{category}</h3>
                            <ul className={s.linkList}>
                                {links.map((item) => (
                                    <li key={item}>
                                        <a href="#" className={s.link}>{item}</a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
                <div className={s.bottom}>
                    <p className={s.copyright}>Copyright © 2025 Apple Inc. Todos os direitos reservados.</p>
                    <p className={s.copyright}>Clone educacional para portfolio.</p>
                </div>
            </div>
        </footer>
    )
}