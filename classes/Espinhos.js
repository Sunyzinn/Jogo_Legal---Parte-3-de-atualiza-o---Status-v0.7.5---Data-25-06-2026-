class Espinhos {
  constructor(x, y, w, h) {
    this.body = Matter.Bodies.rectangle(x, y, w, h, { isStatic: true });
    this.w = w;
    this.h = h;
    Matter.World.add(mundo, this.body);

    if (typeof espFrames !== 'undefined' && espFrames.length === 3) {
      this.animacao = loadAnimation(
        espFrames[0], espFrames[1], espFrames[2],
      );
      this.animacao.frameDelay = 8;
    } else {
      this.animacao = null; 
    }
  }

  show() {
    const pos = this.body.position;
    
    push(); 
    imageMode(CENTER);
    translate(pos.x, pos.y);
    scale(0.001);
    
    // Verifica se a animação carregou corretamente antes de desenhar
    if (this.animacao) {
      animation(this.animacao, 0, 0);
    } else {
      // Fallback: desenha um retângulo vermelho se a imagem falhar
      fill(255, 0, 0);
      noStroke();
      rectMode(CENTER);
      // Multiplicado por 5 para compensar o scale(0.2)
      rect(0, 0, this.w * 5, this.h * 5); 
    }
    
    pop();
  }
}