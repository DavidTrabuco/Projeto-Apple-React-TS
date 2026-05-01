
import { productsStyles as s } from "./style";
import Iphone from "../../public/images/iphoneProduct .jpg";
import Ipad from "../../public/images/ipad.webp";
import AirPods from "../../public/images/airpods.webp";
import MacBook from "../../public/images/macbookProduct.jpg";




interface Product {
    name: string;
    tagline: string;
    dark: boolean;
    image: string;
}

const products: Product[] = [
    { name: "iPhone 16", tagline: "Câmera. Conexão. Apple Intelligence.", dark: true, image: Iphone },
    { name: "MacBook Pro", tagline: "Desempenho insano. Para coisas incríveis.", dark: false, image: MacBook },
    { name: "iPad Pro", tagline: "Fino. Poderoso. Apple Intelligence.", dark: true, image: Ipad },
    { name: "AirPods Pro", tagline: "Som. Silêncio. Magia.", dark: false, image: AirPods },
]

export default function Products() {
    return (
        <section id="produtos" className={s.section}>
            <div className={s.grid}>
                {products.map((product, i) => (
                    <div key={i} className={product.dark ? s.cardDark : s.cardLight}>
                        <div className={s.cardImageArea}>
                            {product.image && <img src={product.image} alt={product.name} className={s.cardImageArea} />}
                        </div>
                        <div className={s.cardContent}>
                            <h2 className={product.dark ? s.cardTitleDark : s.cardTitleLight}>
                                {product.name}
                            </h2>
                            <p className={product.dark ? s.cardTaglineDark : s.cardTaglineLight}>
                                {product.tagline}
                            </p>
                            <div className={s.cardLinks}>
                                <a href="#" className={s.linkLearnMore}>Saiba mais</a>
                                <a href="#" className={product.dark ? s.linkBuyDark : s.linkBuyLight}>
                                    Comprar ›
                                </a>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}
