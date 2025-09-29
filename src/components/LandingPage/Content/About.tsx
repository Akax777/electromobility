import Image from "next/image"

const About = () => {

    return (
        <div className={`flex flex-row gap-7 items-center h-180 mx-24`}  >
            <div className="flex flex-col gap-9 px-2 justify-center">
                <h2 className="font-bold font-montserrat leading-15 text-5xl ">
                    Pioneros en la Instalación de Cargadores Eléctricos
                </h2>
                <p className="text-2xl">
                    Con años de experiencia en el sector energético y una pasión por la innovación sostenible, nuestro equipo de expertos certificados se dedica a proporcionar soluciones de carga seguras, eficientes y a la medida para residencias, empresas y espacios públicos.
                </p>
            </div>
            <Image src="/landingpage/About/AboutImage.svg" width='629' height="395" alt="aboutImage"/>
        </div>
    )
}
export default About