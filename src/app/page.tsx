import About from "@/components/LandingPage/Content/About";
import Content from "@/components/LandingPage/Content/Content";
import Navbar from "@/components/LandingPage/NavBar/NavBar";


export default function Home() {
  return (
    <div>
      <Navbar />
      <Content />
      <About />
    </div>
  );
}
