const fs = require('fs');
const path = require('path');

const LOCAL_DIR = path.join(__dirname, 'csv_output_20260511');
if (!fs.existsSync(LOCAL_DIR)) fs.mkdirSync(LOCAL_DIR, { recursive: true });
const TARGET_DIR = 'D:\\Youibot\\项目\\数据大屏\\csv_data_20260511';

const ROBOT_CONFIGS = [
  { id:'AGV-001', type:'LURKER-1000', map:'MAP-FLOOR1', cells:4, initBat:92, hp:85, cyc:120, mil:12540 },
  { id:'AGV-002', type:'LURKER-1000', map:'MAP-FLOOR1', cells:4, initBat:78, hp:72, cyc:280, mil:28900 },
  { id:'AGV-003', type:'LURKER-1000', map:'MAP-FLOOR1', cells:4, initBat:65, hp:68, cyc:350, mil:35200 },
  { id:'AGV-004', type:'LURKER-1000', map:'MAP-FLOOR2', cells:4, initBat:88, hp:90, cyc:80,  mil:8900  },
  { id:'AGV-005', type:'FORK-500',    map:'MAP-FLOOR1', cells:2, initBat:55, hp:60, cyc:420, mil:42100 },
  { id:'AGV-006', type:'FORK-500',    map:'MAP-FLOOR2', cells:2, initBat:71, hp:75, cyc:200, mil:19800 },
  { id:'AGV-007', type:'FORK-500',    map:'MAP-FLOOR2', cells:2, initBat:15, hp:55, cyc:500, mil:51300 },
  { id:'AGV-008', type:'LURKER-1000', map:'MAP-FLOOR1', cells:4, initBat:95, hp:92, cyc:50,  mil:5200  },
  { id:'AGV-009', type:'LURKER-1000', map:'MAP-FLOOR2', cells:4, initBat:83, hp:80, cyc:160, mil:16700 },
  { id:'AGV-010', type:'FORK-500',    map:'MAP-FLOOR1', cells:2, initBat:42, hp:65, cyc:380, mil:38500 },
  { id:'AGV-011', type:'LURKER-1000', map:'MAP-FLOOR1', cells:4, initBat:70, hp:78, cyc:220, mil:22100 },
  { id:'AGV-012', type:'FORK-500',    map:'MAP-FLOOR2', cells:2, initBat:60, hp:70, cyc:260, mil:25800 }
];

const AREAS = ['Z-A','Z-B','Z-C','Z-D'];
const LOCS = {'Z-A':['A-01-01','A-01-02','A-02-01','A-02-02'],'Z-B':['B-01-01','B-01-02','B-02-01','B-02-02','B-03-01'],'Z-C':['C-01-01','C-02-01','C-03-01'],'Z-D':['D-01-01','D-01-02']};
const ORDER_SOURCES = ['WMS','MES','ERP','API调用','手动创建'];
const TASK_NAMES = ['标准搬运','入库搬运','出库搬运','回充任务','换电站搬运','空车调度','料架搬运'];
const ABN_SOURCES = ['Traffic','Task','Charge','Battery','Sensor','Motor','Others'];
const ABN_CODES = {Traffic:'5001',Task:'5002',Charge:'3001',Battery:'3002',Sensor:'4001',Motor:'6001',Others:'9001'};
const ABN_DESCS = {Traffic:['导航路径阻塞','交通管制区域冲突','路口死锁检测'],Task:['任务节点执行超时','任务分配失败','任务执行异常'],Charge:['充电桩通信异常','充电超时','充电桩占用冲突'],Battery:['电量低于阈值','电池温度过高','电池电压异常'],Sensor:['激光雷达数据异常','防撞传感器触发','定位精度下降'],Motor:['驱动电机过热','转向电机异常','电机编码器故障'],Others:['系统通信超时','地图数据版本不一致','未知异常']};
const ABN_SOLNS = {Traffic:['重新规划导航路径','等待交通管制解除','手动干预解锁'],Task:['检查网络与节点配置','重新分配任务','重启任务执行'],Charge:['检查充电桩网络连接','重启充电流程','释放占用充电桩'],Battery:['自动触发充电任务','降低运行功率降温','更换电池包'],Sensor:['重启传感器设备','清洁传感器表面','校准传感器参数'],Motor:['停机降温后重启','检查电机线路','更换电机组件'],Others:['检查网络连接','同步地图数据','联系技术支持']};

const SERVER = {id:'SRV-DEV-01',os:'Windows 11',osVer:'10.0.26200',cpu:'Intel Core i7-12700',cores:8,threads:16,mem:32768,disk:512,java:'17.0.9'};

const R = (a,b) => Math.random()*(b-a)+a;
const RI = (a,b) => Math.floor(R(a,b+1));
const PK = a => a[RI(0,a.length-1)];
const CL = (v,lo,hi) => Math.max(lo,Math.min(hi,v));
const TS = d => d.getTime();
const P2 = n => String(n).padStart(2,'0');
const FDT = d => `${d.getFullYear()}/${P2(d.getMonth()+1)}/${P2(d.getDate())} ${P2(d.getHours())}:${P2(d.getMinutes())}:${P2(d.getSeconds())}`;
const FDTm = d => `${d.getFullYear()}/${P2(d.getMonth()+1)}/${P2(d.getDate())} ${P2(d.getHours())}:${P2(d.getMinutes())}`;

const START = new Date(2026,4,11,9,0,0);
const DURATION_SECS = 14400;
const MIN_RUN_SECS = 180;

class Bot {
  constructor(c) {
    this.id=c.id; this.type=c.type; this.map=c.map; this.cells=c.cells;
    this.batId=`BAT-SN-${c.id.split('-')[1]}`;
    this.bat=c.initBat; this.hp=c.hp; this.cyc=c.cyc; this.mil=c.mil;
    this.st='IDLE'; this.conn='Connect'; this.loc=3;
    this.dm='AUTO'; this.cm='AutoSchedule'; this.ac=false; this.ad=true;
    this.x=R(10,90); this.y=R(10,90); this.spd=0; this.task='';
    this.ci=0; this.di=0; this.volt=46+(c.initBat-50)*0.04;
    this.temps=this.cells===4?[R(26,30),R(26,30),R(26,30),R(26,30)]:[R(26,30),R(26,30)];
    this.cap=c.hp*R(0.5,0.85);
    this._pSt='IDLE'; this._pTask='';
    this._offT=0; this._errT=0; this._runT=0;
    this._preChargeBat=c.initBat;
  }
  tick(sec,hour) {
    this._pSt=this.st; this._pTask=this.task;
    const w=hour>=8&&hour<20, busy=(hour>=9&&hour<11)||(hour>=13&&hour<16);
    if(this.st==='OFFLINE'){
      this._offT++; this.spd=0;this.ci=0;this.di=0;this.conn='Disconnect';this.loc=0;
      if(this._offT>300&&Math.random()<0.003){this.st='IDLE';this.conn='Connect';this.loc=RI(1,3);this._offT=0;}
      return;
    }
    if(this.st==='ERROR'){
      this._errT++; this.spd=0;this.ci=0;this.di=0;
      if(this._errT>120&&Math.random()<0.005){this.st='IDLE';this._errT=0;}
      return;
    }
    if(this.st==='CHARGING'){
      this.bat+=R(0.007,0.015); this.ci=R(3,8); this.di=0; this.spd=0; this.ac=true;
      for(let i=0;i<this.temps.length;i++){this.temps[i]+=R(-0.002,0.005);this.temps[i]=CL(this.temps[i],25,42);}
      if(this.bat>=95){this.st='IDLE';this.ci=0;this.ac=false;this._preChargeBat=this.bat;}
      return;
    }
    if(this.st==='RUNNING'){
      this._runT++;
      this.bat-=R(0.001,0.004); this.ci=0; this.di=R(1.5,6); this.spd=R(0.5,2.0);
      this.mil+=this.spd/3600; this.x+=R(-0.05,0.05); this.y+=R(-0.05,0.05);
      this.x=CL(this.x,1,99); this.y=CL(this.y,1,99);
      for(let i=0;i<this.temps.length;i++){this.temps[i]+=R(0,0.007);this.temps[i]=CL(this.temps[i],25,45);}
      this.loc=RI(2,3);
      if(this.bat<15&&!this.ac){this.st='CHARGING';this.ac=true;this.spd=0;this.di=0;this.task='';this._preChargeBat=this.bat;return;}
      if(this._runT>=MIN_RUN_SECS&&Math.random()<0.0007){this.st='IDLE';this.spd=0;this.di=R(0,0.3);this.task='';this._runT=0;}
      return;
    }
    if(this.st==='IDLE'){
      this.spd=0;this.ci=0;this.di=R(0,0.2);
      this.dm=Math.random()<0.002?'MANUAL':'AUTO'; this.cm=this.dm==='MANUAL'?'ManualSchedule':'AutoSchedule';
      if(this.bat<20&&!this.ac){this.st='CHARGING';this.ac=true;this._preChargeBat=this.bat;return;}
      if(w&&this.bat>25&&Math.random()<(busy?0.006:0.003)){this.st='RUNNING';this._runT=0;return;}
      if(Math.random()<0.0001){this.st='ERROR';return;}
      if(Math.random()<0.00007){this.st='OFFLINE';return;}
    }
  }
}

const bots=ROBOT_CONFIGS.map(c=>new Bot(c));
bots[6].st='CHARGING';bots[6].ac=true;bots[6]._preChargeBat=15;
bots[9].st='OFFLINE';bots[9].conn='Disconnect';bots[9].loc=0;
bots[1].st='RUNNING';bots[1]._runT=200;bots[1].task='';bots[1].spd=1.2;bots[1].di=3.5;
bots[3].st='RUNNING';bots[3]._runT=150;bots[3].task='';bots[3].spd=0.8;bots[3].di=2.1;

let tSeq=1,oSeq=1,aSeq=1001,oNum=1;
const aTasks={},aOrders={},aAbns={};

function nTN(){return `T20260511${String(tSeq++).padStart(6,'0')}`;}
function nON(){return `ORD-20260511${String(oNum++).padStart(3,'0')}`;}

const vsW=fs.createWriteStream(path.join(LOCAL_DIR,'vehicle_status.csv'));
vsW.write('\ufeff时间戳,车辆类型名称,机器人编号,电量,运行状态,是否自动调度,是否自动充电,任务编号,累计里程,连接状态,地图编号,电控模式,调度模式,X坐标,Y坐标,当前速度,定位状态\n');
const vbW=fs.createWriteStream(path.join(LOCAL_DIR,'vehicle_battery.csv'));
vbW.write('\ufeff时间戳,电池ID,关联机器人编号,电量,健康百分比,当前容量,电池温度,总充放电次数,充电电流,放电电流,电池电压\n');
const tdW=fs.createWriteStream(path.join(LOCAL_DIR,'task_data.csv'));
tdW.write('\ufeff时间戳,任务编号,任务状态,关联机器人编号,关联任务流ID,任务名称,任务优先级,创建时间,结束时间\n');
const odW=fs.createWriteStream(path.join(LOCAL_DIR,'order.csv'));
odW.write('\ufeff时间戳,id,订单编号,订单来源,物料编码,起点库区,起点库位,终点库区,终点库位,优先级,订单状态,机器人编号,创建时间\n');
const abW=fs.createWriteStream(path.join(LOCAL_DIR,'abnormal_notice.csv'));
abW.write('\ufeff时间戳,id,异常编号,异常等级,异常来源,状态,关联机器人编号,任务ID,设备ID,发生时间,关闭时间,描述,处理措施\n');
const ssW=fs.createWriteStream(path.join(LOCAL_DIR,'server_status.csv'));
ssW.write('\ufeff时间戳,服务器唯一编码,操作系统,操作系统版本,CPU型号,CPU温度,CPU核数,线程总数,内存,硬盘容量,CPU使用率,内存使用率,硬盘使用率,Java版本,JavaCpu使用率,MysqlCpu使用率,Java内存使用率,Mysql内存使用率,MySQLInsert,MySQLUpdate,MySQLDelete,MySQLSelect\n');
const dcW=fs.createWriteStream(path.join(LOCAL_DIR,'device_count.csv'));
dcW.write('\ufeff时间戳,充电桩数量,自动门数量,风淋门数量\n');

let prevSrv={ct:42,cu:20,mu:45,du:50};
let vsCount=0,vbCount=0,ssCount=0,tdCount=0,odCount=0,abCount=0;

function mkTask(time,rid){
  const no=nTN();
  const t={no,st:'Create',rid,flow:RI(10,20),name:PK(TASK_NAMES),pri:RI(1,5),ct:FDT(time),et:''};
  aTasks[no]=t;
  tdW.write(`${TS(time)},${t.no},${t.st},"${t.rid}",${t.flow},${t.name},${t.pri},${t.ct},${t.et}\n`);
  tdCount++;
  return t;
}
function finTask(time,no){
  const t=aTasks[no]; if(!t)return;
  t.st=Math.random()<0.85?'Finished':'Cancel'; t.et=FDT(time);
  tdW.write(`${TS(time)},${t.no},${t.st},"${t.rid}",${t.flow},${t.name},${t.pri},${t.ct},${t.et}\n`);
  tdCount++;
  delete aTasks[no];
}

function mkOrder(time){
  const no=nON(); const sA=PK(AREAS);let dA=PK(AREAS);while(dA===sA)dA=PK(AREAS);
  const mp=PK(['PALLET','BOX','CART','TRAY']);const mc=`${mp}-${P2(RI(1,99))}${String.fromCharCode(65+RI(0,5))}`;
  const o={id:90000+oSeq++,no,src:PK(ORDER_SOURCES),mc,sA,sL:PK(LOCS[sA]),dA,dL:PK(LOCS[dA]),pri:RI(1,10),st:'CREATED',rid:'',ct:FDTm(time)};
  aOrders[no]=o;
  odW.write(`${TS(time)},${o.id},${o.no},${o.src},${o.mc},${o.sA},${o.sL},${o.dA},${o.dL},${o.pri},${o.st},${o.rid},${o.ct}\n`);
  odCount++;
  return o;
}

const OF=['CREATED','ASSIGNED','TO_SOURCE','ARRIVED_SOURCE','PICK_UP_ING','PICK_UP_COMPLETED','TO_TARGET','ARRIVED_TARGET','PUT_DOWN_ING','FINISHED'];
function advOrder(time,no){
  const o=aOrders[no]; if(!o)return;
  const i=OF.indexOf(o.st); if(i<0||i>=OF.length-1)return;
  o.st=OF[i+1];
  odW.write(`${TS(time)},${o.id},${o.no},${o.src},${o.mc},${o.sA},${o.sL},${o.dA},${o.dL},${o.pri},${o.st},${o.rid},${o.ct}\n`);
  odCount++;
  if(o.st==='FINISHED')delete aOrders[no];
}
function failOrder(time,no){
  const o=aOrders[no]; if(!o)return;
  o.st=PK(['FAILED','CANCELED','ABORTED']);
  odW.write(`${TS(time)},${o.id},${o.no},${o.src},${o.mc},${o.sA},${o.sL},${o.dA},${o.dL},${o.pri},${o.st},${o.rid},${o.ct}\n`);
  odCount++;
  delete aOrders[no];
}

function mkAbn(time,rid,src,lvl){
  const id=aSeq++;const code=ABN_CODES[src]||'9001';
  const desc=PK(ABN_DESCS[src]||ABN_DESCS.Others);
  const tid=src==='Task'?(Object.keys(aTasks).length>0?PK(Object.keys(aTasks)):''):'';
  const dev=src==='Sensor'?`DEV-${PK(['LIDAR','CAMERA','RFID'])}-${P2(RI(1,5))}`:(src==='Motor'?`DEV-MOTOR-${P2(RI(1,8))}`:(src==='Charge'?`DEV-CHARGE-${P2(RI(1,6))}`:''));
  const a={id,code,lvl:lvl||1,src,st:0,rid,tid,dev,ot:FDT(time),ct:'',desc,sol:''};
  aAbns[id]=a;
  abW.write(`${TS(time)},${a.id},${a.code},${a.lvl},${a.src},${a.st},${a.rid},${a.tid},${a.dev},${a.ot},${a.ct},${a.desc},${a.sol}\n`);
  abCount++;
  return a;
}
function advAbn(time,id){
  const a=aAbns[id]; if(!a)return;
  if(a.st===0){a.st=1;}
  else if(a.st===1){a.st=2;a.ct=FDT(time);a.sol=PK(ABN_SOLNS[a.src]||ABN_SOLNS.Others);delete aAbns[id];}
  abW.write(`${TS(time)},${a.id},${a.code},${a.lvl},${a.src},${a.st},${a.rid},${a.tid},${a.dev},${a.ot},${a.ct},${a.desc},${a.sol}\n`);
  abCount++;
}

function genSrv(time){
  const h=time.getHours();const w=h>=8&&h<20;
  const p=prevSrv;
  const bc=w?35:10,bm=w?55:30;
  const ct=CL(p.ct+R(-0.3,0.3),32,82).toFixed(1);
  const cu=CL(p.cu+R(-0.8,0.8)+(w?0.2:-0.1),5,bc+40).toFixed(1);
  const mu=CL(p.mu+R(-0.3,0.3),20,bm+25).toFixed(1);
  const du=CL(p.du+R(-0.05,0.05),35,78).toFixed(1);
  const jc=CL(parseFloat(cu)*R(0.25,0.5),1,50).toFixed(1);
  const mc=CL(parseFloat(cu)*R(0.08,0.25),0.5,25).toFixed(1);
  const jm=CL(parseFloat(mu)*R(0.35,0.6),8,65).toFixed(1);
  const mm=CL(parseFloat(mu)*R(0.1,0.25),3,25).toFixed(1);
  const ins=RI(w?80:20,w?250:60),upd=RI(w?30:5,w?100:20),del=RI(0,w?8:2),sel=RI(w?400:100,w?1800:300);
  prevSrv={ct:parseFloat(ct),cu:parseFloat(cu),mu:parseFloat(mu),du:parseFloat(du)};
  return `${TS(time)},${SERVER.id},${SERVER.os},${SERVER.osVer},${SERVER.cpu},${ct},${SERVER.cores},${SERVER.threads},${SERVER.mem},${SERVER.disk},${cu},${mu},${du},${SERVER.java},${jc},${mc},${jm},${mm},${ins},${upd},${del},${sel}`;
}

console.log('开始生成数据（4小时，1秒间隔）...');

dcW.write(`${TS(START)},6,4,2\n`);

const BATCH=120;
let vsBuf=[],vbBuf=[],ssBuf=[];

for(let sec=0;sec<DURATION_SECS;sec++){
  const time=new Date(START.getTime()+sec*1000);
  const hour=time.getHours();
  const w=hour>=8&&hour<20, busy=(hour>=9&&hour<11)||(hour>=13&&hour<16);

  for(const b of bots){b.tick(sec,hour);b.bat=CL(b.bat,0,100);b.volt=CL(44+(b.bat-50)*0.06+R(-0.3,0.3),38,56);}

  for(const b of bots){
    if(b.st==='RUNNING'&&!b.task){
      const t=mkTask(time,b.id);t.st='Running';b.task=t.no;
      tdW.write(`${TS(time)},${t.no},Running,"${t.rid}",${t.flow},${t.name},${t.pri},${t.ct},${t.et}\n`);
      tdCount++;
    }
    if(b.st!=='RUNNING'&&b._pSt==='RUNNING'&&b._pTask){
      finTask(time,b._pTask);b.task='';
    }
  }

  if(w&&sec%60===0){
    if(Math.random()<(busy?0.2:0.1))mkOrder(time);
    const freeIds=bots.filter(b=>b.st==='IDLE'&&b.bat>25&&!b.task).map(b=>b.id);
    const unassigned=Object.values(aOrders).filter(o=>o.st==='CREATED');
    for(const o of unassigned){if(freeIds.length>0){const rid=freeIds.shift();o.st='ASSIGNED';o.rid=rid;odW.write(`${TS(time)},${o.id},${o.no},${o.src},${o.mc},${o.sA},${o.sL},${o.dA},${o.dL},${o.pri},${o.st},${o.rid},${o.ct}\n`);odCount++;}}
    for(const[no,o] of Object.entries(aOrders)){
      if(o.st!=='CREATED'&&o.st!=='FINISHED'&&o.st!=='FAILED'&&o.st!=='CANCELED'&&o.st!=='ABORTED'){
        const fi=OF.indexOf(o.st);
        if(fi>0&&fi<OF.length-1){
          if(Math.random()<(fi<=2?0.15:0.2))advOrder(time,no);
          else if(Math.random()<0.02)failOrder(time,no);
        }
      }
    }
  }

  if(w&&sec%20===0&&Math.random()<0.18){
    const cands=bots.filter(b=>b.st==='RUNNING'||b.st==='CHARGING'||b.st==='IDLE');
    if(cands.length>0){const b=PK(cands);const src=PK(ABN_SOURCES);const lvl=src==='Motor'?RI(2,3):(src==='Battery'?2:(Math.random()<0.7?1:2));mkAbn(time,b.id,src,lvl);}
  }
  if(sec%60===0){
    for(const[id,a] of Object.entries(aAbns)){
      if(a.st===0&&Math.random()<0.2)advAbn(time,parseInt(id));
      else if(a.st===1&&Math.random()<0.25)advAbn(time,parseInt(id));
    }
  }

  for(const b of bots){
    const tn=b.st==='RUNNING'?b.task:'';
    vsBuf.push(`${TS(time)},${b.type},${b.id},${b.bat.toFixed(1)},${b.st},${b.ad?'TRUE':'FALSE'},${b.ac?'TRUE':'FALSE'},${tn},${b.mil.toFixed(1)},${b.conn},${b.map},${b.dm},${b.cm},${b.x.toFixed(3)},${b.y.toFixed(3)},${b.spd.toFixed(1)},${b.loc}`);
    const tempStr=b.temps.map(t=>t.toFixed(1)).join('; ');
    vbBuf.push(`${TS(time)},${b.batId},${b.id},${Math.round(b.bat)},${b.hp.toFixed(1)},${b.cap.toFixed(1)},${tempStr},${b.cyc},${b.ci.toFixed(1)},${b.di.toFixed(1)},${b.volt.toFixed(1)}`);
  }
  vsCount+=bots.length;vbCount+=bots.length;
  ssBuf.push(genSrv(time));ssCount++;

  if(vsBuf.length>=BATCH*bots.length){
    vsW.write(vsBuf.join('\n')+'\n');vsBuf=[];
    vbW.write(vbBuf.join('\n')+'\n');vbBuf=[];
    ssW.write(ssBuf.join('\n')+'\n');ssBuf=[];
  }
}

if(vsBuf.length>0){vsW.write(vsBuf.join('\n')+'\n');}
if(vbBuf.length>0){vbW.write(vbBuf.join('\n')+'\n');}
if(ssBuf.length>0){ssW.write(ssBuf.join('\n')+'\n');}

const eod=new Date(START.getTime()+(DURATION_SECS-1)*1000);
for(const[no,t] of Object.entries(aTasks)){
  if(t.st==='Running'||t.st==='Create'){
    t.st=Math.random()<0.8?'Finished':'Cancel';t.et=FDT(eod);
    tdW.write(`${TS(eod)},${t.no},${t.st},"${t.rid}",${t.flow},${t.name},${t.pri},${t.ct},${t.et}\n`);
    tdCount++;delete aTasks[no];
  }
}
for(const[no,o] of Object.entries(aOrders)){
  if(o.st!=='FINISHED'&&o.st!=='FAILED'&&o.st!=='CANCELED'&&o.st!=='ABORTED'){
    o.st=Math.random()<0.7?'FINISHED':PK(['FAILED','CANCELED']);
    odW.write(`${TS(eod)},${o.id},${o.no},${o.src},${o.mc},${o.sA},${o.sL},${o.dA},${o.dL},${o.pri},${o.st},${o.rid},${o.ct}\n`);
    odCount++;delete aOrders[no];
  }
}
for(const[id,a] of Object.entries(aAbns)){
  a.st=2;a.ct=FDT(eod);a.sol=PK(ABN_SOLNS[a.src]||ABN_SOLNS.Others);
  abW.write(`${TS(eod)},${a.id},${a.code},${a.lvl},${a.src},${a.st},${a.rid},${a.tid},${a.dev},${a.ot},${a.ct},${a.desc},${a.sol}\n`);
  abCount++;delete aAbns[id];
}

vsW.end();vbW.end();tdW.end();odW.end();abW.end();ssW.end();dcW.end();

console.log('数据生成完成:');
console.log(`  vehicle_status.csv: ${vsCount} 行`);
console.log(`  vehicle_battery.csv: ${vbCount} 行`);
console.log(`  task_data.csv: ${tdCount} 行`);
console.log(`  order.csv: ${odCount} 行`);
console.log(`  abnormal_notice.csv: ${abCount} 行`);
console.log(`  server_status.csv: ${ssCount} 行`);
console.log(`  device_count.csv: 1 行`);

const files=['vehicle_status.csv','vehicle_battery.csv','task_data.csv','order.csv','abnormal_notice.csv','server_status.csv','device_count.csv'];
if(fs.existsSync(TARGET_DIR)){
  for(const f of files){
    try{
      fs.copyFileSync(path.join(LOCAL_DIR,f),path.join(TARGET_DIR,f));
      console.log(`  已复制 ${f} -> ${TARGET_DIR}`);
    }catch(e){
      console.log(`  复制 ${f} 失败: ${e.message}`);
    }
  }
}else{
  console.log(`目标目录不存在: ${TARGET_DIR}，数据仅保存在: ${LOCAL_DIR}`);
}

console.log('\n完成！');
