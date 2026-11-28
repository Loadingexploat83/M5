import Article from "./componentes/article"
import { useState } from "react";
import './App.css'

const BaseSectionCSS = "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5"
const ENEMIGOS = [
  {imgSrc:"./src/assets/enemies/SpaceBeaver(1).png", title: "Castor Común", description:"El Castor basico bajara poco a poco por la pantalla mientras dispara proyectiles hacia abajo."},

  {
    imgSrc:"./src/assets/enemies/ExplosiveBobert.png",
    title:"Castor Explosivo",
    description:"Cuando el castor explosivo aparece en la escena, este se pondra a perseguri al jugador activamente, si este consigue acercarse lo suficiente empezara un countdown el cual terminara con el explotando."
  },
  {
    imgSrc:"./src/assets/enemies/CastorXer_atacando.png",
    title:"CastorXer",
    description:"Cuando el CastorXer aparece en escena, atacara al jugador con veloces proyectiles que apareceran desde los laterales de la escena."
          
  },
  {
    
   imgSrc:"./src/assets/enemies/NinjaBeaver.png",
   title:"Castor Ninja",
    description:"El castor ninja es una versión mas pequeña del castor basico el cuál hace todas sus acciones el doble de rápido."
          
  }

]

const POWERUPS = [
  {
     imgSrc:"./src/assets/PU/canonPU.png",
      title:"Canon PU",
      description:"Al equiparte el cañon tus proyectiles haran el doble de daño."    
  },
  {
    imgSrc:"./src/assets/PU/BackUpPU(1).png",
    title:"BackUp PU",
    description:"Al equiparte el backUp un conejito de acompañara y disparara proyectiles a tu lado."      
  },
  {
    imgSrc:"./src/assets/PU/healthPU.png",
    title:"Health PU",
    description:"Al equiparte el botiquin, te curaras toda tu vida"     
  },
  {
    imgSrc:"./src/assets/PU/missilePU.png",
    title:"Missile PU",
    description:"Al equiparte el misil, cada vez que dispares lanzaras un proyectile adicional"
  }
]



function App() {
  const [oscuro, setOscuro] = useState(true);

  return (
    <div className={oscuro ? "dark" : ""}>
      
    <div className="min-h-screen bg-slate-100 bg-[url('/src/assets/spaceBG.png')] bg-cover bg-center bg-fixed text-slate-900 dark:text-white">

      <header className="border rounded m-1.5 p-2 bg-white/80 backdrop-blur-md dark:border-white/15  dark:bg-espacio/80 ">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <span className="font-extrabold tracking-wide text-naranja dark:text-cian">
              DAMMIT THEY REACHED SPACE
        </span>

        <nav className="hidden md:flex gap-6 text-sm font-medium">
          <a href="#enemigos" className="hover:text-naranja"> Enemigos</a>
          <a href="#powerups" className="hover:text-naranja"> PowerUps</a>
        </nav>
        <button
          onClick={() => setOscuro(!oscuro)}
          className="px-3 py-1.5 rounded cursor-pointer dark:border-white/25"
          > 
            {oscuro ? "Claro" : "Oscuro"}
        </button>
      </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 pb-16 space-y-12">

        <section id="enemigos">
          <h2 className="text-2xl font-bold mb-4"> Enemigos </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
            {ENEMIGOS.map((item) => 
              <Article key={item.title}
                imgSrc={item.imgSrc}
                title={item.title}
                description={item.description}
              />
            )}
          </div>
        </section>

        <section id="powerups">
                    <h2 className="text-2xl font-bold mb-4"> Power Ups </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
            {POWERUPS.map((item) => 
              <Article key={item.title}
                imgSrc={item.imgSrc}
                title={item.title}
                description={item.description}
              />
            )}
          </div>
        </section>
      </main>
    </div>
    
    </div>
  )
}

export default App
