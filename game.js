const config = {

    type:Phaser.AUTO,
    width: 1920,
    height: 750,

    physics: {
        default: 'arcade',
    
        arcade: {
            gravity: {y:0},
            debug:false,
        
        }
    },
    scene : {
        preload: preload,
        create: create,
        update: update,
    }

};

const game = new Phaser.Game(config);

let player;
let cursors;
let enemy;
let playerCollision = true;

function preload(){
    // carrega uma imagem
    this.load.image('player','stick.png');
    this.load.image('enemy','untitled.png');
}
function create(){
    //muda a cor do background
    this.cameras.main.setBackgroundColor("#ffffff")
    //dicionando o personagem ao jogo com fisicas 
    player = this.physics.add.sprite(400,300,'player');
    enemy = this.physics.add.sprite(1400,300,'enemy');

    //coloca o tamanho do personagem
    player.setScale(0.5);
    
    player.setCollideWorldBounds(true);
    enemy.setScale(0.6);
    enemy.setCollideWorldBounds(true);

    //cria controles de teclado
    cursors = this.input.keyboard.createCursorKeys();
}

function update(){
    //movimentação do personagem
    if (cursors.left.isDown){
        player.x -= 3;
    }
    else if (cursors.right.isDown){
        player.x += 3;
    }
    if (cursors.up.isDown){
        player.y -= 3;
    }
    else if (cursors.down.isDown){
        player.y += 3;
    }
}