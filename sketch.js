const Motor = Matter.Engine,
    Mundo = Matter.World,
    Corpos = Matter.Bodies;
    Mouse = Matter.Mouse;

let motor, mundo;
let jogador;
let fundo;
let plat;
let nivel = 1
let nivelCarregado = false;
let plataformas = [];
let xaos = [];
let arvores = [];
let venoms = [];
let gameOver = false;
let restartButton;
let startButton;
let gameStarted = false;
let showHitboxes = false;
let musicaOriginal;
let espFrames = [];
let esps = [];

function preload(){

    imagemArvore = loadImage('assets/arvre.png')
    imagemFundo = loadImage('assets/fundo.png')
    
    // Carregar imagens do Venom
    venomFrames = [
        loadImage('assets/ven----om/v13.png'),
        loadImage('assets/ven----om/v23.png'),
        loadImage('assets/ven----om/v33.png'),
        loadImage('assets/ven----om/v43.png'),
    ]

    espFrames = [
        loadImage('assets/esps/esp1.png'),
        loadImage('assets/esps/esp2.png'),
        loadImage('assets/esps/esp3.png'),
        loadImage('assets/esps/esp4.png'),
        loadImage('assets/esps/esp5.png'),
        loadImage('assets/esps/esp6.png'),
        loadImage('assets/esps/esp7.png'),
        loadImage('assets/esps/esp8.png'),
        loadImage('assets/esps/esp9.png'),
        loadImage('assets/esps/esp10.png'),
        loadImage('assets/esps/esp11.png'),
    ]

    musicaOriginal = loadSound('assets/musicaoriginaliaiai.mp3');
}

function tocarMusicaFase(){
    if (!musicaOriginal) return;

    if (musicaOriginal.isPlaying()) {
        musicaOriginal.stop();
    }

    musicaOriginal.playMode('restart');
    musicaOriginal.setVolume(0.5);
    musicaOriginal.loop();
}


function setup() {
    createCanvas(windowWidth, windowHeight);
  
    motor = Motor.create();
    mundo= motor.world;

    fundo = createSprite (windowWidth/1, windowHeight/2 )
    fundo.addImage(imagemFundo)
    fundo.scale = 0.7
   
    startButton = createButton('Jogar');
    startButton.style('font-size', '28px');
    startButton.style('padding', '16px 32px');
    startButton.style('background', 'rgb(80, 80, 80)');
    startButton.style('color', '#fff');
    startButton.style('border', '2px solid #fff');
    startButton.style('border-radius', '10px');
    startButton.style('cursor', 'pointer');
    startButton.position((windowWidth - 160) / 2, (windowHeight / 2) + 60);
    startButton.mousePressed(startGame);
}

function startGame() {
    gameStarted = true;
    if (startButton) {
        startButton.hide();
    }
    tocarMusicaFase();
}

function draw() {
    
    console.log (espFrames.length)
    
    if (!gameStarted) {
        background(0);
        fill(255);
        textAlign(CENTER, CENTER);
        textSize(64);
        text('Jogo Venom', width / 2, height / 2 - 80);
        textSize(24);
        text('Pressione Jogar para iniciar', width / 2, height / 2 - 20);
        return;
    }

    background(0);
    let mouseMundoX = mouseX + camera.position.x - width / 2;
    let mouseMundoY = mouseY + camera.position.y - height / 2;

    Motor.update(motor);

       if (nivel == 1 && !nivelCarregado) {
        nivel1()
        nivelCarregado = true;
   }
   
    drawSprites()
    Matter.Body.setPosition(plat.corpo,{

        x:mouseMundoX,
        y:mouseMundoY

    })

    jogador.mostrar();
    //plat.mostrar();
    if(jogador &&jogador.corpo){
        camera.position.x = lerp(camera.position.x, jogador.corpo.position.x, 0.02);
        camera.position.y=height/2

    }else{
        return
    }

    for (let plataforma of plataformas){

        plataforma.mostrar()

    }

    for (let xao of xaos){

        xao.mostrar()
    

    }

    for (let venom of venoms){
        venom.mostrar()
    }

    for (let esp of esps){
        esp.show()
    }

    if (!gameOver) {
        verificarColisaoVenom();
        verificarSaidaDaTela();
    } else {
        if (typeof camera !== 'undefined' && camera) {
            camera.off();
        }
        fill(0, 180);
        rect(0, 0, width, height);
        textAlign(CENTER, CENTER);
        textSize(48);
        fill(255);
        text('Você perdeu', width / 2, height / 2 - 80);
        if (typeof camera !== 'undefined' && camera) {
            camera.on();
        }
    }

    // Borda preta na parte superior e inferior por cima de tudo
    if (typeof camera !== 'undefined' && camera) {
        camera.off();
    }
    drawVignette();
    noStroke();
    fill(0);
    rect(0, -300, width, 500);
    rect(0, height -165, width, 300);
    if (typeof camera !== 'undefined' && camera) {
        camera.on();
    }
}

function drawVignette() {
    if (typeof drawingContext === 'undefined') return;
    const ctx = drawingContext;
    let cx = width / 2;
    let cy = height / 2;

    if (typeof camera !== 'undefined' && camera && plat && plat.corpo) {
        cx = plat.corpo.position.x - camera.position.x + width / 2;
        cy = plat.corpo.position.y - camera.position.y + height / 2;
    }

    const radius = max(width, height) * 0.5;
    const gradient = ctx.createRadialGradient(cx, cy, radius * 0.15, cx, cy, radius);
    gradient.addColorStop(0, 'rgba(0, 0, 0, 0)');
    gradient.addColorStop(0.55, 'rgba(0, 0, 0, 0.20)');
    gradient.addColorStop(1, 'rgba(0, 0, 0, 0.94)');
    ctx.save();
    ctx.filter = 'blur(30px)';
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);
    ctx.filter = 'none';
    ctx.restore();
}

function nivel1(){
     plat = new Plataformas(mouseX, mouseY, 50 , 10)

    jogador = new Jogador(-1350, height-200, 100,100);
    if (typeof camera !== 'undefined' && camera) {
        camera.position.x = jogador.corpo.position.x + width * 0.3;
        camera.position.y = height / 2;
    }

    // Bordas invisíveis (somente laterais) para impedir sair da tela
    //const paredeEsquerda = Matter.Bodies.rectangle(-25, height/2, 50, height * 10, {isStatic: true, render:{visible:false}});
    //const paredeDireita = Matter.Bodies.rectangle(windowWidth + 25, height/2, 50, height * 10, {isStatic: true, render:{visible:false}});
    //Matter.World.add(mundo, [paredeEsquerda, paredeDireita]);

    const espacoArvore = 500;
    
    // Segunda linha de árvores (médias)
    for (let i = 0; i < 5; i++) {
        const x = i * (espacoArvore + 300) + 0;
        const y = height - 180 + random(-20, 20); // Variação de altura para efeito natural
        arvores.push(criarArvore(x, y, 0.1));
    }

    plataformas.push (new Plataformas(-1350, height -180, 200, 20))
    plataformas.push (new Plataformas(300, height -300, 200, 20))

    // Criar Venom com animação na parte esquerda da tela
    venoms.push(new Venom(-2500, height/2 - 80, 150, 150))

    esps.push(new Espinhos(-1000, height - 200, 50, 50))

    // Blocos vermelhos removidos — não serão mais criados aqui
    // (antes: criavam-se instâncias de `BlocoVermelho` e eram adicionadas a `xaos`)

    // Opcional: deixar alguns xaos cinza como base (se quiser, descomente)
    //for(let x = 50; x < windowWidth; x += 50) {
    //    xaos.push(new Xao(x, height - 25, 50, 50))
    //}
}

// Classe simples para árvores de fundo (sem colisão)
function criarArvore(x, y, scale) {
    const arvore = createSprite(x, y);
    arvore.addImage(imagemArvore);
    arvore.scale = scale;
    arvore.isArvore = true; // Marca como árvore de fundo
    return arvore;
}

function verificarColisaoVenom(){
    if (!jogador || !jogador.corpo) return;
    for (let venom of venoms) {
        if (venom.colidiu(jogador)) {
            ativarGameOver();
            break;
        }
    }
}

function verificarSaidaDaTela(){
    if (!jogador || !jogador.corpo) return;

    const posicao = jogador.corpo.position;
    const margem = jogador.altura / 2;

    if (posicao.y < -margem || posicao.y > height + margem) {
        ativarGameOver();
    }
}

function ativarGameOver(){
    if (gameOver) return;
    gameOver = true;
    Matter.Body.setVelocity(jogador.corpo, { x: 0, y: 0 });
    Matter.Body.setAngularVelocity(jogador.corpo, 0);
    Matter.Body.setStatic(jogador.corpo, true);

    if (restartButton) {
        restartButton.remove();
    }
    restartButton = createButton('Recomeçar');
    restartButton.style('font-size', '22px');
    restartButton.style('padding', '14px 26px');
    restartButton.style('background', '#000');
    restartButton.style('color', '#fff');
    restartButton.style('border', '2px solid #fff');
    restartButton.style('border-radius', '8px');
    restartButton.style('cursor', 'pointer');
    restartButton.position((windowWidth - 220) / 2, (windowHeight - 48) / 2 + 20);
    restartButton.mousePressed(restartGame);
}

function restartGame(){
    if (restartButton) {
        restartButton.remove();
        restartButton = null;
    }
    gameOver = false;

    arvores.forEach(arvore => arvore.remove());
    arvores = [];
    plataformas = [];
    xaos = [];
    venoms = [];

    Matter.World.clear(mundo, false);
    Matter.Engine.clear(motor);
    motor = Motor.create();
    mundo = motor.world;

    nivelCarregado = false;
    nivel1();
    tocarMusicaFase();
    if (typeof camera !== 'undefined' && camera && jogador && jogador.corpo) {
        camera.position.x = jogador.corpo.position.x + width * 0.3;
        camera.position.y = height / 2;
    }
}

function keyPressed(){
    if (gameOver) {
        return;
    }

    if(keyCode === 32){
        jogador.pular()
    }
    else if(keyCode === 65){
        jogador.mover(-0.05);
    }
    else if (keyCode === 68){
        jogador.mover(0.05)
    }
}

function windowResized(){
    resizeCanvas(windowWidth, windowHeight);
}