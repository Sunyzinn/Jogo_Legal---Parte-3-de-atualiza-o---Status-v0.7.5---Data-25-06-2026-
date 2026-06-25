class Jogador{

    constructor(x, y, largura, altura){

        this.corpo = Matter.Bodies.rectangle (x, y, largura, altura,{restitution:1.5, frictionAir:0.02});
        this.largura = largura;
        this.altura = altura;
        this.pulosDisponiveis = 3;

        Matter.World.add (mundo, this.corpo);

        this.animacao = loadAnimation(
            'assets/player/ghost(0).png',
            'assets/player/ghost(1).png',
            'assets/player/ghost(2).png',
            'assets/player/ghost(3).png'
        )

        this.animacao.frameDelay = 100

    }

    mostrar(){

        const posicao = this.corpo.position;

        push()
        translate(posicao.x, posicao.y)
        scale(0.015)
        animation(this.animacao, 0, 0)
        
        if (typeof showHitboxes !== 'undefined' && showHitboxes) {
            noFill();
            stroke(0, 255, 0, 180);
            strokeWeight(2);
            rectMode(CENTER);
            rect(0, 0, this.largura, this.altura);
        }

       pop()

    }

    mover (direcao){

        Matter.Body.applyForce(this.corpo, this.corpo.position,{x:direcao, y:0});

    }

    pular(){
        if (this.pulosDisponiveis>0){
        Matter.Body.applyForce(this.corpo, this.corpo.position, {x:0, y:-0.1})
        this.pulosDisponiveis--

    }

}

}