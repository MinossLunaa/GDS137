var canvas; var context; var timer;
var interval = 1000 / 60;
const GRAVEYARD = 50000;
var showHitboxes = false;

var enemySpeed = 7.25;
var enemyDamage = 1;


var pistolSound = new Audio("sfx/pistol_sfx.mp3");
var smgSound = new Audio("sfx/smg_sfx.mp3")
//upgrades
var hpMult = 0;
var damageMult = 1;
var speedMult = 1;
var vampiric = false;
var vammopiric = false;

var score = 0;
var healthColor = "white";
var playerModel = bam_pistol;

var ammo = 10;
var ammoUsage = 1;

var pistol = true;
var shotgun = false;
var sniper = false;
var smg = false;

var canShoot = true;
var damage = 0;
var shootDist = 0;
var shootCooldown = 0;
var isShooting = false;

var lastKnownFireEndPoint;
var lastKnownPlayerOrigin;

var doorOpen1 = true; 
var doorOpen2 = true; 
var doorOpen3 = true; 
var doorOpen4 = true; 
var doorOpen5 = true;

//images==============================================================
var alien = document.getElementById("alien");
var blank = document.getElementById("blank");
var shooting = document.getElementById("shooting");

var bam_pistol = document.getElementById("bam_pistol");
var bam_shotgun = document.getElementById("bam_shotgun");
var bam_smg = document.getElementById("bam_smg");
var bam_sniper = document.getElementById("bam_sniper");

var hp_image = document.getElementById("heart");
var ammo_image = document.getElementById("bullet");
var money_image = document.getElementById("money");

//shop================================================================
var exitIcon = new GameObject(890, 600, 175, 175, "red");
var icon1 = new GameObject(125, 100, 200, 200, "blue");
var icon2 = new GameObject(410, 100, 200, 200, "blue");
var icon3 = new GameObject(790, 100, 400, 200, "blue");
var icon4 = new GameObject(125, 350, 200, 200, "blue");
var icon5 = new GameObject(365, 350, 200, 200, "blue");
var icon6 = new GameObject(620, 350, 200, 200, "blue");
var icon7 = new GameObject(125, 575, 200, 200, "blue");
var icon8 = new GameObject(365, 575, 200, 200, "blue");
var icon9 = new GameObject(600, 575, 200, 200, "blue");

const icons = [exitIcon, icon1, icon2, icon3, icon4, icon5, icon6, icon7, icon8, icon9];


canvas = document.getElementById("canvas");
context = canvas.getContext("2d");

//name   x  y    w  h    color    hp    layer
var player = new GameObject(canvas.width/2,canvas.height/2, 25, 25, "red", 100);

//var enemy1 = new GameObject(700, 375, 75, 75, "green", 100, 1);
//var enemy1rad = new GameObject(enemy1.x, enemy1.y, 375, 375, "yellow");
//var enemy1money = new GameObject(enemy1.x, enemy1.y, 25, 25, "lime");

const floors = [];
const walls = [];
const leftWall = [];
const rightWall = [];
const topWall = [];
const bottomWall = [];

const corner1Wall = [];
const corner2Wall = [];
const corner3Wall = [];
const corner4Wall = [];
const corner5Wall = [];
const corner6Wall = [];
const corner7Wall = [];
const corner8Wall = [];

const leftDamaged = [];
const rightDamaged = [];
const leftPoster = [];
const rightPoster = [];

const targets = [];
const enemies = [];
const keys = [];
const doors = [];
const ammoPickup = [];
const healthPickup = [];
const allEnemyRadius = [];
const allEnemyMoney = [];

timer = setInterval(animate, interval);

var states = [];
var currentState = "menu";

var map = [

   //1  2  3  4  5  6  7  8  9  10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1], //1
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1], //2
    [1, 1, 1, 1, 1, 1,20, 9, 9, 9,21, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1], //3
    [1, 1, 1, 1, 1, 1,45, 0, 0, 0,32, 9, 9,21, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1], //4
    [1, 1, 1, 1, 1, 1,52, 3, 6, 0, 0, 5, 0,51, 1, 1, 1, 1,20, 9, 9, 9,21, 1, 1, 1, 1, 1, 1, 1], //5
    [1, 1, 1, 1, 1, 1,45, 6, 0, 0,30,31, 0,32, 9, 9, 9, 9,33, 0, 6, 0, 8, 1, 1, 1, 1, 1, 1, 1], //6
    [1, 1, 1, 1, 1, 1,22,31, 6,30,23,45, 3, 0, 0, 5, 0, 0, 0, 6, 4, 6,53, 1, 1, 1, 1, 1, 1, 1], //7
    [1, 1, 1, 1, 1, 1, 1,45, 0, 8, 1,22,10,31, 6,30,10,10,31, 0, 6, 0,51, 1, 1, 1, 1, 1, 1, 1], //8
    [1, 1, 1, 1, 1, 1,20,33, 0,32,21, 1, 1,50, 0, 8, 1, 1,22,10,10,10,23, 1, 1, 1, 1, 1, 1, 1], //9
    [1, 1, 1, 1, 1, 1,45, 6, 0, 6, 8, 1, 1,45, 0, 8, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1], //10
    [1, 1, 1, 1, 1, 1,22,31, 0,30,23, 1, 1,45, 6,51, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1], //11
    [1, 1, 1, 1, 1, 1, 1,50, 0, 8, 1, 1, 1,45, 0, 8, 1, 1,20, 9, 9, 9, 9, 9,21, 1, 1, 1, 1, 1], //12
    [1, 1, 1, 1, 1, 1,20,33, 0,32,21, 1, 1,45, 0, 8, 1, 1,45, 3, 0, 0, 0, 2, 8, 1, 1, 1, 1, 1], //13
    [1, 1, 1, 1, 1, 1,45, 6, 0, 2, 8, 1,20,33, 6,32, 9, 9,33, 0, 0, 0, 0, 0, 8, 1, 1, 1, 1, 1], //14
    [1, 1, 1, 1, 1, 1,22,31, 4,30,23, 1,52, 2, 0, 0, 0, 0, 5, 0, 0, 7, 0, 0,53, 1, 1, 1, 1, 1], //15
    [1, 1, 1, 1, 1, 1, 1,22,10,23, 1, 1,22,31, 0,30,10,10,31, 0, 0, 0, 0, 0, 8, 1, 1, 1, 1, 1], //16
    [1, 1, 1, 1,20, 9, 9, 9, 9, 9, 9,21, 1,45, 0, 8, 1, 1,45, 2, 0, 0, 0, 3, 8, 1, 1, 1, 1, 1], //17
    [1, 1, 1, 1,45, 0, 5, 4, 0, 0, 6, 8, 1,50, 0, 8, 1, 1,22,10,10,10,10,10,23, 1, 1, 1, 1, 1], //18
    [1, 1, 1, 1,45, 0,30,31, 2, 3, 0,32, 9,33, 0, 8, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1], //19
    [1, 1, 1, 1,52, 6, 8,45, 0, 6, 0, 0, 0, 6, 0,51, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1], //20
    [1, 1, 1, 1,45, 0, 8,22,10,10,31, 0,30,10,10,23, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1], //21
    [1, 1, 1, 1,45, 0, 8, 1, 1, 1,50, 0,32, 9, 9, 9, 9, 9, 9, 9, 9,21, 1, 1, 1, 1, 1, 1, 1, 1], //22
    [1, 1, 1, 1,45, 0, 8, 1, 1, 1,45, 0, 6, 6, 5, 0, 0, 0, 0, 2, 0, 8, 1, 1, 1, 1, 1, 1, 1, 1], //23
    [1, 1, 1,20,33, 0,32,21, 1, 1,22,10,10,10,10,10,10,31, 6, 6, 0, 8, 1, 1, 1, 1, 1, 1, 1, 1], //24
    [1, 1, 1,45, 6, 0, 0,51, 1, 1, 1, 1, 1, 1, 1, 1, 1,45, 3, 0, 6,51, 1, 1, 1, 1, 1, 1, 1, 1], //25
    [1, 1, 1,45, 0, 4, 0, 8, 1, 1, 1, 1, 1, 1, 1, 1, 1,22,31, 0,30,23, 1, 1, 1, 1, 1, 1, 1, 1], //26
    [1, 1, 1,50, 2, 6, 3, 8, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1,45, 4, 8, 1, 1, 1, 1, 1, 1, 1, 1, 1], //27
    [1, 1, 1,22,10,10,10,23, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1,22,10,23, 1, 1, 1, 1, 1, 1, 1, 1, 1], //28
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1], //29
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]  //30

]

var mapObjects = [];

states["setup"] = function () {

    mapObjects.length = 0

    targets.length = 0
    enemies.length = 0
    keys.length = 0
    doors.length = 0
    ammoPickup.length = 0
    healthPickup.length = 0
    allEnemyRadius.length = 0
    allEnemyMoney.length = 0

    floors.length = 0
    walls.length = 0
    leftWall.length = 0
    rightWall.length = 0
    topWall.length = 0
    bottomWall.length = 0
    corner1Wall.length = 0
    corner2Wall.length = 0
    corner3Wall.length = 0
    corner4Wall.length = 0
    corner5Wall.length = 0
    corner6Wall.length = 0
    corner7Wall.length = 0
    corner8Wall.length = 0
    leftDamaged.length = 0
    rightDamaged.length = 0
    leftPoster.length = 0
    rightPoster.length = 0

    player.hp = 100;
    hpMult = 0;
    damageMult = 1;
    speedMult = 1;
    vampiric = false;
    vammopiric = false;
    healthColor = "white";
    playerModel = bam_pistol;   
    ammo = 10;
    ammoUsage = 1;  
    pistol = true;
    shotgun = false;
    sniper = false;
    smg = false;    
    canShoot = true;
    damage = 0;
    shootDist = 0;
    shootCooldown = 0;  
    doorOpen1 = true; 
    doorOpen2 = true; 
    doorOpen3 = true; 
    doorOpen4 = true; 
    doorOpen5 = true;
    isShooting = false;

    icon5.y = 350;
    icon6.y = 350;
    icon7.y = 575;
    icon8.y = 575;
    icon9.y = 575;

    for (var x = 0; x < 30; x++) {
        for (var y = 0; y < 30; y++) {
            if(map[y][x] == 2){
                let newAmmo = new GameObject(x*400 + randomNum(-100, 100),y*400 + randomNum(-100, 100),64,64,"yellow");
                newAmmo.layer = 0;
                mapObjects.push(newAmmo);
                ammoPickup.push(newAmmo);
            }

            if(map[y][x] == 3){
                let newHealth = new GameObject(x*400 + randomNum(-100, 100),y*400 + randomNum(-100, 100),64,64,"red");
                newHealth.layer = 0;
                mapObjects.push(newHealth);
                healthPickup.push(newHealth);
            }

            if(map[y][x] == 4){
                var newKey = new GameObject(x*400,y*400,50,50,"pink");
                newKey.layer = 3;
                mapObjects.push(newKey);
                keys.push(newKey);
            }

            if(map[y][x] == 5){
                var newDoor = new GameObject(x*400,y*400,40,400,"blue");
                newDoor.layer = 2;
                mapObjects.push(newDoor);
                doors.push(newDoor);
            }

            if(map[y][x] == 6)
            {
                let temp = randomNum(-60, 60);
                let newEnemyMoney = new GameObject(x*400 + temp,y*400 + temp, 25,25, "lime")
                newEnemyMoney.layer = 0
                mapObjects.push(newEnemyMoney)
                allEnemyMoney.push(newEnemyMoney)

                let newEnemyRadius = new GameObject(x*400 + temp,y*400 + temp,325,325,"yellow")
                newEnemyRadius.layer = 0
                mapObjects.push(newEnemyRadius)
                allEnemyRadius.push(newEnemyRadius)

                let newEnemy = new GameObject(x * 400 + temp,y * 400 + temp, 125,125,"green",100)
                newEnemy.layer = 1
                mapObjects.push(newEnemy)
                targets.push(newEnemy)
                enemies.push(newEnemy)

            }

            if(map[y][x] == 7){
                let newBossMoney = new GameObject(x*400,y*400, 25,25, "lime")
                newBossMoney.layer = 0
                mapObjects.push(newBossMoney)
                allEnemyMoney.push(newBossMoney)

                let newBossRadius = new GameObject(x*400,y*400,1200,1200,"yellow")
                newBossRadius.layer = 0
                mapObjects.push(newBossRadius)
                allEnemyRadius.push(newBossRadius)

                let newBoss = new GameObject(x*400,y*400,800,800, "green", 500)
                newBoss.layer = 1;
                mapObjects.push(newBoss)
                targets.push(newBoss)
                enemies.push(newBoss)
            }
            //floor
            if(map[y][x] == 0 || map[y][x] == 2 || map[y][x] == 3 || 
                map[y][x] == 4 || map[y][x] == 5 || map[y][x] == 6|| map[y][x] == 7){
                let newGo = new GameObject(x * 400, y * 400, 400, 400);
                newGo.layer = 0; 
                mapObjects.push(newGo);
                floors.push(newGo);
            }
            //blank wall
            if(map[y][x] == 1){
                let newGo = new GameObject(x * 400, y * 400, 400, 400);
                newGo.layer = 2; 
                mapObjects.push(newGo);
                //targets.push(newGo);
                walls.push(newGo);
            }
            //walls
            if(map[y][x] == 45){
                let newGo = new GameObject(x * 400, y * 400, 400, 400);
                newGo.layer = 2; 
                mapObjects.push(newGo);
                //targets.push(newGo);
                leftWall.push(newGo);
            }
            if(map[y][x] == 8){
                let newGo = new GameObject(x * 400, y * 400, 400, 400);
                newGo.layer = 2; 
                mapObjects.push(newGo);
                //targets.push(newGo);
                rightWall.push(newGo);
            }
            if(map[y][x] == 9){
                let newGo = new GameObject(x * 400, y * 400, 400, 400);
                newGo.layer = 2; 
                mapObjects.push(newGo);
                //targets.push(newGo);
                topWall.push(newGo);
            }
            if(map[y][x] == 10){
                let newGo = new GameObject(x * 400, y * 400, 400, 400);
                newGo.layer = 2; 
                mapObjects.push(newGo);
                //targets.push(newGo);
                bottomWall.push(newGo);
            }
            if(map[y][x] == 20){
                let newGo = new GameObject(x * 400, y * 400, 400, 400);
                newGo.layer = 2; 
                mapObjects.push(newGo);
                //targets.push(newGo);
                corner1Wall.push(newGo);
            }
            if(map[y][x] == 21){
                let newGo = new GameObject(x * 400, y * 400, 400, 400);
                newGo.layer = 2; 
                mapObjects.push(newGo);
                //targets.push(newGo);
                corner2Wall.push(newGo);
            }
            if(map[y][x] == 22){
                let newGo = new GameObject(x * 400, y * 400, 400, 400);
                newGo.layer = 2; 
                mapObjects.push(newGo);
                //targets.push(newGo);
                corner3Wall.push(newGo);
            }
            if(map[y][x] == 23){
                let newGo = new GameObject(x * 400, y * 400, 400, 400);
                newGo.layer = 2; 
                mapObjects.push(newGo);
                //targets.push(newGo);
                corner4Wall.push(newGo);
            }
            if(map[y][x] == 30){
                let newGo = new GameObject(x * 400, y * 400, 400, 400);
                newGo.layer = 2; 
                mapObjects.push(newGo);
                targets.push(newGo);
                corner5Wall.push(newGo);
            }
            if(map[y][x] == 31){
                let newGo = new GameObject(x * 400, y * 400, 400, 400);
                newGo.layer = 2; 
                mapObjects.push(newGo);
                targets.push(newGo);
                corner6Wall.push(newGo);
            }
            if(map[y][x] == 32){
                let newGo = new GameObject(x * 400, y * 400, 400, 400);
                newGo.layer = 2; 
                mapObjects.push(newGo);
                targets.push(newGo);
                corner7Wall.push(newGo);
            }
            if(map[y][x] == 33){
                let newGo = new GameObject(x * 400, y * 400, 400, 400);
                newGo.layer = 2; 
                mapObjects.push(newGo);
                targets.push(newGo);
                corner8Wall.push(newGo);
            }
            if(map[y][x] == 50){
                let newGo = new GameObject(x * 400, y * 400, 400, 400);
                newGo.layer = 2; 
                mapObjects.push(newGo);
                //targets.push(newGo);
                leftDamaged.push(newGo);
            }
            if(map[y][x] == 51){
                let newGo = new GameObject(x * 400, y * 400, 400, 400);
                newGo.layer = 2; 
                mapObjects.push(newGo);
                //targets.push(newGo);
                rightDamaged.push(newGo);
            }
             if(map[y][x] == 52){
                let newGo = new GameObject(x * 400, y * 400, 400, 400);
                newGo.layer = 2; 
                mapObjects.push(newGo);
                //targets.push(newGo);
                leftPoster.push(newGo);
            }
            if(map[y][x] == 53){
                let newGo = new GameObject(x * 400, y * 400, 400, 400);
                newGo.layer = 2; 
                mapObjects.push(newGo);
                //targets.push(newGo);
                rightPoster.push(newGo);
            }
        }
    }

    //Offset everything by the players starting position 
    for(let i = 0; i < mapObjects.length; i++)
    {
       mapObjects[i].x -= 5200
        mapObjects[i].y -= 5200
    }   

    currentState = "shop";
}

states["menu"] = function () {
    win_sound.pause();
    dead_sound.pause();
    mm_song.play();

    score = 0;

    context.drawImage(main_menu, 0, 0, 1000, 750);
    var playButton = new GameObject(500,550,300,150,"blue");
    if(playButton.ContainsPoint(mouseX, mouseY)){
        context.drawImage(main_menu_gray, 0, 0, 1000, 750);
        playButton.color = "red";
        if(click == true){
            click = false;
            currentState = "setup";
        }
    }
    //playButton.drawRect();
}

states["dead"] = function () {
    paper_cuts.pause();
    dead_sound.play();
    dead_sound.loop = false;

    context.drawImage(death_screen, 0, 0, 1000, 750);
    let continueButton = new GameObject(500,550,300,100,"blue");
    if(continueButton.ContainsPoint(mouseX, mouseY)){
        context.drawImage(death_screen_continue,0,0,1000,750);
        continueButton.color = "red";
        if(click == true){
            click = false;
            currentState = "setup";
        }
    }

    let quitButton = new GameObject(500,675,300,100,"yellow");
    if(quitButton.ContainsPoint(mouseX, mouseY)){
        context.drawImage(death_screen_mm,0,0,1000,750);
        quitButton.color = "red";
        if(click == true){
            click = false;
            currentState = "menu";
        }
    }

    //continueButton.drawRect();
    //quitButton.drawRect();
}

states["win"] = function () {
    paper_cuts.pause();
    win_sound.play();

    context.drawImage(win_screen, 0, 0, 1000, 750);
    let mainMenuButton = new GameObject(500,530,330,200,"blue");
    if(mainMenuButton.ContainsPoint(mouseX, mouseY)){
        context.drawImage(win_screen_gray,0,0,1000,750)
        mainMenuButton.color = "red";
        if(click == true){
            click = false;
            currentState = "mainMenu";
        }
    }
    //mainMenuButton.drawRect();
}

states["game"] = function () {

    var vx = 6.5 * speedMult;
    var vy = 6.5 * speedMult;

    shop_song.pause();
    paper_cuts.play();
    paper_cuts.volume = 0.1;
    context.clearRect(0, 0, canvas.width, canvas.height);

    if(player.hp <= 0){
        currentState = "dead";
    }

    let winCondition = 0;
    for(let i = 0; i < enemies.length; i++){
        if(enemies[i].hp <= 0){
            winCondition++;
        }

        if (winCondition == enemies.length){
            currentState = "win";
        }
    }
    
    //keys n doors========================================
    for(let i = 0; i < keys.length; i++){
        if(keys[i].ContainsPoint(player.x,player.y)){
            keys[i].y = GRAVEYARD;
            keys[i].layer = 4;
        }
    }

    if(keys[1].layer == 4 && doorOpen1 == true){
        doors[0].y += 300; 
        doorOpen1 = false;
    }
    if(keys[0].layer == 4 && doorOpen2 == true){
        doors[2].y += 300;
        doorOpen2 = false;
    }
    if(keys[3].layer == 4 && doorOpen3 == true){
        doors[1].y += 300;
        doorOpen3 = false;
    }
    if(keys[2].layer == 4 && doorOpen4 == true){
        doors[3].y += 300;
        doorOpen4 = false;
    }
    if(keys[4].layer == 4 && doorOpen5 == true){
        doors[4].y += 300;
        doorOpen5 = false;
    }

    //guns ===============================================
    if (pistol == true) {
        damage = 25 * damageMult;
        shootDist = 200;
        shootCooldown = 1000;
        playerModel = bam_pistol;
        ammoUsage = 1;
    }

    if (shotgun == true) {
        damage = 50 * damageMult;
        shootDist = 100;
        shootCooldown = 1500;
        playerModel = bam_shotgun;
        ammoUsage = 2;
    }

    if (smg == true) {
        damage = 5 * damageMult;
        shootDist = 200;
        shootCooldown = 100;
        playerModel = bam_smg;
        ammoUsage = 0.25;
    }

    if (sniper == true) {
        damage = 99 * damageMult;
        shootDist = 500;
        shootCooldown = 2500;
        playerModel = bam_sniper;
        ammoUsage = 1;
    }
    // ====================================================

    player.prevX = player.x;
    player.prevY = player.y;


    for(let i = 0; i < mapObjects.length; i++)
        {
            mapObjects[i].prevX = mapObjects[i].x;
            mapObjects[i].prevY = mapObjects[i].y;
        }

    if (w) { 
        for(var i = 0; i < mapObjects.length; i++){
            mapObjects[i].y += vy;
        }
    }

    if (s) { 
        for(var i = 0; i < mapObjects.length; i++){
            mapObjects[i].y -= vy;
        }
    }

    if (a) { 
        for(var i = 0; i < mapObjects.length; i++){
            mapObjects[i].x += vx;
        }
    }

    if (d) { 
        for(var i = 0; i < mapObjects.length; i++){
            mapObjects[i].x -= vx;
        }
    }

//wall collision
    for(let i = 0; i < mapObjects.length; i++){
        if(mapObjects[i].layer == 2){
        if(player.collide(mapObjects[i])){
            for(let y = 0; y < mapObjects.length; y++){
                mapObjects[y].x = mapObjects[y].prevX;
                mapObjects[y].y = mapObjects[y].prevY;
                }
            }
        }
    }

    //shooting
    if (click && canShoot) {
        if (canShoot == true && ammo > 0) {
            var result = fireRaycast({ x: player.x, y: player.y }, { xMouse: mouseX, yMouse: mouseY }, shootDist, targets);
            if (result.hit) {
                if (result.enemy.layer == 1) {
                    result.enemy.hp = result.enemy.hp - damage;
                    hit_sound.currentTime = 0;
                    hit_sound.play();
                }
            }
            ammo -= ammoUsage;
            canShoot = false;

            if (pistol == true) {
                playAudio(pistolSound)
            }
            if (shotgun == true) {
                shotgun_sound.currentTime = 0;
                shotgun_sound.play();
            }
            if (sniper == true) {
                sniper_sound.currentTime = 0;
                sniper_sound.play();
            }
            if (smg == true) {
                playAudio(pistolSound)
            }
            lastKnownFireEndPoint = result.endPoint;
            lastKnownPlayerOrigin = result.origin;
            isShooting = true;
            setTimeout(function () { canShoot = true }, shootCooldown);
            setTimeout(function () { isShooting = false }, 10);
        }
    }

    //enemy collision
    for(let i = 0; i < enemies.length; i++){
        if(player.collide(allEnemyRadius[i])){
            chasePlayer(allEnemyRadius[i], enemies[i], allEnemyMoney[i])
        }
        else if(enemies[i].width == 800 && enemies[i].height == 800){
            if(enemies[i].hp < 500){
                chasePlayer(allEnemyRadius[i], enemies[i], allEnemyMoney[i])
            }
        }
        else if(enemies[i].hp < 100){
            chasePlayer(allEnemyRadius[i], enemies[i], allEnemyMoney[i])
        }
       
        if(player.collide(enemies[i])){
            player.hp -= enemyDamage;
            healthColor = "red";
            gothurt_sound.volume = 0.1;
            gothurt_sound.play();
        }else{
            healthColor = "white";
        }
    }

    //pickups collision
    for(let i = 0; i < ammoPickup.length; i++){
        if(player.collide(ammoPickup[i])){
            ammoPickup[i].y = GRAVEYARD;
            ammo += 10;
        }
    }

    for(let i = 0; i < healthPickup.length; i++){
        if(player.collide(healthPickup[i])){
            healthPickup[i].y = GRAVEYARD;
            player.hp += 50;
        }
    }

    //drawing
    for (let i = 0; i < mapObjects.length; i++) {
        if(mapObjects[i].layer == 2){
            mapObjects[i].drawRect();
        }
        else if(showHitboxes == true){
            mapObjects[i].drawRect();
        }
    }
    drawTiles(floors, white_floor);
    player.drawPlayer();

     for(let i = 0; i < ammoPickup.length; i++){
        context.drawImage(bullet, ammoPickup[i].x - 32, ammoPickup[i].y - 32, 64, 64)
    }
    for(let i = 0; i < healthPickup.length; i++){
        context.drawImage(heart, healthPickup[i].x - 32, healthPickup[i].y - 32, 64, 64)
    }

    for(let i = 0; i < enemies.length; i++){
        context.drawImage(money_image, allEnemyMoney[i].x - 15, allEnemyMoney[i].y - 15, 25, 25)
        if(enemies[i].width == 800 && enemies[i].height == 800){
            if(enemies[i].hp >= 376 && enemies[i].hp <= 500){
                context.drawImage(alien, enemies[i].x - 400, enemies[i].y - 400, 800, 800)
            }
            else if(enemies[i].hp >= 251 && enemies[i].hp <= 375){
                context.drawImage(alien, enemies[i].x - 400, enemies[i].y - 400, 800, 800)
            }
            else if(enemies[i].hp >= 126 && enemies[i].hp <= 250){
                context.drawImage(alien, enemies[i].x - 400, enemies[i].y - 400, 800, 800)
            }
            else{ 
                context.drawImage(alien, enemies[i].x - 400, enemies[i].y - 400, 800, 800)
            }
            
        } else{
            if(enemies[i].hp >= 76 && enemies[i].hp <= 100){
                context.drawImage(alien, enemies[i].x - 60, enemies[i].y - 60, 125, 125)
            }
            else if(enemies[i].hp >= 51 && enemies[i].hp <= 75){
                context.drawImage(alien_2, enemies[i].x - 60, enemies[i].y - 60, 125, 125)
            }
            else if(enemies[i].hp >= 26 && enemies[i].hp <= 50){
                context.drawImage(alien_3, enemies[i].x - 60, enemies[i].y - 60, 125, 125)
            }
            else{ 
                context.drawImage(alien_4, enemies[i].x - 60, enemies[i].y - 60, 125, 125)
            }
        }
    }

    for(let i = 0; i < doors.length; i++){
        doors[i].drawRect();
    }

    doors[0].color = "green";
    context.drawImage(key_green, (keys[1].x), (keys[1].y), 40, 40)
    doors[2].color = "blue";
    context.drawImage(key_blue, (keys[0].x), (keys[0].y), 40, 40)
    doors[1].color = "pink";
    context.drawImage(key_pink, (keys[3].x), (keys[3].y), 40, 40)
    doors[3].color = "orange";
    context.drawImage(key_orange, (keys[2].x), (keys[2].y), 40, 40)
    doors[4].color = "yellow";
    context.drawImage(key_yellow, (keys[4].x), (keys[4].y), 40, 40)

    //bullet tracer
    if (isShooting) {
        context.strokeStyle = "red";
        context.lineWidth = 2;
        context.beginPath();
        context.moveTo(lastKnownPlayerOrigin.x, lastKnownPlayerOrigin.y)
        context.lineTo(lastKnownFireEndPoint.x, lastKnownFireEndPoint.y)
        context.stroke()
    }
    //draw player a second time to overlap the bullet tracer
    player.drawPlayer();

    //walls
    drawTiles(leftWall, wall_left);
    drawTiles(rightWall, wall_right);
    drawTiles(topWall, wall_top);
    drawTiles(bottomWall, wall_bottom);
    drawTiles(corner1Wall, wall_corner1);
    drawTiles(corner2Wall, wall_corner2);
    drawTiles(corner3Wall, wall_corner3);
    drawTiles(corner4Wall, wall_corner4);
    drawTiles(corner5Wall, wall_corner5);
    drawTiles(corner6Wall, wall_corner6);
    drawTiles(corner7Wall, wall_corner7);
    drawTiles(corner8Wall, wall_corner8);
    drawTiles(leftDamaged, wall_left_damaged);
    drawTiles(rightDamaged, wall_right_damaged);
    drawTiles(leftPoster, wall_left_poster);
    drawTiles(rightPoster, wall_right_poster);

     for(let i = 0; i < enemies.length; i++){
        if(player.collide(enemies[i])){
            context.drawImage(jelly_screen, 0, 0, 1000, 750);
        }
    }

    //enemy hp
    if(showHitboxes == true){
        context.font = "20px Arial";
        for(let i = 0; i < enemies.length; i++){
            context.fillText(enemies[i].hp, enemies[i].x - 15, enemies[i].y - 50);
        }
    }
    
    //HUD
    context.font = "20px Arial";
    context.fillStyle = healthColor;
    context.drawImage(hp_image, (canvas.width / 2 - 500), canvas.height - 80, 75, 75);
    context.fillText(player.hp, (canvas.width / 2 - 480), canvas.height - 30);
    context.fillStyle = "black";
    context.drawImage(ammo_image, (canvas.width / 2 - 435), canvas.height - 90, 90, 90);
    context.fillText(ammo, (canvas.width / 2 - 405), canvas.height - 30);
    context.drawImage(money_image, (canvas.width / 2 - 350), canvas.height - 65, 60, 60);
    context.fillText(score, (canvas.width / 2 - 335), canvas.height - 30);
    context.font = "25px Arial";
    context.fillStyle = "black"
    context.fillText("Enemies Killed: " + winCondition + " / " + enemies.length, (canvas.width / 2 - 480), canvas.height - 100)
    context.fillStyle = "white"
    context.fillText("Enemies Killed: " + winCondition + " / " + enemies.length, (canvas.width / 2 - 483), canvas.height - 102)
}

states["shop"] = function () {

    mm_song.pause();
    dead_sound.pause();
    game_song.pause();
    shop_song.play();
    shop_song.volume = 0.25;
    context.clearRect(0, 0, canvas.width, canvas.height);

    context.drawImage(shop_img, (canvas.width / 2) - 500, (canvas.height / 2) - 375, 1000, 750);

     if(showHitboxes == true){
        for(var i = 0; i < 10; i++){
            icons[i].drawRect();
        }
     }

    context.drawImage(shop_pistol, (icon1.x / 2) - 35, (icon1.y / 2) - 55, 269, 223);
    context.drawImage(shop_shotgun, (icon2.x - 120), (icon2.y / 2) - 40, 269, 223);
    context.drawImage(shop_sniper, (icon3.x - 200), (icon3.y / 2) - 40, 423, 207);

    context.drawImage(shop_smg, (icon4.x - 125), (icon4.y - 50) - 40, 297, 211);
    context.drawImage(shop_max_hp, (icon5.x - 100), (icon5.y - 50) - 40, 243, 219);
    context.drawImage(shop_damage, (icon6.x - 85), (icon6.y - 50) - 40, 215, 205);

    context.drawImage(shop_hermes_boots, (icon7.x - 115), (icon7.y - 60) - 40, 265, 253);
    context.drawImage(shop_vampiric, (icon8.x - 100), (icon8.y - 50) - 40, 243, 219);
    context.drawImage(shop_vammopiric, (icon9.x - 75), (icon9.y - 50) - 40, 229, 205);

    context.drawImage(money, (exitIcon.x - 100), (exitIcon.y - 225) - 40, 205, 159);
    context.drawImage(shop_exit, (exitIcon.x - 100), (exitIcon.y - 50) - 40, 205, 159);

    //shop money orientation
    context.font = "40px Arial";
    if(score >= 0 && score <= 9){
        context.fillText(score, exitIcon.x, exitIcon.y - 175);
    }else if(score >= 10 && score <= 99){
        context.fillText(score, exitIcon.x - 15, exitIcon.y - 175);
    } else if(score >= 100 && score <= 999){
        context.fillText(score, exitIcon.x - 30, exitIcon.y - 175);
    } else{
        context.fillText(score, exitIcon.x - 45, exitIcon.y - 175);
    }

    if (exitIcon.ContainsPoint(mouseX, mouseY)) {
        context.drawImage(shop_exit_hover, (exitIcon.x - 100), (exitIcon.y - 50) - 40, 205, 159);

        if (click) {
            //prevents firing when clicking exit
            canShoot = false;
            setTimeout(function () { canShoot = true }, 500);
            currentState = "game";
        }
    }

    if (icon1.ContainsPoint(mouseX, mouseY)) {
        context.drawImage(shop_pistol_hover, (icon1.x / 2) - 35, (icon1.y / 2) - 55, 269, 223);

        context.drawImage(text_box, mouseX, mouseY, 327, 96);
        context.font = "20px Arial";
        context.fillStyle = "black";
        context.fillText("A simple pistol: moderate", mouseX + 20, mouseY + 35);
        context.fillText("damage, moderate range,", mouseX + 20, mouseY + 55);
        context.fillText("moderate fire rate", mouseX + 20, mouseY +75);

        if (click) {
            pistol = true;
            shotgun = false;
            smg = false;
            sniper = false;

            console.log("pistol");
            icon1.color = "yellow";
            click = false;

            buy_sound.currentTime = 0;
            buy_sound.play();
        }
    }

    if (icon2.ContainsPoint(mouseX, mouseY)) {
        context.drawImage(shop_shotgun_hover, (icon2.x - 120), (icon2.y / 2) - 40, 269, 223);

        context.drawImage(text_box, mouseX, mouseY, 327, 96);
        context.font = "20px Arial";
        context.fillStyle = "black";
        context.fillText("A sawn-off shotgun: high", mouseX + 20, mouseY + 35);
        context.fillText("damage, low range, slow fire", mouseX + 20, mouseY + 55);
        context.fillText("rate", mouseX + 20, mouseY + 75);

        console.log(icon2.y)

        if (click) {
            if (score >= 60) {
                pistol = false;
                shotgun = true;
                smg = false;
                sniper = false;

                console.log("shotgun");
                icon2.color = "yellow";
                score -= 60;
                click = false;
                buy_sound.currentTime = 0;
                buy_sound.play();

                console.log(icon2.y)
            }
            else {
                cant_buy_sound.currentTime = 0;
                cant_buy_sound.play();
            }
        }
    }

    if (icon3.ContainsPoint(mouseX, mouseY)) {
        context.drawImage(shop_sniper_hover, (icon3.x - 200), (icon3.y / 2) - 40, 423, 207);

        context.drawImage(text_box, mouseX, mouseY, 327, 96);
        context.font = "20px Arial";
        context.fillStyle = "black";
        context.fillText("A high-powered sniper: high", mouseX + 20, mouseY + 35);
        context.fillText("damage, long range, ", mouseX + 20, mouseY + 55);
        context.fillText("abysmal fire rate", mouseX + 20, mouseY + 75);

        if (click) {
            if (score >= 80) {
                pistol = false;
                shotgun = false;
                smg = false;
                sniper = true;

                console.log("sniper");
                icon3.color = "yellow";
                score -= 80;
                click = false;
                buy_sound.currentTime = 0;
                buy_sound.play();
            }
            else {
                cant_buy_sound.currentTime = 0;
                cant_buy_sound.play();
            }
        }
    }

    if (icon4.ContainsPoint(mouseX, mouseY)) {
        context.drawImage(shop_smg_hover, (icon4.x - 125), (icon4.y - 50) - 40, 297, 211);

        context.drawImage(text_box, mouseX, mouseY, 327, 96);
        context.font = "20px Arial";
        context.fillStyle = "black";
        context.fillText("An SMG: low damage,", mouseX + 20, mouseY + 35);
        context.fillText("moderate range, fast fire rate", mouseX + 20, mouseY + 55);
        //  context.fillText("(note: the silence is a bug)", mouseX + 20, mouseY + 75);

        if (click) {
            if (score >= 50) {
                pistol = false;
                shotgun = false;
                smg = true;
                sniper = false;

                console.log("smg");
                icon4.color = "yellow";
                score -= 50;
                click = false;
                buy_sound.currentTime = 0;
                buy_sound.play();
            }
            else {
                cant_buy_sound.currentTime = 0;
                cant_buy_sound.play();
            }
        }
    }

    if (icon5.ContainsPoint(mouseX, mouseY)) {
        context.drawImage(shop_max_hp_hover, (icon5.x - 100), (icon5.y - 50) - 40, 243, 219);

        context.drawImage(text_box, mouseX, mouseY, 327, 96);
        context.font = "20px Arial";
        context.fillStyle = "black";
        context.fillText("Increase your max HP by", mouseX + 20, mouseY + 35);
        context.fillText("100 on your next run", mouseX + 20, mouseY + 55);

        if (click) {
            if (score >= 40) {
                icon5.y = GRAVEYARD;
                
                console.log(player.hp + " + 100");
                player.hp = 200;

                console.log(player.hp + " + 100");
                icon5.color = "yellow";
                score -= 40;
                click = false;
                buy_sound.currentTime = 0;
                buy_sound.play();
            }
            else {
                cant_buy_sound.currentTime = 0;
                cant_buy_sound.play();
            }
        }
    }

    if (icon6.ContainsPoint(mouseX, mouseY)) {
        context.drawImage(shop_damage_hover, (icon6.x - 85), (icon6.y - 50) - 40, 215, 205);

        context.drawImage(text_box, mouseX, mouseY, 327, 96);
        context.font = "20px Arial";
        context.fillStyle = "black";
        context.fillText("Increases weapon damage", mouseX + 20, mouseY + 35);
        context.fillText("by 50%", mouseX + 20, mouseY + 55);

        if (click) {
            if (score >= 40) {
                icon6.y = GRAVEYARD;
                damageMult = 1.5;

                console.log("damage + 50%");
                icon6.color = "yellow";
                score -= 40;
                click = false;
                buy_sound.currentTime = 0;
                buy_sound.play();
            }
            else {
                cant_buy_sound.currentTime = 0;
                cant_buy_sound.play();
            }
        }
    }

    if (icon7.ContainsPoint(mouseX, mouseY)) {
        context.drawImage(shop_hermes_boots_hover, (icon7.x - 115), (icon7.y - 60) - 40, 265, 253);

        context.drawImage(text_box, mouseX, mouseY, 327, 96);
        context.font = "20px Arial";
        context.fillStyle = "black";
        context.fillText("Increased movement speed", mouseX + 20, mouseY + 35);

        if (click) {
            if (score >= 60) {
                icon7.y = GRAVEYARD;
                speedMult = 1.13;

                console.log("hermes boots");
                icon7.color = "yellow";
                score -= 60;
                click = false;
                buy_sound.currentTime = 0;
                buy_sound.play();
            }
            else {
                cant_buy_sound.currentTime = 0;
                cant_buy_sound.play();
            }
        }
    }

    if (icon8.ContainsPoint(mouseX, mouseY)) {
        context.drawImage(shop_vampiric_hover, (icon8.x - 100), (icon8.y - 50) - 40, 243, 219);

        context.drawImage(text_box, mouseX, mouseY, 327, 96);
        context.font = "20px Arial";
        context.fillStyle = "black";
        context.fillText("When picking up enemy drops,", mouseX + 20, mouseY + 35);
        context.fillText("you will recover some health", mouseX + 20, mouseY + 55);

        if (click) {
            if (score >= 60) {
                icon8.y = GRAVEYARD;
                vampiric = true;

                console.log("vampiric");
                icon8.color = "yellow";
                score -= 60;
                click = false;
                buy_sound.currentTime = 0;
                buy_sound.play();
            }
            else {
                cant_buy_sound.currentTime = 0;
                cant_buy_sound.play();
            }
        }
    }

    if (icon9.ContainsPoint(mouseX, mouseY)) {
        context.drawImage(shop_vammopiric_hover, (icon9.x - 75), (icon9.y - 50) - 40, 229, 205);

        context.drawImage(text_box, mouseX, mouseY, 327, 96);
        context.font = "20px Arial";
        context.fillStyle = "black";
        context.fillText("When picking up enemy drops,", mouseX + 20, mouseY + 35);
        context.fillText("you will recieve some ammo", mouseX + 20, mouseY + 55);

        if (click) {
            if (score >= 20) {
                icon9.y = GRAVEYARD;
                vammopiric = true;

                console.log("vammopiric");
                icon9.color = "yellow";
                score -= 20;
                click = false;
                buy_sound.currentTime = 0;
                buy_sound.play();
            }
            else {
                cant_buy_sound.currentTime = 0;
                cant_buy_sound.play();
            }
        }
    }
}

function playAudio(audioToPlay)
{
    var cloned =  audioToPlay.cloneNode();
    cloned.play()
}


function animate() {
    states[currentState]();
}

function changeStates(stateName) {
    currentState = stateName;
}

function drawTiles(obj, img){
    for(let i = 0; i < obj.length; i++){
        context.drawImage(img, obj[i].x - 200, obj[i].y - 200, 400, 400)
    }
}
