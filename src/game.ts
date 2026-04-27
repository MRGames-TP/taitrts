type Matrix = number[][];

const canvas = document.getElementById('game') as HTMLCanvasElement;
const ctx = canvas.getContext('2d') as CanvasRenderingContext2D;
const COLS = 10, ROWS = 20, BLOCK = 30;

canvas.width = COLS * BLOCK;
canvas.height = ROWS * BLOCK;

const COLORS = ['#000000','#00f0f0','#0000f0','#f0a000','#f0f000','#00f000','#f000f0','#f05050'];

const SHAPES: Matrix[] = [
  [],
  [[1,1,1,1]],
  [[2,2,2],[0,2,0]],
  [[3,3,0],[0,3,3]],
  [[0,4,4],[4,4,0]],
  [[5,5],[5,5]],
  [[6,0,0],[6,6,6]],
  [[0,0,7],[7,7,7]]
];

function createMatrix(w:number,h:number):Matrix{ const m:Matrix=[]; while(h--) m.push(new Array(w).fill(0)); return m; }

let arena = createMatrix(COLS, ROWS);

function drawMatrix(matrix:Matrix, offset:{x:number,y:number}){
  matrix.forEach((row,y)=>row.forEach((val,x)=>{
    if(val){ ctx.fillStyle = COLORS[val]; ctx.fillRect((x+offset.x)*BLOCK, (y+offset.y)*BLOCK, BLOCK-1, BLOCK-1); }
  }));
}

function draw(){ ctx.fillStyle='#06121a'; ctx.fillRect(0,0,canvas.width,canvas.height); drawMatrix(arena,{x:0,y:0}); drawMatrix(player.matrix, player.pos); }

const player = { pos: {x:0,y:0}, matrix: SHAPES[1], score:0 };

function collide(arena:Matrix, player:any){ const [m,o]=[player.matrix, player.pos]; for(let y=0;y<m.length;y++) for(let x=0;x<m[y].length;x++) if(m[y][x] && (arena[y+o.y] && arena[y+o.y][x+o.x]) !== 0) return true; return false; }

function merge(arena:Matrix, player:any){ player.matrix.forEach((row,y)=>row.forEach((val,x)=>{ if(val) arena[y+player.pos.y][x+player.pos.x]=val })); }

function playerReset(){ player.matrix = SHAPES[(Math.random()*7|0)+1]; player.pos.y = 0; player.pos.x = (COLS/2|0) - (player.matrix[0].length/2|0); if(collide(arena,player)){ arena = createMatrix(COLS,ROWS); player.score=0; } }

function playerDrop(){ player.pos.y++; if(collide(arena,player)){ player.pos.y--; merge(arena,player); playerReset(); } dropCounter = 0; }
function playerMove(dir:number){ player.pos.x += dir; if(collide(arena,player)) player.pos.x -= dir; }

let dropCounter=0, dropInterval=1000, lastTime=0;
function update(time=0){ const delta=time-lastTime; lastTime=time; dropCounter += delta; if(dropCounter > dropInterval) playerDrop(); draw(); requestAnimationFrame(update); }

document.addEventListener('keydown', e=>{ if(e.key==='ArrowLeft') playerMove(-1); else if(e.key==='ArrowRight') playerMove(1); else if(e.key==='ArrowDown') playerDrop(); else if(e.key==='ArrowUp'){ /* rotate - omitted */ } });

document.getElementById('start')?.addEventListener('click', ()=>{ arena = createMatrix(COLS,ROWS); player.score=0; playerReset(); lastTime=0; requestAnimationFrame(update); });

playerReset(); update();
