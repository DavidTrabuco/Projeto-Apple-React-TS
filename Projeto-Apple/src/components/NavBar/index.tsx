import { navBarStyles } from "./style";
import { Search, ShoppingBag } from "lucide-react";

interface NavItem {
    nome: string;
    link: string;
}

const navItems: NavItem[] = [
    { nome: "Home", link: "Home" },
    { nome: "Sobre", link: "Sobre" },
    { nome: "Produtos", link: "Produtos" },
    { nome: "Contato", link: "Contato" },
]

export default function NavBar() {
    return (
        <nav className={navBarStyles.nav}>
            <div className={navBarStyles.container}>

                <a href="Home" className={navBarStyles.logo}>
                    Apple
                </a>

                <ul className={navBarStyles.navList}>
                    {navItems.map((item, index) => (
                        <li key={index}>
                            <a href={item.link} className={navBarStyles.navLink}>
                                {item.nome}
                            </a>
                        </li>
                    ))}
                </ul>

                

                
                <div className={navBarStyles.actions}>                                                   
                          <a href="#" className={navBarStyles.actionIcon}>                                     
                         <Search size={18} />                                                             
                        </a>                                                                                 
                       <a href="#" className={navBarStyles.actionIcon}>                                     
                           <ShoppingBag size={18} />                                                        
                       </a>            
                       <button className={navBarStyles.button}>Faça um orçamento</button>
                                                                           
                   </div>  

            </div>
        </nav>
    )
}
