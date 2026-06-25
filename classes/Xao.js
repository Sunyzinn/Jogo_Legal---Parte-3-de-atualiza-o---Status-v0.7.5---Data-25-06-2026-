class Xao{

    constructor(x, y, largura, altura){

    this.corpo = Matter.Bodies.rectangle (x,y,largura,altura, {isStatic:true, restitution:1.2} )
    this.largura = largura;
    this.altura = altura;
    Matter.World.add (mundo, this.corpo);

    this.image = loadImage('assets/xao.png')
    }

    mostrar(){

        const posicao = this.corpo.position;
        fill(128);
        rectMode(CENTER);
        rect(posicao.x, posicao.y, this.largura, this.altura);

    }


}