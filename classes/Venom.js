class Venom {

    constructor(x = 100, y = height / 2, largura = 150, altura = 150) {
        this.x = x;
        this.y = y;
        this.largura = largura;
        this.altura = altura;
        this.tempoInicio = millis();
        this.velocidade = 4; // pixels por frame (velocidade lenta)
        this.hitboxRaio = 600;
        
        // Criar animação com as imagens carregadas
        if (typeof venomFrames !== 'undefined' && venomFrames.length === 4) {
            // Sequência: 1 -> 2 -> 3 -> 4 -> 3 -> 2 (vai e volta)
            this.animacao = loadAnimation(
                venomFrames[0],
                venomFrames[1],
                venomFrames[2],
                venomFrames[3],
                venomFrames[2],
                venomFrames[1]
            );
            this.animacao.frameDelay = 5;
        }
    }

    mostrar() {
        // Após 3 segundos, começar a mover para leste
        let tempoDecorrido = millis() - this.tempoInicio;
        if (tempoDecorrido >= 3000 && !gameOver) {
            this.x += this.velocidade;
        }

        if (this.animacao) {
            push();
            // Renderizar fora da câmera para ficar na parte esquerda da tela
            if (typeof camera !== 'undefined' && camera) {
                camera.off();
            }

            if (showHitboxes) {
                noFill();
                stroke(255, 0, 0, 180);
                strokeWeight(2);
                circle(this.x, this.y, this.hitboxRaio * 2);
            }
            
            imageMode(CENTER);
            translate(this.x, this.y);
            scale (0.2)
            animation(this.animacao, 0, 0);
            
            if (typeof camera !== 'undefined' && camera) {
                camera.on();
            }
            pop();
        }
    }

    colidiu(jogador) {
        if (!jogador || !jogador.corpo) {
            return false;
        }
        const px = jogador.corpo.position.x;
        const py = jogador.corpo.position.y;
        const distancia = dist(px, py, this.x, this.y);
        return distancia <= this.hitboxRaio;
    }
}
