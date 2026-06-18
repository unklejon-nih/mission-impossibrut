const panel = document.getElementById("panel");
const terminalOutput = document.getElementById("terminal-output");
const terminalInput = document.getElementById("terminal-input");

/* ======================
MATRIX BOOT
====================== */

const canvas = document.getElementById("matrix");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const chars = "01MISSIONIMPOSSIBRUT";
const fontSize = 16;
const columns = canvas.width / fontSize;
const drops = [];

for(let x=0;x<columns;x++){
  drops[x]=1;
}

function drawMatrix(){
  ctx.fillStyle="rgba(0,0,0,0.08)";
  ctx.fillRect(0,0,canvas.width,canvas.height);

  ctx.fillStyle="#00ff99";
  ctx.font=fontSize+"px monospace";

  for(let i=0;i<drops.length;i++){
    const text=chars[Math.floor(Math.random()*chars.length)];
    ctx.fillText(text,i*fontSize,drops[i]*fontSize);

    if(drops[i]*fontSize>canvas.height && Math.random()>0.975){
      drops[i]=0;
    }

    drops[i]++;
  }
}

const matrixInterval = setInterval(drawMatrix,35);

/* ======================
BOOT SCREEN
====================== */

const bootLines = [
  "[BOOT] MISSION IMPOSSIBRUT INITIALIZING...",
  "[OK] Loading Core System...",
  "[OK] Checking VPS...",
  "[OK] Connecting Tunnel...",
  "[OK] Loading Interface...",
  "[SYSTEM READY]"
];

const bootOutput = document.getElementById("boot-output");
const bootScreen = document.getElementById("boot-screen");
const mainApp = document.getElementById("main-app");
const footer = document.getElementById("footer");

let bootIndex=0;

function runBoot(){
  if(bootIndex < bootLines.length){
    const line=document.createElement("div");
    line.textContent=bootLines[bootIndex];
    bootOutput.appendChild(line);
    bootIndex++;
    setTimeout(runBoot,550);
  } else {
    setTimeout(()=>{
      clearInterval(matrixInterval);
      bootScreen.style.display="none";
      mainApp.classList.remove("hidden");
      footer.classList.remove("hidden");
      animateCounters();
    },1000);
  }
}

runBoot();

/* ======================
COUNTERS
====================== */

function animateValue(id,start,end,duration,suffix=""){
  let range=end-start;
  let current=start;
  let increment=1;
  let stepTime=Math.abs(Math.floor(duration/range));
  const obj=document.getElementById(id);

  const timer=setInterval(function(){
    current += increment;
    obj.textContent=current+suffix;

    if(current==end){
      clearInterval(timer);
    }
  },stepTime);
}

function animateCounters(){
  animateValue("count1",0,8,1200,"+");
  animateValue("count2",0,100,1500,"%");
  document.getElementById("count3").textContent="24/7";
}

/* ======================
ROTATING ROLE
====================== */

const roles = [
  "Technical Problem Solver",
  "Portfolio Deployment",
  "Linux Server",
  "Cloudflare Tunnel",
  "Website Tugas"
];

let roleIndex=0;
const typingRole=document.getElementById("typing-role");

setInterval(()=>{
  roleIndex++;
  if(roleIndex>=roles.length) roleIndex=0;
  typingRole.textContent=roles[roleIndex];
},2500);

/* ======================
PANEL
====================== */

function showContent(type){
  resetIdleTimer();

  if(type==="services"){
    panel.innerHTML=`
      <h2>SERVICES</h2>
      <p><span class="highlight">Academic Support</span></p>
      <ul>
        <li>Coding & Programming</li>
        <li>Database</li>
        <li>Web Programming</li>
        <li>Jaringan Komputer</li>
      </ul>
      <br>
      <p><span class="highlight">Deployment Support</span></p>
      <ul>
        <li>VPS Deployment</li>
        <li>Linux Server</li>
        <li>Cloudflare Tunnel</li>
      </ul>
    `;
  }

  if(type==="logs"){
    panel.innerHTML=`
      <h2>MISSION LOG</h2>
      <p class="online">001 CLIENT ONLINE</p>
      <p class="online">002 CLIENT ONLINE</p>
      <p class="online">003 CLIENT ONLINE</p>
      <p class="online">004 CLIENT ONLINE</p>
      <p class="online">005 CLIENT ONLINE</p>
      <p class="online">006 CLIENT ONLINE</p>
      <p class="online">007 CLIENT ONLINE</p>
      <p class="online">008 CLIENT ONLINE</p>
      <br>
      <p>Batch 1 Complete</p>
    `;
  }

  if(type==="contact"){
    panel.innerHTML=`
      <h2>CONTACT</h2>

      <p class="highlight">PRIVATE CONSULTATION CHANNEL</p>
      <br>

      <p>✔ Fast Response</p>
      <p>✔ Safe & Trusted</p>
      <p>✔ Confidential</p>
      <p>✔ Available for Urgent Tasks</p>

      <br>

      <p>
      Deadline mepet?<br>
      Error belum kelar?<br>
      Website belum online?<br>
      Tunnel masih problem?
      </p>

      <br>

      <p style="color:#ff8080;font-weight:bold;">
      Slot terbatas tiap batch.
      Prioritas fast response.
      </p>

      <br>

      <div style="display:flex;gap:15px;flex-wrap:wrap;">
        <a href="https://wa.me/6285778048640"
        target="_blank"
        style="flex:1;min-width:220px;text-align:center;background:#00d4ff;color:#000;padding:16px 24px;border-radius:12px;text-decoration:none;font-weight:bold;">
        WA ADMIN 1
        </a>

        <a href="https://wa.me/6285853505849"
        target="_blank"
        style="flex:1;min-width:220px;text-align:center;background:#00ff99;color:#000;padding:16px 24px;border-radius:12px;text-decoration:none;font-weight:bold;">
        WA ADMIN 2
        </a>
      </div>
    `;
  }

}

/* ======================
TERMINAL
====================== */

const logs = [
  "[OK] Academic Support Ready",
  "[OK] Deployment Support Ready",
  "[OK] VPS Tunnel Active",
  "[OK] Batch 1 Completed",
  "[ONLINE] System Ready"
];

let logIndex=0;

function updateTerminal(){
  if(terminalOutput.children.length>7){
    terminalOutput.innerHTML="";
  }

  const line=document.createElement("div");
  line.textContent=logs[logIndex];
  terminalOutput.appendChild(line);

  logIndex++;
  if(logIndex>=logs.length) logIndex=0;
}

setInterval(updateTerminal,1500);

/* ======================
COMMANDS
====================== */

terminalInput.addEventListener("keypress", function(e){
  if(e.key==="Enter"){
    const cmd=terminalInput.value.toLowerCase().trim();

    if(cmd==="services") showContent("services");
    else if(cmd==="logs") showContent("logs");
    else if(cmd==="contact") showContent("contact");
    else if(cmd==="clear") terminalOutput.innerHTML="";
    else if(cmd==="help"){
      const line=document.createElement("div");
      line.textContent="[CMD] services logs contact clear whoami";
      terminalOutput.appendChild(line);
    }
    else if(cmd==="whoami"){
      const line=document.createElement("div");
      line.textContent="MISSION IMPOSSIBRUT | FDL";
      terminalOutput.appendChild(line);
    }

    terminalInput.value="";
  }
});

/* ======================
GLITCH
====================== */

setInterval(()=>{
  const title=document.getElementById("title");
  title.style.opacity="0.7";
  setTimeout(()=>{title.style.opacity="1";},150);
},7000);


/* ======================
PANEL RESET SYSTEM
====================== */

function resetPanel(){
  panel.innerHTML = `
    <h2>WELCOME</h2>
    <p>
    Technical problem solver untuk mahasiswa IT.<br><br>
    Jasa bantuan tugas, deployment, troubleshooting,
    hingga portfolio website dari semester 1 sampai semester akhir.
    <br><br>
    Fast. Safe. Reliable.
    </p>
  `;
}

/* ======================
CLICK OUTSIDE CLOSE
====================== */

document.addEventListener("click", function(e){
  const actions = document.querySelector(".actions");
  const terminal = document.querySelector(".terminal");

  if(
    !panel.contains(e.target) &&
    !actions.contains(e.target) &&
    !terminal.contains(e.target)
  ){
    resetPanel();
  }
});

/* ======================
IDLE AUTO CLOSE (5 MIN)
====================== */

let idleTimer;

function resetIdleTimer(){
  clearTimeout(idleTimer);

  idleTimer = setTimeout(() => {
    resetPanel();
  }, 300000);
}

["mousemove","keypress","click","scroll","touchstart"].forEach(event => {
  document.addEventListener(event, resetIdleTimer);
});

resetIdleTimer();
