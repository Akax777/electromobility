import { CreateAccountButton } from "@/components/Buttons/buttons"

const Content = () => {

    return (
        <div className={`bg-hero flex items-center pt-20 h-200`}  >
                <div className="flex flex-col pl-20 pr-[20%] gap-12">
                <h1 className="leading-18 text-6xl font-black text-white font-montserrat">
                    Soluciones de Carga <br/> para <span className="text-primary">Vehículos Eléctricos</span>.
                </h1>
                <p className="leading-10 text-3xl pr-[20%]">Phase conecta conductores, estaciones de carga y redes
eléctricas en una única plataforma inteligente y fluida.</p>
                <CreateAccountButton/>
                </div>
        </div>
    )
}
export default Content