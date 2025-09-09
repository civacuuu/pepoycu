let spawnInterval;

document.getElementById('playBtn').addEventListener('click', () => {
  const audio = document.getElementById('audio');
  audio.play();

  document.getElementById('playBtn').style.display = 'none';

  // hujan teks lebih santai
  spawnInterval = setInterval(spawnText, 1200);
});

function spawnText(){
  const text = document.createElement('div');
  text.className = 'falling';
  text.textContent = 'I love you gantengkuuu❤️';

  // variasi ukuran random
  const randomSize = Math.floor(Math.random() * 16) + 28; 
  text.style.fontSize = randomSize + "px";

  document.body.appendChild(text);

  const textWidth = text.offsetWidth;
  const screenWidth = window.innerWidth;
  const maxLeft = screenWidth - textWidth;
  const leftPos = Math.random() * maxLeft;

  text.style.left = leftPos + 'px';
  text.style.animationDuration = (6 + Math.random()*5) + 's';

  setTimeout(() => text.remove(), 12000);
}