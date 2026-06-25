class Bloco {

    constructor(x, y, largura, altura, cor = 128) {
        this.corpo = Matter.Bodies.rectangle(x, y, largura, altura, { isStatic: true, restitution: 1.2 });
        this.largura = largura;
        this.altura = altura;
        this.cor = cor;
        Matter.World.add(mundo, this.corpo);
    }

    mostrar() {
        const posicao = this.corpo.position;
        push();
        fill(this.cor);
        rectMode(CENTER);
        rect(posicao.x, posicao.y, this.largura, this.altura);
        pop();
    }
}

class BlocoVermelho extends Bloco {
    constructor(x, y, largura, altura) {
        super(x, y, largura, altura, color(255, 0, 0));
    }
}
