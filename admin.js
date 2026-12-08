const views = document.querySelectorAll(".view");
const sideLinks = document.querySelectorAll(".side-link[data-view]");
const titles = {overview:"Admin Dashboard",complaints:"Manage Reports",emergencies:"Emergency Requests",areas:"Area Monitoring",schedule:"Supply Schedule",users:"Citizens",settings:"Admin Settings"};
function openView(id){
  views.forEach(v=>v.classList.toggle("hidden",v.id!==id));
  sideLinks.forEach(b=>b.classList.toggle("active",b.dataset.view===id));
  document.getElementById("viewTitle").textContent=titles[id]||"Admin Dashboard";
  document.getElementById("crumb").textContent=titles[id]||"Overview";
  document.getElementById("adminSidebar").classList.remove("open");
  window.scrollTo({top:0,behavior:"smooth"});
}
sideLinks.forEach(b=>b.addEventListener("click",()=>openView(b.dataset.view)));
document.querySelectorAll("[data-open]").forEach(b=>b.addEventListener("click",()=>openView(b.dataset.open)));
document.getElementById("menuBtn").addEventListener("click",()=>document.getElementById("adminSidebar").classList.toggle("open"));

let reports=[
 {id:"JS-1024",issue:"Pipeline Leakage",area:"Belagavi North",time:"20 min ago",priority:"High",status:"In Progress"},
 {id:"JS-1023",issue:"Low Water Supply",area:"Tilakwadi",time:"1 hour ago",priority:"Medium",status:"Pending"},
 {id:"JS-1022",issue:"No Water Supply",area:"Udyambag",time:"3 hours ago",priority:"High",status:"Resolved"},
 {id:"JS-1021",issue:"Water Pressure",area:"Rajarampuri",time:"Yesterday",priority:"Low",status:"Pending"}
];
let emergencies=[
 {id:"ER-201",area:"Belagavi North",people:5,quantity:"500 L",address:"Main Road, North",status:"Pending"},
 {id:"ER-202",area:"Udyambag",people:12,quantity:"1,000 L",address:"Near community hall",status:"In Progress"}
];
let schedules=[
 {area:"Belagavi North",day:"Tomorrow",time:"06:00 AM",status:"On Time"},
 {area:"Belagavi South",day:"Tomorrow",time:"07:00 AM",status:"On Time"},
 {area:"Tilakwadi",day:"Tomorrow",time:"07:30 AM",status:"On Time"},
 {area:"Udyambag",day:"Thursday",time:"08:00 AM",status:"Delayed"}
];
const statusClass=s=>s==="Resolved"?"resolved":s==="In Progress"?"progress":"pending";
function reportRow(r){
 return `<tr><td>${r.id}</td><td>${r.issue}</td><td>${r.area}</td><td>${r.time}</td><td><span class="priority ${r.priority.toLowerCase()}">${r.priority}</span></td><td><span class="status ${statusClass(r.status)}">${r.status}</span></td><td><button class="table-action" data-report="${r.id}">Update status</button></td></tr>`;
}
function renderReports(){
 document.getElementById("allReportRows").innerHTML=reports.map(reportRow).join("");
 document.getElementById("overviewReportRows").innerHTML=reports.slice(0,3).map(r=>`<tr><td>${r.id}</td><td>${r.issue}</td><td>${r.area}</td><td><span class="priority ${r.priority.toLowerCase()}">${r.priority}</span></td><td><span class="status ${statusClass(r.status)}">${r.status}</span></td></tr>`).join("");
 document.getElementById("totalReports").textContent=86+Math.max(0,reports.length-4);
 document.getElementById("openReports").textContent=reports.filter(r=>r.status!=="Resolved").length+20;
 document.getElementById("pendingBadge").textContent=reports.filter(r=>r.status==="Pending").length;
 document.querySelectorAll("[data-report]").forEach(btn=>btn.addEventListener("click",()=>{
   const r=reports.find(x=>x.id===btn.dataset.report);
   const next=r.status==="Pending"?"In Progress":r.status==="In Progress"?"Resolved":"Pending";
   r.status=next;renderReports();
 }));
}
document.getElementById("reportFilter").addEventListener("change",e=>{
 const val=e.target.value;const filtered=val==="All"?reports:reports.filter(r=>r.status===val);
 document.getElementById("allReportRows").innerHTML=filtered.map(reportRow).join("");
 document.querySelectorAll("[data-report]").forEach(btn=>btn.addEventListener("click",()=>{
   const r=reports.find(x=>x.id===btn.dataset.report);r.status=r.status==="Pending"?"In Progress":r.status==="In Progress"?"Resolved":"Pending";renderReports();
 }));
});
function renderEmergencies(){
 document.getElementById("emergencyRows").innerHTML=emergencies.map(e=>`<tr><td>${e.id}</td><td>${e.area}</td><td>${e.people}</td><td>${e.quantity}</td><td>${e.address}</td><td><span class="status ${statusClass(e.status)}">${e.status}</span></td><td><button class="table-action" data-emergency="${e.id}">Update</button></td></tr>`).join("");
 document.querySelectorAll("[data-emergency]").forEach(btn=>btn.addEventListener("click",()=>{const e=emergencies.find(x=>x.id===btn.dataset.emergency);e.status=e.status==="Pending"?"In Progress":e.status==="In Progress"?"Resolved":"Pending";renderEmergencies();}));
}
const areas=[
 {name:"Belagavi North",risk:82,level:"High",reservoir:"42%",reason:"Low reservoir level and multiple reports"},
 {name:"Rajarampuri",risk:54,level:"Moderate",reservoir:"58%",reason:"Supply delay reported"},
 {name:"Tilakwadi",risk:18,level:"Low",reservoir:"76%",reason:"Supply operating normally"},
 {name:"Belagavi South",risk:12,level:"Low",reservoir:"81%",reason:"No major alerts"},
 {name:"Udyambag",risk:67,level:"High",reservoir:"49%",reason:"Several low-supply reports"}
];
function renderAreas(){document.getElementById("areaCards").innerHTML=areas.map(a=>`<article class="card area-card"><h3>${a.name}</h3><p>${a.reason}</p><div class="risk-meter"><span style="width:${a.risk}%;background:${a.level==="High"?"#e84950":a.level==="Moderate"?"#efb536":"#21a36a"}"></span></div><strong>${a.risk}% · ${a.level} Risk</strong><p>Reservoir level: <b>${a.reservoir}</b></p></article>`).join("");}
function renderSchedules(){document.getElementById("scheduleRows").innerHTML=schedules.map(s=>`<tr><td>${s.area}</td><td>${s.day}</td><td>${s.time}</td><td><span class="status ${s.status==="On Time"?"resolved":"pending"}">${s.status}</span></td></tr>`).join("");}
document.getElementById("scheduleForm").addEventListener("submit",e=>{
 e.preventDefault();const area=document.getElementById("scheduleArea").value;
 const day=document.getElementById("supplyDay").value.trim();const raw=document.getElementById("supplyTime").value;
 const [h,m]=raw.split(":").map(Number);const time=`${(h%12||12).toString().padStart(2,"0")}:${m.toString().padStart(2,"0")} ${h>=12?"PM":"AM"}`;
 const status=document.getElementById("supplyStatus").value;
 const existing=schedules.find(s=>s.area===area);if(existing)Object.assign(existing,{day,time,status});else schedules.push({area,day,time,status});
 renderSchedules();alert("Schedule updated in this browser demo.");
});
renderReports();renderEmergencies();renderAreas();renderSchedules();
