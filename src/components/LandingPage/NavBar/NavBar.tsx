import Link from "next/link"
import Logo from "./Logo"
import { LoginButton } from "@/components/Buttons/buttons"

const Navbar = () => {

    const links = [
        { href: "#", label: "Nosotros" },
        { href: "#", label: "Caracteristicas" },
        { href: "#", label: "Pasos" },
        { href: "#", label: "Contáctenos" }
    ];

    return (
        <header className="backdrop-blur-md flex items-center  h-[112px] px-20 fixed w-[100vw]">
            <Logo />
            <div className=" flex items-center mx-auto justify-between gap-9 tracking-wide text-white text-[15px]">
                {links.map((link, index) => (
                    <Link className="hover:text-primary" key={index} href={link.href}>
                        {link.label}
                    </Link>
            ))}
            </div>
            <div className="flex items-center">
                <LoginButton />
            </div>
        </header>
        
    )
}
export default Navbar
