/* Ziad Alsahat portfolio: shared script (all pages) */
(function(){
"use strict";
var $=function(s){return document.querySelector(s)};

/* Boot overlay: home page only, once per browser session */
var boot=$("#boot");
if(boot){var seen=false;try{seen=sessionStorage.getItem("booted")==="1";sessionStorage.setItem("booted","1")}catch(e){}
 if(seen){boot.classList.add("off")}else{
  var t="INITIALIZING SECURE SESSION...",i=0,el=$("#bt");
  var iv=setInterval(function(){el.textContent=t.slice(0,++i);if(i>=t.length){clearInterval(iv);setTimeout(function(){boot.classList.add("off")},400)}},40);
  setTimeout(function(){boot.classList.add("off")},2300)}}

/* Binary rain in the header */
var c=$("#mx");
if(c){var x=c.getContext("2d"),fs=16,cols,drops;
 var size=function(){c.width=c.offsetWidth;c.height=c.offsetHeight;cols=Math.floor(c.width/fs);drops=[];for(var i=0;i<cols;i++)drops[i]=Math.random()*c.height/fs};
 size();window.addEventListener("resize",size);
 var draw=function(){x.fillStyle="rgba(2,6,10,.08)";x.fillRect(0,0,c.width,c.height);x.fillStyle="#39ff88";x.font=fs+"px 'Share Tech Mono',monospace";
  for(var i=0;i<cols;i++){x.fillText(Math.random()>.5?"1":"0",i*fs,drops[i]*fs);if(drops[i]*fs>c.height&&Math.random()>.975)drops[i]=0;drops[i]++}};
 if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){for(var k=0;k<60;k++)draw()}else setInterval(draw,50)}

/* Lightbox for any image with data-cap */
var lb=document.createElement("div");lb.id="lb";lb.hidden=true;
lb.innerHTML='<button id="lbx" type="button" aria-label="Close">&times;</button><img id="lbi" alt=""><p id="lbc"></p>';
document.body.appendChild(lb);
var open=function(src,cap){$("#lbi").src=src;$("#lbi").alt=cap;$("#lbc").textContent=cap;lb.hidden=false};
lb.addEventListener("click",function(){lb.hidden=true});
document.addEventListener("keydown",function(e){if(e.key==="Escape")lb.hidden=true});
document.querySelectorAll("img[data-cap]").forEach(function(im){
 var tgt=im.closest("figure")||im;tgt.style.cursor="zoom-in";
 tgt.addEventListener("click",function(){open(im.src,im.getAttribute("data-cap"))})});

/* Network lab (lab.html) */
var info=$("#info");
if(info){
 var D={atk:["Attacker (simulated)","Sends traffic from an untrusted address toward the LAN."],asa:["ASA firewall","Inspects traffic at the network edge."],r1:["Router","Applies an ACL that denies the malicious source IP and permits the rest."],sw:["Switch","Connects LAN devices and carries VLANs."],pc:["LAN PCs","Receive addresses by DHCP and reach the internet."],net:["Internet","Upstream connection (simulated)."]};
 var st={atk:"idle",r1:"up"},nodes=document.querySelectorAll(".node");
 var show=function(id){nodes.forEach(function(n){n.classList.toggle("sel",n.dataset.id===id)});
  var s=id==="r1"&&st.r1==="down"?"DOWN":id==="atk"&&st.atk==="blocked"?"BLOCKED by ACL":"OK";
  info.innerHTML="<b>"+D[id][0]+"</b><p>"+D[id][1]+"</p><p>Status: <b style='color:var(--"+(s==="OK"?"accent":"warn")+")'>"+s+"</b></p>"};
 nodes.forEach(function(n){n.addEventListener("click",function(){show(n.dataset.id)})});
 var bars=$("#bars"),log=$("#log"),k=[0,0,0];
 var addLog=function(msg,hi){var li=document.createElement("li");if(hi)li.className="hi";li.textContent=new Date().toTimeString().slice(0,8)+"  "+msg;log.insertBefore(li,log.firstChild);k[0]++;if(hi)k[1]++;$("#k1").textContent=k[0];$("#k2").textContent=k[1]};
 $("#simAtk").onclick=function(){st.atk="blocked";$("#l1").classList.add("bad");addLog("Attack from 203.0.113.50 blocked by ACL",1);show("atk")};
 $("#simFail").onclick=function(){st.r1=st.r1==="down"?"up":"down";$('[data-id="r1"]').classList.toggle("down",st.r1==="down");this.textContent=st.r1==="down"?"Restore router":"Simulate router failure";addLog(st.r1==="down"?"Router unreachable, LAN offline":"Router restored",st.r1==="down");show("r1")};
 for(var j=0;j<24;j++)bars.appendChild(document.createElement("i"));
 var msgs=["DHCP lease granted to LAN PC","Port scan detected from 198.51.100.7","ACL deny hit: 203.0.113.50","VLAN 10 link up","Normal traffic baseline"];
 setInterval(function(){var r=Math.floor(Math.random()*msgs.length);addLog(msgs[r],r===1||r===2)},3500);
 setInterval(function(){var v=600+Math.floor(Math.random()*900);$("#k3").textContent=v;bars.removeChild(bars.children[0]);var b=document.createElement("i");b.style.height=Math.round(v/15)+"%";bars.appendChild(b)},1200);
 addLog("Monitoring started",0)}

/* Contact form: opens the visitor's email app (no backend) */
var f=$("#f");
if(f)f.addEventListener("submit",function(ev){ev.preventDefault();
 var s=encodeURIComponent("Message from "+$("#n").value),b=encodeURIComponent($("#m").value+"\n\nFrom: "+$("#e").value);
 location.href="mailto:ziadalsahat82@gmail.com?subject="+s+"&body="+b});
})();
