import Article from "./componentes/article"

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

  return (
    <div className="bg-[url('/src/assets/spaceBG.png')] bg-cover">

      <header className="border rounded m-1.5 p-2 flex justify-center bg-gray-300/40">
        DAMMIT THEY REACHED SPACE
      </header>
      <main>

        

        
        <div className="justify-"> Enemigos</div>
        <section className={BaseSectionCSS}>
          {ENEMIGOS.map((item) => 
            <Article key={item.titulo}
              imgSrc={item.imgSrc}
              title={item.title}
              description={item.description}
            />
          )}
        </section>

        <div> Power Ups
        <section className={BaseSectionCSS}>
          {POWERUPS.map((item) => 
            <Article key={item.titulo}
              imgSrc={item.imgSrc}
              title={item.title}
              description={item.description}
            />
          )}
        </section>
        </div>
      </main>
    </div>
  )
}

export default App
