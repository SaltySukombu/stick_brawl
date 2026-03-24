const config = {

    type:Phaser.AUTO,
    width: 2530,
    height: 1000,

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
let fireballs;

function preload(){
    // carrega uma imagem
    this.load.image('player','stick.png');
    this.load.image('enemy','untitled.png');
    this.load.image('fireballs','fireBall.png');
}
function create(){
    //muda a cor do background
    this.cameras.main.setBackgroundColor("#fff")
    //dicionando o personagem ao jogo com fisicas 
    player = this.physics.add.sprite(300,400,'player');
    enemy = this.physics.add.sprite(2100,400,'enemy');

    //coloca o tamanho do personagem
    player.setScale(0.5);
    
    player.setCollideWorldBounds(true);
    enemy.setScale(0.6);
    enemy.setCollideWorldBounds(true);

    // coloca a velocidade do inimigo
    enemy.setVelocityY(-250);

    //cria controles de teclado
    cursors = this.input.keyboard.createCursorKeys();

    fireballs = this.physics.add.group({
        defaultKey:"fireballs",
        maxSize: 10,
    })

    this.time.addEvent({
        delay: 1500,
        callback: () => shootFireball(this),
        loop: true,
    });

    this.physics.add.overlap(player,fireballs,hitplayer, null,this)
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
    //controla o movimento do inimigo
    if (enemy.body.blocked.up){
        enemy.setVelocityY(250);
    }

    else if (enemy.body.blocked.down){
        enemy.setVelocityY(-250);
    }
    
    fireballs.children.iterate(function(fireball){
        if (fireball && fireball.active){
            if (fireball.x < 0 || fireball.x > 2530 || fireball.y <0 || fireball.y >1000){
                fireball.setActive(false);
                fireball.setVisible(false);
                fireball.body.enable = false;
            }
        }
    })
}

function shootFireball(scene){
    let fireball = fireballs.get(enemy.x,enemy.y);
    if (fireball){
        fireball.setActive(true);
        fireball.setVisible(true);
        fireball.body.enable = true;
        fireball.setScale(0.5)
        let directionX = player.x - enemy.x;
        let directionY = player.y - enemy.y;
        let length = Math.sqrt(directionX * directionX + directionY * directionY);
        fireball.setVelocity(
            (directionX / length) * 300,
            (directionY / length) * 300,
        );
    }
}
function hitplayer(player,fireball){
    fireball.setActive(false);
    fireball.setVisible(false);
    fireball.body.enable = false;
    console.log("player atingido")
}