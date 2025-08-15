const grid = document.getElementById('grid');
const scoreEl = document.getElementById('score');
const highscoreEl = document.getElementById('highscore');
const width = 25, height = 20;
let cells = [];
let score = 0;
let highscore = localStorage.getItem('highscore11') || 0;
highscoreEl.textContent = highscore;

function createGrid() {
  grid.innerHTML = '';
  cells = [];
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const cell = document.createElement('div');
      cell.classList.add('cell');
      cell.dataset.x = x;
      cell.dataset.y = y;
      grid.appendChild(cell);
      cells.push(cell);
    }
  }
}

function spawnBlock() {
  const value = 1;
  const block = document.createElement('div');
  block.className = 'cell';
  block.textContent = value;
  block.dataset.value = value;
  block.draggable = true;
  block.style.position = 'absolute';
  block.style.zIndex = 1000;
  document.body.appendChild(block);

  const moveAt = (pageX, pageY) => {
    block.style.left = pageX - 12 + 'px';
    block.style.top = pageY - 12 + 'px';
  };

  const onMove = e => {
    const x = e.touches ? e.touches[0].clientX : e.clientX;
    const y = e.touches ? e.touches[0].clientY : e.clientY;
    moveAt(x, y);
  };

  const onDrop = e => {
    block.removeEventListener('mousemove', onMove);
    block.removeEventListener('touchmove', onMove);
    document.removeEventListener('mouseup', onDrop);
    document.removeEventListener('touchend', onDrop);

    const dropX = e.changedTouches ? e.changedTouches[0].clientX : e.clientX;
    const dropY = e.changedTouches ? e.changedTouches[0].clientY : e.clientY;
    const target = document.elementFromPoint(dropX, dropY);
    if (target && target.classList.contains('cell')) {
      const val = parseInt(target.dataset.value || '0');
      if (!val) {
        target.textContent = block.textContent;
        target.dataset.value = block.dataset.value;
        score += parseInt(block.dataset.value);
      } else if (val < 11 && val === parseInt(block.dataset.value)) {
        const newVal = val + 1;
        target.textContent = newVal;
        target.dataset.value = newVal;
        score += newVal;
      }
      scoreEl.textContent = score;
      if (score > highscore) {
        highscore = score;
        localStorage.setItem('highscore11', highscore);
        highscoreEl.textContent = highscore;
      }
    }
    block.remove();
    spawnBlock();
  };

  moveAt(window.innerWidth / 2, 100);
  block.addEventListener('mousedown', () => {
    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseup', onDrop);
  });
  block.addEventListener('touchstart', () => {
    document.addEventListener('touchmove', onMove, { passive: false });
    document.addEventListener('touchend', onDrop);
  });
}

function restart() {
  score = 0;
  scoreEl.textContent = score;
  createGrid();
  spawnBlock();
}

createGrid();
spawnBlock();

