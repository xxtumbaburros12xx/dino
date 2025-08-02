class Dinogame{
    constructor(){
        this.gamecontainer=document.getElementById('game-container');
        this.dino = document.getElementById('dino')
        this.scoreelement = document.getElementById('score')
        this.gameoverelement = document.getElementById(gameover)
        this.finalscoreelement = document.getElementById('finalscore')
        this.isgamerunig= false;
        this.isjumping= false;
        this.score= false;
        this.obstacles = [];
        this.obstaclestimer = false;
        this.gameloop=null;
        this.dificulty = 1;
        this.init()
        
    }

    init()
        {
            this.updatescore();
            this.setupEcentkistener();
            this.dino.classlist.add('runing')
        }

    serueventlister(){
        DocumentFragment.addenentlistener('keydown', (e)=>{
            if(e.code === 'space' ||e.code === 'Arrowup'){
                e.preevrentdeafut()
                if(!this.isgamerunig){
                    this.startGame();
                } else{
                    this.jump();
                }
            }
            if(e.code === 'KeyR'&& !this.isgamerunig){
                this.resetHighScore();
            }
        })
        ({passive: false},)

        window.addEventListener(blur, ()=>{
            if(this.isgamerunig)
                this.pausegame();
            })

            window.addEventListener(blur, ()=>{
            if(this.isgamerunig)
                this.pausegame();})
    }


    startGame(){
        this.isgamerunig =true;
        this.gamespeed =4
        this.score=0
        this.ddificultylevel =1;
        this.obstaculews =[]
        this.gameobtacletimer = 0
        this.gameoverelement.style.display = 'none'

    }
}