class Plataformas{

    constructor(x, y, largura, altura){

    this.corpo = Matter.Bodies.rectangle (x,y,largura,altura, {isStatic:true, restitution:1.0, friction:0.2} )
    this.largura = largura;
    this.altura = altura;
    Matter.World.add (mundo, this.corpo);

    }

    mostrar(){

        const posicao = this.corpo.position;
        fill(128);
        rectMode(CENTER);
        rect(posicao.x, posicao.y, this.largura, this.altura);

    }


}