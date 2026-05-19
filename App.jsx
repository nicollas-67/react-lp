import s from'./App.css'

function App() {
//js

  return (
    <>
    <nav>
      <span classname={s.navItens} onclick="navTo('s1')">
        <img src="../assets/icons/home.png" alt="Jogo" width="30px" />
        <a classname={s.navWords}>Jogo</a>
      </span>
      <span classname={s.navItens}onclick="navTo('s2')">
        <img src="../assets/icons/box.png" alt="Carros" width="30px" />
        <a classname={s.navWords}>Carros</a>
      </span>
      <span classname={s.navItens} onclick="navTo('s3')">
        <img src="../assets/icons/video.png" alt="Vídeo" width="30px" />
        <a classname={s.navWords}>Vídeo</a>
      </span>
      <span classname={s.navItens} onclick="navTo('s4')">
        <img src="../assets/icons/mobile.png" alt="Contato" width="30px" />
        <a classname={s.navWords}>Contato</a>
      </span>
    </nav>
    <main>
      <section id="s1">
        <h1>Need for Speed</h1>
        <h2>Best racing game of all times.</h2>
      </section>
      <section id="s2">
        <div classname={s.card}>
          <img width="300px" height="auto" src="../assets/images/01.jpg" alt="nfs1" />
          <div>
            <h4>Need for Speed: Underground 2</h4>
            <p>Traz uma cidade vibrante onde o jogador alterna entre corridas legais durante o dia e disputas ilegais à noite. O sistema de risco e reputação adiciona tensão extra, especialmente quando a polícia entra em cena.</p>
          </div>
        </div>
        <div classname={s.card}>
          <img width="300px" height="auto" src="../assets/images/02.jpg" alt="nfs2" />
          <div>
            <h4>Need for Speed: Most Wanted</h4>
            <p>Um dos jogos mais marcantes da franquia, trazendo corridas de rua, tuning extremo e uma atmosfera urbana cheia de neon. Seu mundo aberto e a liberdade de customização fizeram dele um clássico entre fãs de velocidade</p>
          </div>
        </div>
        <div classname={s.card}>
          <img width="300px" height="auto" src="../assets/images/03.jpg" alt="nfs3" />
          <div>
            <h4>Need for Speed Heat</h4>
            <p>Conhecido pelas perseguições policiais intensas e pela icônica lista Blacklist, ele mistura adrenalina e estratégia em cada corrida. A combinação de carros exóticos, narrativa envolvente e ação constante tornou esse título um dos mais lembrados da série.</p>
          </div>
        </div>
      </section>
      <section id="s3">
        <iframe
          classname={s.vid}
          src="https://www.youtube.com/embed/9ewiJJe_nYI?si=QBAFa5Ym9jjekUK2&autoplay=0"
          title="YouTube video player"
          frameborder="0"
          allow="
            accelerometer;
            autoplay;
            clipboard-write;
            encrypted-media;
            gyroscope;
            picture-in-picture;
            web-share;
          "
          referrerpolicy="strict-origin-when-cross-origin"
          allowfullscreen
        ></iframe>
      </section>
      <section id="s4">
        <h3>CONTATO</h3>
      
        <div classname={s.formulario}>
          <label for="nome">Nome:</label>
          <input type="text" id="nome" placeholder="Digite seu nome"/>
          <label for="assunto">Mensagem:</label>
          <textarea id="assunto" placeholder="Digite uma mensagem"></textarea>
          <button onclick="enviar()">ENVIAR</button>
        </div>
        <div>
          <div id="saturno-container"></div>
        </div>
      </section>
    </main>
    <footer>
      <a href="https://www.facebook.com" target="_blank">
        <img width="40px" src="../assets/icons/facebook.png" alt="facebook" />
      </a>
      <a href="https://www.instagram.com" target="_blank">
        <img width="40px" src="../assets/icons/instagram.png" alt="instagram" />
      </a>
      <a href="https://www.linkedin.com" target="_blank">
        <img width="40px" src="../assets/icons/linkedin.png" alt="linkedin" />
      </a>
    </footer>
    </>
  )
}

export default App
