import Article from "./componentes/article"

const BaseSectionCSS = "flex flex-wrap border rounded m-3"

function App() {

  return (
    <div className="bg-[url('/src/assets/spaceBG.png')]">

      <header className="border rounded m-1.5 p-2 flex text-center">
        DAMMIT THEY REACHED SPACE
      </header>
      <main>

        

        
        <div> Enemigos</div>
        <section className={BaseSectionCSS}>
          
          <Article
            imgSrc="./src/assets/enemies/SpaceBeaver(1).png"
            title="Castor Común"
            description="El Castor basico bajara poco a poco por la pantalla mientras dispara proyectiles hacia abajo."
          />

          <Article
            imgSrc="./src/assets/enemies/ExplosiveBobert.png"
            title="Castor Explosivo"
            description="Cuando el castor explosivo aparece en la escena, este se pondra a perseguri al jugador activamente, si este consigue acercarse lo suficiente empezara un countdown el cual terminara con el explotando."
          /> 

          <Article
            imgSrc="./src/assets/enemies/CastorXer_atacando.png"
            title="CastorXer"
            description="Cuando el CastorXer aparece en escena, atacara al jugador con veloces proyectiles que apareceran desde los laterales de la escena."
          />
          <Article
            imgSrc="./src/assets/enemies/NinjaBeaver.png"
            title="Castor Ninja"
            description="El castor ninja es una versión mas pequeña del castor basico el cuál hace todas sus acciones el doble de rápido."
          />                 
        </section>

        <div> Power Ups</div>
        <section className={BaseSectionCSS}>
          <Article
            imgSrc="./src/assets/PU/canonPU.png"
            title="Canon PU"
            description="Al equiparte el cañon tus proyectiles haran el doble de daño."
          />   
          <Article
            imgSrc="./src/assets/PU/BackUpPU(1).png"
            title="BackUp PU"
            description="Al equiparte el backUp un conejito de acompañara y disparara proyectiles a tu lado."
          />

          <Article
            imgSrc="./src/assets/PU/healthPU.png"
            title="Health PU"
            description="Al equiparte el botiquin, te curaras toda tu vida"
          /> 
          <Article
            imgSrc="./src/assets/PU/missilePU.png"
            title="Missile PU"
            description="Al equiparte el misil, cada vez que dispares lanzaras un proyectile adicional"
          />  


        </section>
      </main>
    </div>
  )
}

export default App
