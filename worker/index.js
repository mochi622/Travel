const days = [
  {d:1,date:"8月9日 周日",title:"抵达成都，逛进城市心脏",route:"厦门 → 成都 → 大慈寺 → 春熙路 → 太古里",mood:"城市初见",spots:["成都盛捷江畔服务公寓","大慈寺","成都远洋太古里","春熙路"],plan:[["05:55","从家出发","预留约30分钟打车到高崎机场T4"],["07:20","西藏航空 TV9769","厦门高崎T4 → 成都双流T2，10:00抵达"],["10:20","去哪儿接机","约40分钟到成都盛捷江畔服务公寓"],["14:30","大慈寺","从春熙路地铁站C口步行进入老成都"],["16:00","太古里慢逛","twoi、goodbai、方所书店"],["18:30","春熙路晚餐","正贰捌经重庆老火锅，提前取号"],["20:30","夜景打卡","YESCCI大字与Prada熊猫屏"]],tips:["落地先放行李，不把下午排太满","太古里留足时间，边逛边拍","完整攻略内容已收录"]},
  {d:2,date:"8月10日 周一",title:"三国、诗意与老巷子",route:"武侯祠 → 杜甫草堂 → 成都老巷 → 宽窄巷子",mood:"人文漫步",spots:["武侯祠","杜甫草堂","东胜街","宽窄巷子"],plan:[["09:00","武侯祠","唐碑、文武廊、三义庙、红墙走道"],["12:00","周边小吃","简单午餐，给下午留体力"],["14:00","杜甫草堂","大廨—诗史堂—柴门—工部祠—茅屋景区"],["17:00","成都老巷Citywalk","东胜街—斌升街—仁厚街"],["19:00","宽窄巷子","看夜景，吃排骨面或抄手"],["21:00","回酒店休息","打车约17分钟"]],tips:["穿舒服的鞋","收藏「今天很成都」和万物图鉴","晚上看体力决定是否久逛"]},
  {d:3,date:"8月11日 周二",title:"三星堆的青铜宇宙",route:"IFS熊猫 → 三星堆博物馆 → 春熙路",mood:"早起看展",spots:["成都IFS","三星堆博物馆","香味轩非遗干锅"],plan:[["06:30","起床出发","7:00前到IFS熊猫屁股下集合"],["07:00","乘三星堆大巴","车程约1.5小时，往返约¥45/人"],["08:30","三星堆博物馆","先看新馆核心展品"],["12:30","午餐","可选香味轩非遗干锅"],["14:00","继续参观","可现场拼讲解"],["18:00","返回春熙路","晚餐后打车回酒店"]],tips:["8月6日20:00抢票","提前录入同行人和手机号","馆内光线暗，拍照注意稳住"]},
  {d:4,date:"8月12日 周三",title:"熊猫早班与东郊复古",route:"熊猫基地 → 东郊记忆",mood:"早起拍照",spots:["成都大熊猫繁育研究基地南大门","熊猫基地6号别墅","东郊记忆"],plan:[["06:30","起床简餐","自带面包和水，带身份证"],["06:50","打车出发","前往熊猫基地南大门"],["07:40","南门入园","直奔6号幼年别墅"],["10:30","顺路游览","太阳产房—月亮产房—小熊猫活动场"],["12:30","南门出园","基地周边简餐"],["14:00","东郊记忆","工业风铁轨、涂鸦墙"],["18:00","入住东郊附近","整理当天照片"]],tips:["不要在入园处停留太久","长焦镜头更实用","下午换一套工业风穿搭"]},
  {d:5,date:"8月13日 周四",title:"把一天交给玉林",route:"玉林街区 → 天添饭店 → 咖啡与小店",mood:"松弛Citywalk",spots:["玉林生活广场","天添饭店","玉林西路"],plan:[["10:00","睡到自然醒","慢慢吃早餐，不设赶路任务"],["11:30","玉林街区散步","走进成都日常"],["12:30","天添饭店","早点到，避开高峰"],["14:30","咖啡店发呆","写一张旅行明信片"],["17:00","特色小店","只买真正喜欢的东西"],["19:00","玉林夜生活","根据状态自由决定"]],tips:["不追求打卡数量","适合整理照片和买伴手礼","留一小时什么都不做"]},
  {d:6,date:"8月14日 周五",title:"棠湖散步，带着香气返程",route:"棠湖公园 → 双流老街 → 双流机场",mood:"半日收尾",spots:["棠湖公园","成都双流国际机场T2"],plan:[["09:00","退房寄存行李","检查证件、充电器和伴手礼"],["09:30","棠湖公园","轻松散步"],["11:30","双流午餐","选择本地小吃"],["13:30","前往双流机场","预留值机和安检时间"],["16:05","国航 CA4281","成都双流T2 → 厦门高崎T4"],["18:55","抵达厦门","回家后补完旅记"]],tips:["返程日只安排机场附近","照片提前备份","预留打车和行李预算"]}
];

const defaultPack = [
  {id:"cat1",name:"证件与出行",icon:"🪪",items:[
    {id:"i1",text:"身份证",checked:false},
    {id:"i2",text:"机票与行程单",checked:false},
    {id:"i3",text:"酒店确认单",checked:false},
    {id:"i4",text:"学生证/优惠证件",checked:false},
    {id:"i5",text:"少量现金",checked:false}
  ]},
  {id:"cat2",name:"衣物与防护",icon:"👕",items:[
    {id:"i6",text:"短袖与薄长袖",checked:false},
    {id:"i7",text:"舒适运动鞋",checked:false},
    {id:"i8",text:"折叠伞",checked:false},
    {id:"i9",text:"防晒霜",checked:false},
    {id:"i10",text:"遮阳帽",checked:false},
    {id:"i11",text:"换洗内衣袜",checked:false}
  ]},
  {id:"cat3",name:"电子设备",icon:"🔋",items:[
    {id:"i12",text:"手机与充电器",checked:false},
    {id:"i13",text:"充电宝",checked:false},
    {id:"i14",text:"相机与存储卡",checked:false},
    {id:"i15",text:"耳机",checked:false},
    {id:"i16",text:"多口充电头",checked:false}
  ]},
  {id:"cat4",name:"洗护与药品",icon:"🧴",items:[
    {id:"i17",text:"洗漱包",checked:false},
    {id:"i18",text:"肠胃药",checked:false},
    {id:"i19",text:"创可贴",checked:false},
    {id:"i20",text:"驱蚊水",checked:false},
    {id:"i21",text:"纸巾湿巾",checked:false},
    {id:"i22",text:"个人常用药",checked:false}
  ]}
];

const quests = [
  ["q11",1,"拍到IFS熊猫与城市同框","城市第一张",20],["q12",1,"选一家没有提前收藏的小店","随心挑战",15],
  ["q21",2,"在武侯祠红墙拍电影感照片","红墙光影",20],["q22",2,"记下一句最喜欢的杜甫诗","诗意收藏",15],
  ["q31",3,"找到最喜欢的三星堆文物","青铜宇宙",25],["q32",3,"用3分钟画下它的轮廓","手帐挑战",20],
  ["q41",4,"记录今天第一只醒着的熊猫","早班观察员",25],["q42",4,"拍一组东郊工业风九宫格","复古制片人",20],
  ["q51",5,"在玉林坐30分钟不看手机","松弛练习",25],["q52",5,"给未来的自己写一张明信片","旅行来信",20],
  ["q61",6,"选出最想再吃一次的味道","成都味觉奖",15],["q62",6,"完成四人旅行合照","结业照片",30]
];

const page = `<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>成都慢游记</title>
<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css">
<style>
:root{--ink:#1d2925;--muted:#6d776f;--cream:#f5f0e8;--paper:#fffdf8;--red:#d84c38;--green:#315b4b;--yellow:#f0b84b;--line:#ddd6ca}
*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:var(--cream);color:var(--ink);font-family:"PingFang SC","Microsoft YaHei",system-ui,sans-serif}button,input,textarea{font:inherit;color:inherit}button,a{cursor:pointer;-webkit-tap-highlight-color:transparent}a{text-decoration:none;color:inherit}
.top{height:72px;padding:0 clamp(18px,5vw,68px);display:flex;justify-content:space-between;align-items:center;position:sticky;top:0;z-index:20;background:#f5f0e8ed;backdrop-filter:blur(14px);border-bottom:1px solid #1d29251f}.brand{display:flex;align-items:center;gap:11px}.brand>b{width:40px;height:40px;border-radius:50%;display:grid;place-items:center;background:var(--red);color:white;font-size:12px}.brand strong,.brand small{display:block}.brand strong{font-size:17px}.brand small{font-size:8px;letter-spacing:.18em;color:var(--muted);margin-top:2px}.top>div{display:flex;gap:9px;align-items:center}.top>div span,.top>div button{border:1px solid #1d29252b;border-radius:99px;padding:8px 13px;font-size:11px;background:transparent}.top>div button{background:var(--ink);color:white}
.hero{margin:24px clamp(14px,4vw,54px) 0;min-height:410px;border-radius:32px;background:var(--red);color:#fffaf1;overflow:hidden;display:grid;grid-template-columns:1.08fr .92fr;position:relative}.hero:before{content:"";position:absolute;inset:0;background-image:radial-gradient(#ffffff24 1px,transparent 1px);background-size:18px 18px}.heroText{padding:clamp(40px,6vw,78px);position:relative;z-index:2}.heroText>span{font-size:11px;letter-spacing:.16em;font-weight:700}.hero h1{font-size:clamp(48px,6vw,82px);line-height:.98;letter-spacing:-.07em;margin:20px 0}.heroText>p{font-size:14px;line-height:1.8;max-width:530px;color:#ffffffd1}.dates{display:flex;align-items:center;gap:20px;margin-top:24px}.dates b{font-size:20px}.dates small{display:block;font-size:10px;font-weight:400;opacity:.7;margin-top:3px}.dates i{font-style:normal;opacity:.5}.art{position:relative;min-height:410px}.art>i{position:absolute;width:230px;height:230px;border-radius:50%;background:var(--yellow);right:12%;top:14%}.hills{position:absolute;width:500px;height:250px;border-radius:55% 45% 0 0;background:var(--green);right:-90px;bottom:-35px;transform:rotate(-5deg)}.panda{position:absolute;width:176px;height:156px;border-radius:52% 52% 45% 45%;background:#fff8e9;right:30%;bottom:50px;z-index:2;box-shadow:0 20px 40px #1d292533}.panda:before,.panda:after{content:"";position:absolute;width:58px;height:58px;border-radius:50%;background:var(--ink);top:-18px;z-index:-1}.panda:before{left:3px}.panda:after{right:3px}.panda b{position:absolute;width:44px;height:55px;border-radius:50%;background:var(--ink);top:44px;transform:rotate(18deg)}.panda b:first-child{left:27px}.panda b:last-child{right:27px;transform:rotate(-18deg)}.panda b:after{content:"";position:absolute;width:11px;height:15px;border-radius:50%;background:white;left:17px;top:12px}.art>span{position:absolute;right:7%;bottom:22px;width:62px;height:62px;border:2px solid #ffffffaa;border-radius:50%;display:grid;place-items:center;text-align:center;z-index:3;font-size:9px;font-weight:700;line-height:1.3}
.shell{max-width:1500px;margin:auto;padding:42px clamp(14px,4vw,54px) 100px;display:grid;grid-template-columns:180px minmax(0,1fr);gap:clamp(28px,4vw,60px)}.side{position:sticky;top:96px;align-self:start;display:grid;gap:6px}.side>small{font-size:10px;letter-spacing:.16em;color:var(--muted);padding:0 12px 9px}.side button{border:0;background:transparent;border-radius:13px;padding:12px 14px;text-align:left;display:flex;align-items:center;gap:11px;color:var(--muted)}.side button i{font-style:normal;width:25px;height:25px;border:1px solid var(--line);border-radius:50%;display:grid;place-items:center}.side button.on{background:var(--ink);color:white}.content{min-width:0}.loading{min-height:320px;display:grid;place-items:center;color:var(--muted)}
.heading{display:flex;justify-content:space-between;align-items:end;gap:24px;margin-bottom:24px}.heading span{font-size:10px;letter-spacing:.16em;color:var(--red);font-weight:800}.heading h2{font-size:clamp(30px,4vw,45px);letter-spacing:-.05em;margin:7px 0 0}.heading p{max-width:350px;color:var(--muted);font-size:12px;line-height:1.7;margin:0}.days{display:grid;grid-template-columns:repeat(6,1fr);gap:7px;margin-bottom:18px}.days button{border:1px solid var(--line);background:#ffffff75;border-radius:14px;padding:11px 9px;display:flex;flex-direction:column;align-items:flex-start;gap:3px}.days span{font-size:9px;color:var(--red);font-weight:800}.days b{font-size:11px;white-space:nowrap}.days button.on{background:var(--red);border-color:var(--red);color:white;transform:translateY(-2px)}.days button.on span{color:white}
.card{background:var(--paper);border:1px solid var(--line);border-radius:21px}.mapGrid{display:grid;grid-template-columns:1.15fr .85fr;gap:16px}.mapBox{min-height:580px;border-radius:25px;background:#d9e0cf;position:relative;overflow:hidden;background-image:linear-gradient(32deg,transparent 48%,#315b4b24 49%,transparent 50%),radial-gradient(#afbaa6 1px,transparent 1px);background-size:180px 180px,16px 16px}.amapFrame{background:#fffdf8}.amapFrame iframe{position:absolute;inset:0;width:100%;height:100%;border:0;background:white}.amapAppBtn{position:absolute;left:14px;top:14px;z-index:2;background:var(--green);color:white;border-radius:99px;padding:10px 16px;font-size:12px;font-weight:700;box-shadow:0 8px 22px #1d292533;display:flex;align-items:center;gap:5px}.frameOpen{position:absolute;right:14px;top:14px;z-index:2;background:var(--red);color:white;border-radius:99px;padding:10px 14px;font-size:11px;font-weight:700;box-shadow:0 8px 22px #1d292533}.mapTitle{position:absolute;top:25px;left:27px}.mapTitle small,.mapTitle b{display:block}.mapTitle small{font-size:9px;letter-spacing:.18em;color:var(--green)}.mapTitle b{font:52px serif;color:var(--green)}.pin{position:absolute;display:flex;align-items:center;gap:7px}.pin>b{width:31px;height:31px;border-radius:50%;background:var(--red);color:white;display:grid;place-items:center;font-size:11px}.pin>span{background:#fffdf8ed;border-radius:8px;padding:7px 9px;font-size:10px;font-weight:700;box-shadow:0 5px 14px #1d29251f}.p1{left:10%;top:31%}.p2{right:9%;top:42%}.p3{left:20%;bottom:29%}.p4{right:13%;bottom:18%}.route{position:absolute;left:22px;right:22px;bottom:20px;background:var(--ink);color:white;border-radius:12px;padding:13px 15px;font-size:11px}.mapSide{display:grid;align-content:start;gap:13px}.mapSide .days{grid-template-columns:repeat(3,1fr);margin:0}.import{padding:22px}.import>i{width:39px;height:39px;border-radius:12px;background:var(--red);color:white;display:grid;place-items:center;font-style:normal;font-size:20px}.import>small{display:block;color:var(--red);font-weight:700;margin-top:12px}.import h3{margin:4px 0 7px}.import p{font-size:11px;line-height:1.65;color:var(--muted)}input,textarea{width:100%;border:1px solid var(--line);background:#fffdf8;border-radius:10px;padding:9px 12px;font-size:12px}textarea{resize:vertical;line-height:1.6}.import div{display:flex;gap:8px;margin-top:12px}.import button{border:0;background:var(--ink);color:white;border-radius:10px;padding:9px 16px;font-size:12px;font-weight:600}.import a{border:1px solid var(--line);border-radius:10px;padding:9px 16px;font-size:12px;display:flex;align-items:center}.spots{display:grid;gap:7px;margin-top:14px}.spots a{display:flex;align-items:center;gap:10px;border:1px solid var(--line);border-radius:12px;padding:11px 14px;background:var(--paper)}.spots span{font-size:9px;color:var(--red);font-weight:800}.spots b{font-size:12px;flex:1}.spots i{font-style:normal;color:var(--muted)}.hint{margin-top:14px;font-size:11px;color:var(--muted);text-align:center}
#leafletMap{height:580px;border-radius:25px;overflow:hidden;z-index:1}.map-marker{width:30px;height:30px;border-radius:50%;display:grid;place-items:center;color:#fff;font-weight:700;font-size:12px;box-shadow:0 2px 8px rgba(0,0,0,.3);border:2px solid #fff}.map-marker-label{position:absolute;top:34px;left:50%;transform:translateX(-50%);background:#fffdf8ed;border-radius:6px;padding:2px 8px;font-size:10px;font-weight:700;white-space:nowrap;box-shadow:0 2px 6px rgba(0,0,0,.15)}.routeList{display:grid;gap:7px}.routeList a{display:flex;align-items:center;gap:9px;border:1px solid var(--line);border-radius:11px;padding:10px 12px;background:var(--paper)}.routeList a span{width:26px;height:26px;border-radius:50%;color:#fff;display:grid;place-items:center;font-size:10px;font-weight:700;flex-shrink:0}.routeList a b{font-size:12px;flex:1}.routeList a i{font-style:normal;color:var(--muted)}.tripCard{overflow:hidden;border-radius:25px;background:var(--paper);border:1px solid var(--line)}.cover{min-height:190px;padding:32px;color:white;display:flex;align-items:end;justify-content:space-between}.c1{background:#d9553c}.c2{background:#6d4a37}.c3{background:#2f5b58}.c4{background:#263d35}.c5{background:#bc713c}.c6{background:#496d83}.cover small{font-size:10px;letter-spacing:.1em;opacity:.75}.cover h3{font-size:clamp(28px,4vw,43px);letter-spacing:-.04em;margin:9px 0}.cover p{font-size:12px;opacity:.8}.cover>b{border:1px solid #ffffff77;border-radius:99px;padding:8px 12px;font-size:11px}.tripBody{display:grid;grid-template-columns:1fr 280px;gap:32px;padding:34px}.timeline>div{display:grid;grid-template-columns:52px 28px 1fr;gap:10px;min-height:80px;position:relative}.timeline>div:after{content:"";position:absolute;width:1px;background:var(--line);left:76px;top:26px;bottom:-3px}.timeline>div:last-child:after{display:none}.timeline time{font-size:12px;color:var(--red);font-weight:800;padding-top:4px}.timeline>div>i{width:25px;height:25px;border:1px solid var(--line);border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:9px;background:var(--paper);z-index:2}.timeline b{font-size:14px}.timeline p{font-size:11px;line-height:1.65;color:var(--muted);margin:5px 0}.tips{background:#f1ece2;border-radius:18px;padding:20px;align-self:start}.tips>small{font-size:9px;letter-spacing:.14em;color:var(--red);font-weight:800}.tips>p{font-size:11px;line-height:1.6}.guideButton{width:100%;border:0;background:var(--paper);border-radius:12px;padding:12px;text-align:left;display:flex;gap:10px;align-items:center}.guideButton>b{width:36px;height:36px;border-radius:8px;background:var(--red);color:white;display:grid;place-items:center;font-size:9px}.guideButton span{font-size:11px;font-weight:700}
.progress{height:8px;background:#ddd6ca;border-radius:99px;overflow:hidden;margin-bottom:20px}.progress i{display:block;height:100%;background:var(--red)}.checks{display:grid;grid-template-columns:repeat(2,1fr);gap:15px}.checks section{padding:23px}.checks h3{display:flex;align-items:center;gap:9px;font-size:15px}.checks h3 span{width:36px;height:36px;border-radius:10px;background:#f1ece2;display:grid;place-items:center}.checks label{display:flex;align-items:center;gap:9px;border-bottom:1px solid #ebe5db;padding:9px 1px;font-size:12px;position:relative}.checks input[type=checkbox]{position:absolute;opacity:0;width:21px;height:21px}.checks label>i{width:21px;height:21px;border:1px solid #bbb4a8;border-radius:6px;display:grid;place-items:center;color:transparent;font-style:normal;flex-shrink:0}.checks label.done{text-decoration:line-through;color:#8b958f}.checks label.done>i{background:var(--green);border-color:var(--green);color:white}.catDel{border:0;background:transparent;color:#bbb;font-size:16px;margin-left:auto;cursor:pointer;padding:0 4px}.itemDel{border:0;background:transparent;color:#ccc;font-size:14px;margin-left:auto;cursor:pointer;padding:0 4px}.addItem{display:flex;gap:6px;margin-top:10px}.addItem input{flex:1;font-size:11px;padding:7px 10px;border:1px solid var(--line);border-radius:8px;background:#fffdf8}.addItem button{border:0;background:var(--ink);color:white;border-radius:8px;padding:7px 12px;font-size:11px;white-space:nowrap;cursor:pointer}.addCat{margin-top:14px}.addCat form{display:flex;gap:6px;flex-wrap:wrap}.addCat input{flex:1;min-width:120px;font-size:11px;padding:8px 12px;border:1px dashed #c7beb0;border-radius:12px;background:transparent}.addCat button{border:0;background:var(--ink);color:white;border-radius:10px;padding:8px 16px;font-size:11px;white-space:nowrap;cursor:pointer}
.moneyHead{display:grid;grid-template-columns:1fr 1.4fr;gap:14px;margin-bottom:16px}.moneyTotal{background:var(--ink);color:white;border-radius:20px;padding:22px}.moneyTotal small,.moneyTotal span{display:block;font-size:10px;opacity:.65}.moneyTotal b{display:block;font-size:48px;letter-spacing:-.05em;margin:8px 0}.moneyCats{display:grid;grid-template-columns:repeat(3,1fr);gap:7px}.moneyCats p{margin:0;background:var(--paper);border:1px solid var(--line);border-radius:13px;padding:12px}.moneyCats span,.moneyCats b{display:block}.moneyCats span{font-size:10px;color:var(--muted)}.moneyCats b{font-size:12px;margin-top:7px}.moneyGrid,.journalGrid{display:grid;grid-template-columns:350px 1fr;gap:15px}.moneyForm,.costList,.journalForm{padding:21px}.moneyForm header,.costList header,.journalForm header{display:flex;justify-content:space-between;align-items:center}.moneyForm h3,.costList h3{margin:3px 0}.moneyForm header small{font-size:9px;color:var(--red)}.cat{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:16px 0}.cat button{border:1px solid var(--line);background:transparent;border-radius:10px;padding:7px 3px;font-size:9px;display:flex;flex-direction:column;align-items:center;gap:4px}.cat i{font-style:normal;font-size:17px}.cat button.on{background:#f7ded6;border-color:var(--red)}.moneyForm label{font-size:10px;font-weight:700;display:block;margin:11px 0}.moneyForm input{display:block;margin-top:6px}.moneyForm>.primary{width:100%;margin-top:5px}.cost{display:grid;grid-template-columns:39px 1fr auto 24px;gap:9px;align-items:center;padding:12px 0;border-bottom:1px solid #ebe5db}.cost>i{width:38px;height:38px;border-radius:11px;background:#f1ece2;display:grid;place-items:center;font-style:normal}.cost span b,.cost span small{display:block}.cost span b{font-size:11px}.cost span small{font-size:9px;color:var(--muted);margin-top:3px}.cost>strong{font-size:12px}.cost>button{border:0;background:transparent;color:#aaa}.empty{min-height:150px;display:grid;place-items:center;color:var(--muted);font-size:11px}.primary{border:0;background:var(--ink);color:white;border-radius:12px;padding:12px 18px;font-size:12px;font-weight:600}
.wNow{display:grid;grid-template-columns:1.2fr .8fr;gap:14px;margin-bottom:16px}.wMain{background:linear-gradient(135deg,#4a90d9,#357abd);color:#fff;border-radius:24px;padding:28px;position:relative;overflow:hidden}.wMain:before{content:"";position:absolute;right:-30px;top:-30px;width:140px;height:140px;border-radius:50%;background:#ffffff15}.wMain .temp{font-size:60px;font-weight:200;line-height:1;position:relative;z-index:2}.wMain .desc{font-size:16px;opacity:.85;margin-top:4px;position:relative;z-index:2}.wMain .loc{font-size:10px;opacity:.6;margin-top:10px;position:relative;z-index:2}.wStats{display:grid;grid-template-columns:1fr 1fr;gap:8px;align-content:start}.wStats div{background:var(--paper);border:1px solid var(--line);border-radius:14px;padding:13px}.wStats small{font-size:9px;color:var(--muted);display:block}.wStats b{font-size:15px;margin-top:4px;display:block}.forecast{display:grid;grid-template-columns:repeat(7,1fr);gap:7px;margin-bottom:16px}.forecast div{background:var(--paper);border:1px solid var(--line);border-radius:13px;padding:11px 6px;text-align:center}.forecast div.today{background:var(--red);color:#fff;border-color:var(--red)}.forecast small{font-size:8px;display:block}.forecast .fIcon{font-size:20px;margin:4px 0}.forecast b{font-size:11px}.forecast span{font-size:8px;color:var(--muted);display:block}.forecast div.today span{color:#ffffffaa}.outfit{background:var(--paper);border:1px solid var(--line);border-radius:20px;padding:24px}.outfit h3{margin-bottom:14px}.outfitGrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:8px}.outfitGrid div{background:#f1ece2;border-radius:12px;padding:10px 13px;font-size:12px;display:flex;align-items:center;gap:7px}
.questHead{background:var(--yellow);border-radius:20px;padding:22px 27px;display:flex;justify-content:space-between;align-items:center;gap:25px;margin-bottom:16px}.questHead small{display:block;font-size:9px;font-weight:800}.questHead b{font-size:48px;margin-right:6px}.questHead span{font-size:10px}.questHead p{max-width:460px;font-size:11px;line-height:1.7}.questGrid{display:grid;grid-template-columns:repeat(2,1fr);gap:14px}.questGrid>button{border:1px solid var(--line);background:var(--paper);border-radius:20px;min-height:190px;padding:21px;text-align:left;display:grid;grid-template-columns:42px 1fr 31px;gap:13px}.questGrid>button>strong{color:var(--red);font-size:18px}.questGrid small{font-size:9px;color:var(--red);font-weight:800}.questGrid h3{font-size:18px;line-height:1.45;margin:11px 0 18px}.questGrid p{font-size:10px;color:var(--muted)}.questGrid>button>i{width:30px;height:30px;border:1px solid var(--line);border-radius:50%;display:grid;place-items:center;font-style:normal}.questGrid>button.done{background:#e5eee8;border-color:#b8cabc}.questGrid>button.done>i{background:var(--green);color:white}.exploreHint{text-align:center;border:1px dashed #c7beb0;border-radius:13px;padding:14px;font-size:11px;color:var(--muted)}
.journalForm header{justify-content:flex-start;gap:10px}.journalForm header>b{width:44px;height:44px;border-radius:12px;background:var(--red);color:white;display:grid;place-items:center}.journalForm header span small,.journalForm header span strong{display:block}.journalForm header span small{font-size:9px;color:var(--muted)}.journalForm header span strong{font-size:11px;margin-top:3px}.upload{min-height:140px;border:1px dashed #bbb3a7;border-radius:13px;margin:15px 0;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:15px}.upload input{display:none}.upload i{width:36px;height:36px;border-radius:50%;background:#f0e9de;color:var(--red);display:grid;place-items:center;font-style:normal;font-size:19px}.upload b{font-size:11px;margin:9px 0 4px;max-width:260px;overflow:hidden;text-overflow:ellipsis}.upload small{font-size:8px;color:var(--muted)}.journalForm textarea{resize:vertical}.journalForm>.primary{width:100%;margin-top:11px}.wall{display:grid;grid-template-columns:repeat(2,1fr);gap:12px;align-content:start}.memoryEmpty{grid-column:1/-1;min-height:310px;border-radius:20px;background:#ebe5da;display:flex;flex-direction:column;align-items:center;justify-content:center}.memoryEmpty i{width:52px;height:52px;border-radius:50%;background:var(--paper);display:grid;place-items:center;font-style:normal;font-size:22px}.memoryEmpty h3{margin:12px 0 3px}.memoryEmpty p{font-size:10px;color:var(--muted)}.memory{background:var(--paper);border:1px solid var(--line);border-radius:18px;overflow:hidden;position:relative}.memory img{width:100%;aspect-ratio:4/3;object-fit:cover;display:block}.memory>div{padding:13px}.memory small{font-size:8px;color:var(--red);font-weight:800}.memory p{font-size:11px;line-height:1.65}.memory>button{position:absolute;right:8px;top:8px;width:27px;height:27px;border:0;border-radius:50%;background:#1d2925bb;color:white}.mobile{display:none}.toast{position:fixed;z-index:50;left:50%;bottom:25px;transform:translateX(-50%);background:var(--ink);color:white;border-radius:99px;padding:10px 22px;font-size:12px;box-shadow:0 8px 30px #1d292544;transition:opacity .3s}.modal{position:fixed;inset:0;z-index:60;background:#1d2925aa;backdrop-filter:blur(6px);display:none;padding:20px;overflow-y:auto}.modal.open{display:grid;place-items:center}.modal article{background:var(--paper);border-radius:24px;max-width:560px;padding:32px;position:relative}.modal article button{position:absolute;right:16px;top:16px;border:0;background:#f0e9de;width:32px;height:32px;border-radius:50%;font-size:18px}.modal small{font-size:10px;letter-spacing:.14em;color:var(--red);font-weight:800}.modal h2{font-size:24px;margin:8px 0 18px}.modal h3{font-size:14px;margin:14px 0 4px}.modal p{font-size:12px;line-height:1.7;color:var(--muted)}
@media(max-width:900px){.hero{grid-template-columns:1fr}.art{min-height:300px}.shell{grid-template-columns:1fr}.side{display:none}.mapGrid,.tripBody,.moneyGrid,.journalGrid{grid-template-columns:1fr}.tips{display:grid;grid-template-columns:1fr 1fr;gap:0 12px}.mapBox{min-height:500px}#leafletMap{height:480px}.wNow{grid-template-columns:1fr}.forecast{grid-template-columns:repeat(4,1fr)}}
@media(max-width:650px){body{padding-bottom:76px}.top{height:62px;padding:0 14px}.brand>b{width:34px;height:34px}.brand strong{font-size:14px}.top>div span{display:none}.top>div button{padding:7px 9px;font-size:9px}.hero{margin:11px 11px 0;border-radius:22px}.heroText{padding:31px 24px 5px}.hero h1{font-size:47px}.heroText>p{font-size:11px}.art{min-height:245px}.art>i{width:170px;height:170px}.panda{width:126px;height:112px;bottom:32px}.panda:before,.panda:after{width:42px;height:42px}.panda b{width:32px;height:40px;top:32px}.panda b:first-child{left:19px}.panda b:last-child{right:19px}.panda b:after{width:8px;height:11px;left:12px;top:9px}.shell{padding:30px 12px 20px}.heading{align-items:start;flex-direction:column;gap:8px}.heading h2{font-size:31px}.days{display:flex;overflow-x:auto;padding-bottom:6px;scrollbar-width:none}.days button{min-width:80px}.mapSide .days{display:flex}.mapBox{min-height:440px}.pin span{max-width:100px;line-height:1.3}.cover{padding:23px;align-items:start;flex-direction:column;gap:16px}.cover h3{font-size:28px}.tripBody{padding:22px 18px}.tips{grid-template-columns:1fr}.checks,.moneyHead,.questGrid,.wall{grid-template-columns:1fr}.moneyCats{grid-template-columns:repeat(2,1fr)}.questHead{align-items:start;flex-direction:column}.forecast{display:flex;overflow-x:auto;padding-bottom:6px;scrollbar-width:none}.forecast div{min-width:64px;flex-shrink:0}.mobile{position:fixed;left:0;right:0;bottom:0;z-index:30;display:grid;grid-template-columns:repeat(7,1fr);background:#fffdf8f2;backdrop-filter:blur(15px);border-top:1px solid var(--line);padding:6px 4px calc(6px + env(safe-area-inset-bottom))}.mobile button{border:0;background:transparent;font-size:8px;color:var(--muted);display:flex;flex-direction:column;align-items:center;gap:3px}.mobile i{font-style:normal;width:24px;height:24px;border-radius:50%;display:grid;place-items:center;font-size:13px}.mobile button.on{color:var(--red);font-weight:700}.mobile button.on i{background:#f6ded7}.toast{bottom:80px;white-space:nowrap}}
</style></head>
<body><header class="top"><a href="#top" class="brand"><b>CD</b><span><strong>成都慢游记</strong><small>CHENGDU, AUG 9-14</small></span></a><div><span>旅行成员共享</span><button id="guideTop">攻略原稿</button></div></header>
<section class="hero" id="top"><div class="heroText"><span>六天五夜 · 四人同行</span><h1>去成都，<br>把日子过慢一点。</h1><p>从太古里的夜色，到三星堆的青铜宇宙；所有路线、开销和照片，都在这一册里。</p><div class="dates"><b>08.09<small>厦门出发</small></b><i>\u2192</i><b>08.14<small>成都返程</small></b></div></div><div class="art"><i></i><div class="hills"></div><div class="panda"><b></b><b></b></div><span>\u5df4\u9002<br>\u5f97\u677f</span></div></section>
<section class="shell"><aside class="side"><small>旅行工具箱</small></aside><div class="content"><div class="loading">正在翻开旅行手册…</div></div></section>
<nav class="mobile"></nav><div class="toast" hidden></div>
<div class="modal" id="guide"><article><button id="closeGuide">\u00d7</button><small>PDF攻略内容 · DAY 1-6</small><h2>成都六天五夜攻略原稿</h2><h3>Day 1 · 春熙路太古里</h3><p>5:40起床，5:55出门；TV9769航班07:20从厦门高崎T4起飞，10:00抵达成都双流T2。去哪儿接机约40分钟，11:00左右到成都盛捷江畔服务公寓放行李。</p><p>下午：大慈寺-太古里-春熙路。太古里收藏 twoi、goodbai、方所；春熙路拍YESCCI大字和晚上的Prada熊猫屏。晚饭可去正贰捌经重庆老火锅，提前取号。</p><h3>Day 2 · 武侯祠-杜甫草堂-宽窄巷子</h3><p>上午走武侯祠文物区，下午从杜甫草堂正门进入，傍晚沿东胜街、斌升街、仁厚街走到宽窄巷子。</p><h3>Day 3 · 三星堆</h3><p>6:30起床，7:00到IFS熊猫屁股下乘大巴。8月6日20:00抢票，提前录入同行人信息。</p><h3>Day 4 · 熊猫基地-东郊记忆</h3><p>7:40南门入园后直奔6号幼年别墅，下午去东郊记忆拍工业风照片。</p><h3>Day 5-6 · 玉林与返程</h3><p>Day 5留给玉林Citywalk；Day 6上午棠湖公园，16:05乘CA4281返厦门，18:55抵达。</p></article></div>
<script>
var DAYS=${JSON.stringify(days)},DEFAULT_PACK=${JSON.stringify(defaultPack)},QUESTS=${JSON.stringify(quests)};
var NAV=[["map","\u2316","地图"],["trip","\u25a4","行程"],["list","\u2713","清单"],["money","\u00a5","记账"],["weather","\u2600","天气"],["explore","\u2726","探索"],["journal","\u25a7","旅记"]];
var CATS=["餐饮","打车","门票","住宿","购物","其他"],ICON={餐饮:"\u{1f363}",打车:"\u{1f695}",门票:"\u{1f3ab}",住宿:"\u{1f6cf}\uFE0F",购物:"\u{1f6cd}\uFE0F",其他:"\u2731"};
var tab="trip",day=1,data={expenses:[],checklist:[],journal:[],quests:{},settings:{}};
var content=document.querySelector(".content"),toast=document.querySelector(".toast");
function note(s){toast.textContent=s;toast.hidden=false;setTimeout(function(){toast.hidden=true},2100)}
async function post(body){var r=await fetch("/api/action",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(body)});var x=await r.json();if(!r.ok)throw Error(x.error||"保存失败");return x}
function navs(){document.querySelectorAll(".side,.mobile").forEach(function(box,i){var label=i===0?"<small>旅行工具箱</small>":"";box.innerHTML=label+NAV.map(function(n){return '<button data-tab="'+n[0]+'" class="'+(tab===n[0]?"on":"")+'"><i>'+n[1]+'</i>'+n[2]+'</button>'}).join("")});document.querySelectorAll("[data-tab]").forEach(function(b){b.onclick=function(){tab=b.dataset.tab;navs();render();scrollTo({top:0,behavior:"smooth"})}})}
function heading(no,title,text){return '<div class="heading"><div><span>'+no+'</span><h2>'+title+'</h2></div><p>'+text+'</p></div>'}
function daybar(){return '<div class="days">'+DAYS.map(function(x){return '<button data-day="'+x.d+'" class="'+(day===x.d?"on":"")+'"><span>D'+x.d+'</span><b>'+x.date.split(" ")[0]+'</b></button>'}).join("")+'</div>'}
function bindDays(){document.querySelectorAll("[data-day]").forEach(function(b){b.onclick=function(){day=Number(b.dataset.day);render()}})}
function amap(s){return "https://uri.amap.com/search?keyword="+encodeURIComponent(s)+"&city=成都"}
var MAP_STOPS=[
  {day:1,name:"成都盛捷江畔服务公寓",lat:30.6580,lng:104.0700},{day:1,name:"大慈寺",lat:30.6580,lng:104.0830},{day:1,name:"成都远洋太古里",lat:30.6560,lng:104.0830},{day:1,name:"春熙路",lat:30.6590,lng:104.0810},
  {day:2,name:"武侯祠",lat:30.6450,lng:104.0470},{day:2,name:"杜甫草堂",lat:30.6610,lng:104.0200},{day:2,name:"东胜街",lat:30.6640,lng:104.0530},{day:2,name:"宽窄巷子",lat:30.6700,lng:104.0560},
  {day:3,name:"成都IFS",lat:30.6580,lng:104.0830},{day:3,name:"三星堆博物馆",lat:31.0960,lng:104.2040},{day:3,name:"香味轩非遗干锅",lat:31.0930,lng:104.2020},
  {day:4,name:"成都大熊猫繁育研究基地南大门",lat:30.7320,lng:104.1430},{day:4,name:"熊猫基地6号别墅",lat:30.7360,lng:104.1460},{day:4,name:"东郊记忆",lat:30.6700,lng:104.1200},
  {day:5,name:"玉林生活广场",lat:30.6200,lng:104.0700},{day:5,name:"天添饭店",lat:30.6180,lng:104.0680},{day:5,name:"玉林西路",lat:30.6230,lng:104.0650},
  {day:6,name:"棠湖公园",lat:30.5800,lng:103.8600},{day:6,name:"成都双流国际机场T2",lat:30.5780,lng:103.9470}
];
var DAY_COLORS=["#d84c38","#315b4b","#f0b84b","#5b7c9e","#8b5cb8","#c97b3e"],leafletMap=null;
function renderMap(){
  var x=DAYS[day-1],color=DAY_COLORS[day-1];
  content.innerHTML=heading("01 / MAP","成都六日行程地图","攻略里的地点已经放进地图，选择日期即可查看当天路线。")+
    '<div style="position:relative;margin-bottom:16px"><a href="'+amap(x.spots[0])+'" target="_blank" class="amapAppBtn">📍 高德中打开</a><div id="leafletMap"></div></div>'+
    daybar()+
    '<section class="card import" style="margin-top:16px"><small>DAY '+day+' ROUTE</small><h3>'+x.title+'</h3><p>'+x.route+'</p><div class="routeList">'+
    x.spots.map(function(s,i){return '<a href="'+amap(s)+'" target="_blank"><span style="background:'+color+'">'+(i+1)+'</span><b>'+s+'</b><i>↗</i></a>'}).join("")+
    '</div></section>';
  bindDays();initLeafletMap();
}
function initLeafletMap(){
  var mapEl=document.querySelector("#leafletMap");if(!mapEl)return;
  if(typeof L==="undefined"){var s=document.createElement("script");s.src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";s.onload=function(){buildLeafletMap(mapEl)};s.onerror=function(){mapEl.innerHTML='<div style="padding:60px;text-align:center;color:var(--muted)">地图加载失败，请检查网络</div>'};document.head.appendChild(s)}
  else buildLeafletMap(mapEl);
}
function buildLeafletMap(mapEl){
  if(leafletMap){leafletMap.remove();leafletMap=null}
  var map=L.map(mapEl,{scrollWheelZoom:false,zoomControl:true}).setView([30.66,104.07],12);leafletMap=map;
  L.tileLayer("https://webrd0{s}.is.autonavi.com/appmaptile?lang=zh_cn&size=1&scale=1&style=8&x={x}&y={y}&z={z}",{subdomains:"1234",attribution:"&copy; 高德地图",maxZoom:18}).addTo(map);
  for(var d=1;d<=6;d++){var stops=MAP_STOPS.filter(function(s){return s.day===d}),latlngs=stops.map(function(s){return [s.lat,s.lng]}),color=DAY_COLORS[d-1];
    stops.forEach(function(stop,i){var icon=L.divIcon({className:"",html:'<div style="position:relative"><div class="map-marker" style="background:'+color+';'+(d===day?"outline:3px solid #fffdf8":"")+'">'+(i+1)+'</div><div class="map-marker-label">'+stop.name+'</div></div>',iconSize:[30,50],iconAnchor:[15,15]});var marker=L.marker([stop.lat,stop.lng],{icon:icon}).addTo(map);marker.bindPopup("<b>"+stop.name+"</b><br>Day "+d+'<br><a href="'+amap(stop.name)+'" target="_blank" style="color:#d84c38">在高德中搜索 ↗</a>')});
    if(latlngs.length>1)L.polyline(latlngs,{color:color,weight:d===day?4:2,opacity:d===day?.85:.25,dashArray:d===day?null:"8,6"}).addTo(map);
  }
  var current=MAP_STOPS.filter(function(s){return s.day===day});if(current.length)map.fitBounds(L.latLngBounds(current.map(function(s){return [s.lat,s.lng]})),{padding:[45,45],maxZoom:14});
}
function renderTrip(){
  var x=DAYS[day-1];
  content.innerHTML=heading("02 / ITINERARY","一天一页，跟着时间走","保留路程、休息和临时起意。")+daybar()+
    '<article class="tripCard"><header class="cover c'+day+'"><div><small>DAY '+day+" \u00b7 "+x.date+'</small><h3>'+x.title+'</h3><p>'+x.route+'</p></div><b>'+x.mood+'</b></header>'+
    '<div class="tripBody"><div class="timeline">'+
    x.plan.map(function(p,i){return '<div><time>'+p[0]+'</time><i>'+(i+1)+'</i><span><b>'+p[1]+'</b><p>'+p[2]+'</p></span></div>'}).join("")+
    '</div><aside class="tips"><small>今日提醒</small>'+
    x.tips.map(function(t){return "<p>\u2726 "+t+"</p>"}).join("")+
    (day===1?'<button class="guideButton" id="guideDay"><b>PDF</b><span>查看攻略原稿</span></button>':"")+
    '</aside></div></article>';
  bindDays();var g=document.querySelector("#guideDay");if(g)g.onclick=openGuide
}
function saveChecklist(){post({action:"saveChecklist",data:data.checklist}).catch(function(e){note(e.message)})}
function renderList(){
  var cats=data.checklist||[];
  var allItems=[];for(var i=0;i<cats.length;i++)allItems=allItems.concat(cats[i].items);
  var done=allItems.filter(function(x){return x.checked}).length;
  var total=allItems.length;
  content.innerHTML=heading("03 / PACKING","出发前，一件件打勾",done+" / "+total+" 已准备 \u00b7 可自由添加和删除物品。")+
    '<div class="progress"><i style="width:'+(total?done/total*100:0)+'%"></i></div>'+
    '<div class="checks">'+
    cats.map(function(g){
      return '<section class="card"><h3><span>'+g.icon+'</span>'+g.name+
        '<button class="catDel" data-delcat="'+g.id+'" title="删除分类">\u00d7</button></h3>'+
        g.items.map(function(item){
          return '<label class="'+(item.checked?"done":"")+'">'+
            '<input type="checkbox" data-cat="'+g.id+'" data-item="'+item.id+'"'+(item.checked?" checked":"")+'>'+
            '<i>\u2713</i>'+item.text+
            '<button class="itemDel" data-del="'+g.id+':'+item.id+'" title="删除">\u00d7</button></label>';
        }).join("")+
        '<div class="addItem"><input placeholder="添加物品\u2026" data-addinput="'+g.id+'"><button data-addbtn="'+g.id+'">+ 添加</button></div>'+
        '</section>';
    }).join("")+
    '</div>'+
    '<div class="addCat"><form id="addCatForm"><input id="newCatName" placeholder="新分类名称（如：零食饮料）"><input id="newCatIcon" placeholder="emoji" style="max-width:80px" value="\u{1F4E6}"><button type="submit">+ 添加分类</button></form></div>';
  document.querySelectorAll("[data-cat]").forEach(function(c){
    c.onchange=function(){
      var catId=c.dataset.cat,itemId=c.dataset.item;
      for(var i=0;i<data.checklist.length;i++){
        if(data.checklist[i].id===catId){
          for(var j=0;j<data.checklist[i].items.length;j++){
            if(data.checklist[i].items[j].id===itemId){data.checklist[i].items[j].checked=c.checked}
          }
        }
      }
      renderList();saveChecklist();
    }
  });
  document.querySelectorAll("[data-del]").forEach(function(b){
    b.onclick=function(){
      var parts=b.dataset.del.split(":"),catId=parts[0],itemId=parts[1];
      for(var i=0;i<data.checklist.length;i++){
        if(data.checklist[i].id===catId){data.checklist[i].items=data.checklist[i].items.filter(function(x){return x.id!==itemId})}
      }
      renderList();saveChecklist();
    }
  });
  document.querySelectorAll("[data-addbtn]").forEach(function(b){
    b.onclick=function(){
      var catId=b.dataset.addbtn;var input=document.querySelector('[data-addinput="'+catId+'"]');
      var text=input.value.trim();if(!text)return;
      for(var i=0;i<data.checklist.length;i++){
        if(data.checklist[i].id===catId){data.checklist[i].items.push({id:"i"+Date.now(),text:text,checked:false})}
      }
      renderList();saveChecklist();
    }
  });
  document.querySelectorAll("[data-addinput]").forEach(function(inp){
    inp.onkeydown=function(e){
      if(e.key==="Enter"){e.preventDefault();var catId=inp.dataset.addinput;var text=inp.value.trim();if(!text)return;
        for(var i=0;i<data.checklist.length;i++){
          if(data.checklist[i].id===catId){data.checklist[i].items.push({id:"i"+Date.now(),text:text,checked:false})}
        }
        renderList();saveChecklist();
      }
    }
  });
  document.querySelectorAll("[data-delcat]").forEach(function(b){
    b.onclick=function(){if(!confirm("确定删除整个分类吗？"))return;data.checklist=data.checklist.filter(function(x){return x.id!==b.dataset.delcat});renderList();saveChecklist()}
  });
  var addCatForm=document.querySelector("#addCatForm");
  if(addCatForm)addCatForm.onsubmit=function(e){
    e.preventDefault();var name=document.querySelector("#newCatName").value.trim();
    var icon=document.querySelector("#newCatIcon").value.trim()||"\u{1F4E6}";
    if(!name)return;data.checklist.push({id:"cat"+Date.now(),name:name,icon:icon,items:[]});renderList();saveChecklist();
  };
}
function renderMoney(){
  var total=data.expenses.reduce(function(s,x){return s+x.amount},0);
  var today=data.expenses.filter(function(x){return x.day===day});
  content.innerHTML=heading("04 / LEDGER","每一笔，都有旅行的来处","按天、按分类记录，总费用自动汇总。")+
    '<div class="moneyHead"><div class="moneyTotal"><small>当前总花费</small><b>\u00a5'+total.toFixed(2)+'</b><span>已记录 '+data.expenses.length+' 笔</span></div>'+
    '<section class="moneyCats">'+CATS.map(function(c){return '<p><span>'+ICON[c]+" "+c+'</span><b>\u00a5'+data.expenses.filter(function(x){return x.category===c}).reduce(function(s,x){return s+x.amount},0).toFixed(2)+'</b></p>'}).join("")+'</section></div>'+
    daybar()+
    '<div class="moneyGrid"><form class="card moneyForm" id="moneyForm"><header><span><small>DAY '+day+'</small><h3>记一笔</h3></span><b>\u00a5'+today.reduce(function(s,x){return s+x.amount},0).toFixed(2)+'</b></header>'+
    '<div class="cat">'+CATS.map(function(c,i){return '<button type="button" data-cat="'+c+'" class="'+(i===0?"on":"")+'"><i>'+ICON[c]+'</i>'+c+'</button>'}).join("")+'</div>'+
    '<input type="hidden" id="cat" value="餐饮"><label>金额<input id="amount" inputmode="decimal" placeholder="0.00"></label><label>备注<input id="costNote" placeholder="例如：春熙路晚餐"></label><button class="primary">保存这笔开销</button></form>'+
    '<section class="card costList"><header><h3>Day '+day+' 明细</h3><span>'+today.length+' 笔</span></header>'+
    (today.length?"":'<div class="empty">这一天还没有开销记录。</div>')+
    today.map(function(x){return '<div class="cost"><i>'+ICON[x.category]+'</i><span><b>'+(x.note||x.category)+'</b><small>'+x.category+'</small></span><strong>\u00a5'+x.amount.toFixed(2)+'</strong><button data-del="'+x.id+'">\u00d7</button></div>'}).join("")+
    '</section></div>';
  bindDays();
  document.querySelectorAll("[data-cat]").forEach(function(b){b.onclick=function(){document.querySelectorAll("[data-cat]").forEach(function(x){x.classList.remove("on")});b.classList.add("on");document.querySelector("#cat").value=b.dataset.cat}});
  document.querySelector("#moneyForm").onsubmit=async function(e){e.preventDefault();try{var x=await post({action:"addExpense",day:day,category:document.querySelector("#cat").value,amount:Number(document.querySelector("#amount").value),note:document.querySelector("#costNote").value});data.expenses.unshift(x.expense);note("已记录");renderMoney()}catch(err){note(err.message)}};
  document.querySelectorAll("[data-del]").forEach(function(b){b.onclick=async function(){await post({action:"deleteExpense",id:b.dataset.del});data.expenses=data.expenses.filter(function(x){return x.id!==b.dataset.del});renderMoney()}})
}
function renderWeather(){
  content.innerHTML=heading("07 / WEATHER","成都天气与穿搭指南","实时天气、7天预报和穿搭建议。")+'<div class="loading">正在获取成都天气\u2026</div>';
  var apiUrl="https://api.open-meteo.com/v1/forecast?latitude=30.5728&longitude=104.0668&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,uv_index&daily=weather_code,temperature_2m_max,temperature_2m_min,uv_index_max,precipitation_probability_max&timezone=Asia/Shanghai&forecast_days=7";
  fetch(apiUrl).then(function(r){return r.json()}).then(function(w){
    var cur=w.current,daily=w.daily;
    var code=cur.weather_code,temp=cur.temperature_2m,uv=cur.uv_index;
    var WMO={0:"晴",1:"大致晴朗",2:"多云",3:"阴",45:"雾",48:"雾凇",51:"小毛毛雨",53:"毛毛雨",55:"大毛毛雨",56:"冻毛毛雨",57:"冻雨",61:"小雨",63:"中雨",65:"大雨",66:"冻雨",67:"大冻雨",71:"小雪",73:"中雪",75:"大雪",77:"霰",80:"小阵雨",81:"阵雨",82:"大阵雨",85:"小阵雪",86:"大阵雪",95:"雷暴",96:"雷暴冰雹",99:"大雷暴"};
    var WMO_ICON={0:"\u2600\ufe0f",1:"\u{1f324}\ufe0f",2:"\u26c5",3:"\u2601\ufe0f",45:"\u{1f32b}\ufe0f",48:"\u{1f32b}\ufe0f",51:"\u{1f326}\ufe0f",53:"\u{1f326}\ufe0f",55:"\u{1f327}\ufe0f",56:"\u{1f327}\ufe0f",57:"\u{1f327}\ufe0f",61:"\u{1f327}\ufe0f",63:"\u{1f327}\ufe0f",65:"\u26c8\ufe0f",66:"\u{1f327}\ufe0f",67:"\u26c8\ufe0f",71:"\u{1f328}\ufe0f",73:"\u{1f328}\ufe0f",75:"\u2744\ufe0f",77:"\u{1f328}\ufe0f",80:"\u{1f326}\ufe0f",81:"\u{1f327}\ufe0f",82:"\u26c8\ufe0f",85:"\u{1f328}\ufe0f",86:"\u2744\ufe0f",95:"\u26c8\ufe0f",96:"\u26c8\ufe0f",99:"\u26c8\ufe0f"};
    var desc=WMO[code]||"未知",icon=WMO_ICON[code]||"\u{1f321}\ufe0f";
    var uvDesc=uv<3?"低":uv<6?"中等":uv<8?"高":uv<11?"很高":"极高";
    var outfits=[];
    if(temp>=30)outfits.push("\u{1f455} 短袖/背心","\u{1fa73} 短裤/短裙","\u{1f45f} 凉鞋","\u{1f9e2} 遮阳帽");
    else if(temp>=25)outfits.push("\u{1f455} 短袖/薄长袖","\u{1f456} 轻薄裤装","\u{1f45f} 透气鞋");
    else if(temp>=20)outfits.push("\u{1f454} 长袖薄衫","\u{1f9e5} 薄外套","\u{1f456} 休闲裤");
    else if(temp>=15)outfits.push("\u{1f9e5} 长袖+薄外套","\u{1f456} 长裤");
    else if(temp>=10)outfits.push("\u{1f9e5} 外套+毛衣","\u{1f456} 长裤");
    else outfits.push("\u{1f9e5} 厚外套","\u{1f9e3} 围巾","\u{1f9e4} 手套","保暖内衣");
    if(uv>=8)outfits.push("\u{1f576}\ufe0f 太阳镜","\u2600\ufe0f 加强防晒");
    else if(uv>=6)outfits.push("\u{1f9f4} 防晒霜","\u{1f9e2} 遮阳帽");
    else if(uv>=3)outfits.push("\u{1f9f4} 防晒霜");
    var rainCodes=[51,53,55,56,57,61,63,65,66,67,80,81,82,95,96,99];
    if(rainCodes.indexOf(code)>=0)outfits.push("\u2614 折叠伞");
    var now=new Date(),todayStr=now.toISOString().split("T")[0];
    var forecastHtml=daily.time.map(function(t,i){
      var d=new Date(t),month=d.getMonth()+1,date=d.getDate();
      var dayName=["日","一","二","三","四","五","六"][d.getDay()];
      var isToday=t===todayStr;
      return '<div class="'+(isToday?"today":"")+'"><small>'+month+"/"+date+" 周"+dayName+'</small><div class="fIcon">'+(WMO_ICON[daily.weather_code[i]]||"\u{1f321}\ufe0f")+'</div><b>'+Math.round(daily.temperature_2m_max[i])+"\u00b0/"+Math.round(daily.temperature_2m_min[i])+"\u00b0</b><span>"+(daily.precipitation_probability_max[i]||0)+"%雨</span></div>";
    }).join("");
    var outfitHtml=outfits.map(function(o){return "<div>"+o+"</div>"}).join("");
    var timeStr=now.toLocaleTimeString("zh-CN",{hour:"2-digit",minute:"2-digit"});
    content.innerHTML=heading("07 / WEATHER","成都天气与穿搭指南","实时天气、7天预报和穿搭建议。")+
      '<div class="wNow"><div class="wMain"><div class="temp">'+Math.round(temp)+"\u00b0</div><div class=\"desc\">"+icon+" "+desc+" \u00b7 体感 "+Math.round(cur.apparent_temperature)+"\u00b0</div><div class=\"loc\">\u{1F4CD} 成都 \u00b7 更新于 "+timeStr+'</div></div>'+
      '<div class="wStats">'+
      '<div><small>\u{1f4a7} 湿度</small><b>'+cur.relative_humidity_2m+'%</b></div>'+
      '<div><small>\u{1f32c} 风速</small><b>'+Math.round(cur.wind_speed_10m)+' km/h</b></div>'+
      '<div><small>\u2600\ufe0f 紫外线</small><b>'+uvDesc+" ("+Math.round(uv)+')</b></div>'+
      '<div><small>\u{1f321}\ufe0f 体感温度</small><b>'+Math.round(cur.apparent_temperature)+"\u00b0C</b></div>"+
      '</div></div>'+
      '<div class="forecast">'+forecastHtml+'</div>'+
      '<div class="outfit"><h3>\u{1f45a} 今日穿搭建议</h3><div class="outfitGrid">'+outfitHtml+'</div></div>';
  }).catch(function(){content.innerHTML=heading("07 / WEATHER","成都天气与穿搭指南","实时天气、7天预报和穿搭建议。")+'<div class="loading">\u26a0\ufe0f 天气数据获取失败，请稍后重试。</div>'})
}
function renderExplore(){
  var pts=QUESTS.reduce(function(s,q){return s+(data.quests[q[0]]?q[4]:0)},0);
  var current=QUESTS.filter(function(q){return q[1]===day});
  content.innerHTML=heading("05 / EXPLORE","今天，不只完成行程","每天两个小任务，让回忆更具体。")+
    '<div class="questHead"><div><small>探索积分</small><b>'+pts+'</b><span>/ 250 PTS</span></div><p>完成任务不是赶进度，而是提醒自己认真看、认真吃、认真感受。</p></div>'+
    daybar()+
    '<div class="questGrid">'+current.map(function(q,i){
      return '<button data-quest="'+q[0]+'" class="'+(data.quests[q[0]]?"done":"")+'"><strong>0'+(i+1)+'</strong><span><small>'+q[3]+'</small><h3>'+q[2]+'</h3><p>完成奖励 +'+q[4]+' 分</p></span><i>'+(data.quests[q[0]]?"\u2713":"\u25cb")+'</i></button>';
    }).join("")+'</div><p class="exploreHint">完成后，别忘了去「旅记」上传照片或写下一句话。</p>';
  bindDays();
  document.querySelectorAll("[data-quest]").forEach(function(b){b.onclick=async function(){var id=b.dataset.quest,value=!data.quests[id];data.quests[id]=value;renderExplore();try{await post({action:"quest",id:id,completed:value})}catch(e){note(e.message)}}})
}
function renderJournal(){
  var current=data.journal.filter(function(x){return x.day===day});
  content.innerHTML=heading("06 / JOURNAL","把照片和一句话留在当天","探索负责发现，旅记负责收藏。")+daybar()+
    '<div class="journalGrid"><form class="card journalForm" id="memoryForm"><header><b>D'+day+'</b><span><small>'+DAYS[day-1].date+'</small><strong>'+DAYS[day-1].title+'</strong></span></header>'+
    '<label class="upload"><input id="photo" type="file" accept="image/*"><i>+</i><b id="fileName">添加今天的照片</b><small>支持手机相册，单张不超过8MB</small></label>'+
    '<textarea id="caption" placeholder="今天最想记住的是\u2026" rows="5"></textarea><button class="primary">保存到 Day '+day+'</button></form>'+
    '<section class="wall">'+(current.length?"":'<div class="memoryEmpty"><i>\u25a7</i><h3>今天还没有旅记</h3><p>拍一张照片，或者只写一句话也很好。</p></div>')+
    current.map(function(x){return '<article class="memory">'+(x.photoUrl?'<img src="'+x.photoUrl+'" alt="旅行照片">':"")+'<div><small>DAY '+x.day+'</small><p>'+(x.caption||"一张没有文字也足够珍贵的照片。")+'</p></div><button data-memory="'+x.id+'">\u00d7</button></article>'}).join("")+
    '</section></div>';
  bindDays();
  document.querySelector("#photo").onchange=function(e){document.querySelector("#fileName").textContent=e.target.files[0]?e.target.files[0].name:"添加今天的照片"};
  document.querySelector("#memoryForm").onsubmit=async function(e){
    e.preventDefault();var caption=document.querySelector("#caption").value;
    var file=document.querySelector("#photo").files[0];var photoData=null,contentType=null;
    if(file){var img=new Image();var reader=new FileReader();
      photoData=await new Promise(function(res,rej){reader.onload=function(){img.onload=function(){var c=document.createElement("canvas");var maxW=1000;var scale=Math.min(1,maxW/Math.max(img.width,img.height));c.width=img.width*scale;c.height=img.height*scale;var ctx=c.getContext("2d");ctx.drawImage(img,0,0,c.width,c.height);res(c.toDataURL("image/jpeg",0.7).split(",")[1])};img.onerror=rej;img.src=reader.result};reader.onerror=rej;reader.readAsDataURL(file)});
      contentType="image/jpeg"}
    try{var r=await fetch("/api/memory",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({day:String(day),caption:caption,photo:photoData})}),x=await r.json();if(!r.ok)throw Error(x.error||"上传失败");data.journal.unshift(x.entry);note("今天的回忆已收进旅记");renderJournal()}catch(err){note(err.message)}
  };
  document.querySelectorAll("[data-memory]").forEach(function(b){b.onclick=async function(){await post({action:"deleteMemory",id:b.dataset.memory});data.journal=data.journal.filter(function(x){return x.id!==b.dataset.memory});renderJournal()}})
}
function render(){({map:renderMap,trip:renderTrip,list:renderList,money:renderMoney,weather:renderWeather,explore:renderExplore,journal:renderJournal})[tab]()}
function openGuide(){document.querySelector("#guide").classList.add("open")}
document.querySelector("#guideTop").onclick=openGuide;
document.querySelector("#closeGuide").onclick=function(){document.querySelector("#guide").classList.remove("open")};
document.querySelector("#guide").onclick=function(e){if(e.target.id==="guide")e.currentTarget.classList.remove("open")};
navs();
fetch("/api/data").then(function(r){return r.json()}).then(function(x){
  if(!x.error){
    data=x;
    if(data.settings.checklist_data){
      try{data.checklist=JSON.parse(data.settings.checklist_data)}catch(e){data.checklist=JSON.parse(JSON.stringify(DEFAULT_PACK))}
    }else{
      data.checklist=JSON.parse(JSON.stringify(DEFAULT_PACK));
      saveChecklist();
    }
  }
}).finally(function(){render()});
</script></body></html>`;

async function ensureSchema(env) {
  await env.DB.batch([
    env.DB.prepare("CREATE TABLE IF NOT EXISTS expenses (id TEXT PRIMARY KEY, day INTEGER NOT NULL, category TEXT NOT NULL, amount REAL NOT NULL, note TEXT NOT NULL DEFAULT '', created_at INTEGER NOT NULL)"),
    env.DB.prepare("CREATE TABLE IF NOT EXISTS checklist (id TEXT PRIMARY KEY, checked INTEGER NOT NULL DEFAULT 0, updated_at INTEGER NOT NULL)"),
    env.DB.prepare("CREATE TABLE IF NOT EXISTS quests (id TEXT PRIMARY KEY, completed INTEGER NOT NULL DEFAULT 0, updated_at INTEGER NOT NULL)"),
    env.DB.prepare("CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT NOT NULL, updated_at INTEGER NOT NULL)"),
    env.DB.prepare("CREATE TABLE IF NOT EXISTS memories (id TEXT PRIMARY KEY, day INTEGER NOT NULL, caption TEXT NOT NULL DEFAULT '', photo_data TEXT, content_type TEXT, created_at INTEGER NOT NULL)")
  ]);
}
const json = (value, status=200) => new Response(JSON.stringify(value), {status, headers:{"content-type":"application/json; charset=utf-8"}});

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/") return new Response(page, {headers:{"content-type":"text/html; charset=utf-8"}});
    await ensureSchema(env);
    if (url.pathname === "/api/data" && request.method === "GET") {
      const [e,c,q,s,m] = await env.DB.batch([
        env.DB.prepare("SELECT id,day,category,amount,note,created_at AS createdAt FROM expenses ORDER BY created_at DESC"),
        env.DB.prepare("SELECT id,checked FROM checklist"),
        env.DB.prepare("SELECT id,completed FROM quests"),
        env.DB.prepare("SELECT key,value FROM settings"),
        env.DB.prepare("SELECT id,day,caption,photo_data AS photoData,content_type AS contentType,created_at AS createdAt FROM memories ORDER BY created_at DESC")
      ]);
      return json({expenses:e.results,checklist:Object.fromEntries(c.results.map(x=>[x.id,!!x.checked])),quests:Object.fromEntries(q.results.map(x=>[x.id,!!x.completed])),settings:Object.fromEntries(s.results.map(x=>[x.key,x.value])),journal:m.results.map(x=>({...x,photoUrl:x.photoData?"/media?id="+encodeURIComponent(x.id):null}))});
    }
    if (url.pathname === "/api/action" && request.method === "POST") {
      const b = await request.json(), now = Date.now();
      if (b.action === "check") await env.DB.prepare("INSERT INTO checklist(id,checked,updated_at) VALUES(?,?,?) ON CONFLICT(id) DO UPDATE SET checked=excluded.checked,updated_at=excluded.updated_at").bind(b.id,b.checked?1:0,now).run();
      else if (b.action === "quest") await env.DB.prepare("INSERT INTO quests(id,completed,updated_at) VALUES(?,?,?) ON CONFLICT(id) DO UPDATE SET completed=excluded.completed,updated_at=excluded.updated_at").bind(b.id,b.completed?1:0,now).run();
      else if (b.action === "setting") await env.DB.prepare("INSERT INTO settings(key,value,updated_at) VALUES(?,?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value,updated_at=excluded.updated_at").bind(b.key,b.value,now).run();
      else if (b.action === "saveChecklist") await env.DB.prepare("INSERT INTO settings(key,value,updated_at) VALUES(?,?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value,updated_at=excluded.updated_at").bind("checklist_data",JSON.stringify(b.data),now).run();
      else if (b.action === "addExpense") {
        const amount=Number(b.amount),day=Number(b.day); if(!Number.isFinite(amount)||amount<=0||day<1||day>6)return json({error:"请填写有效金额"},400);
        const row={id:crypto.randomUUID(),day,category:String(b.category||"其他"),amount:Math.round(amount*100)/100,note:String(b.note||""),createdAt:now};
        await env.DB.prepare("INSERT INTO expenses(id,day,category,amount,note,created_at) VALUES(?,?,?,?,?,?)").bind(row.id,row.day,row.category,row.amount,row.note,row.createdAt).run(); return json({expense:row},201);
      } else if (b.action === "deleteExpense") await env.DB.prepare("DELETE FROM expenses WHERE id=?").bind(b.id).run();
      else if (b.action === "deleteMemory") await env.DB.prepare("DELETE FROM memories WHERE id=?").bind(b.id).run();
      else return json({error:"不支持的操作"},400);
      return json({ok:true});
    }
    if (url.pathname === "/api/memory" && request.method === "POST") {
      const b=await request.json(),day=Number(b.day),caption=String(b.caption||"").trim(),photo=b.photo?String(b.photo):null;
      if(day<1||day>6)return json({error:"请选择正确日期"},400);if(!photo&&!caption)return json({error:"写一句话或添加一张照片吧"},400);
      const id=crypto.randomUUID(),now=Date.now(),type=photo?"image/jpeg":null;
      await env.DB.prepare("INSERT INTO memories(id,day,caption,photo_data,content_type,created_at) VALUES(?,?,?,?,?,?)").bind(id,day,caption,photo,type,now).run();
      return json({entry:{id,day,caption,photoUrl:photo?"/media?id="+encodeURIComponent(id):null,createdAt:now}},201);
    }
    if (url.pathname === "/media" && request.method === "GET") {const id=url.searchParams.get("id");if(!id)return new Response("Bad request",{status:400});const row=await env.DB.prepare("SELECT photo_data,content_type FROM memories WHERE id=?").bind(id).first();if(!row||!row.photo_data)return new Response("Not found",{status:404});const bin=atob(row.photo_data);const bytes=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);const h=new Headers();h.set("content-type",row.content_type||"image/jpeg");h.set("cache-control","public,max-age=3600");return new Response(bytes,{headers:h})}
    return new Response("Not found",{status:404});
  }
};
