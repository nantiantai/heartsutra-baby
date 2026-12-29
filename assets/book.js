(function(){
const X = window.xjBook; if (!X) return;
let D = X.D; const PGT = [[-1,5,0],[-1,16,29],[-1,31,0],[-1,43,57],[-1,61,0],[-1,73,21],[-1,87,80],[-1,107,0],[-1,123,15],[-1,134,0],[-1,154,12],[-1,173,28],[-1,185,0],[-1,197,5],[-1,207,80],[-1,220,0],[-1,235,0],[-1,248,39],[1,0,0],[1,15,71],[1,27,7],[1,33,0],[1,49,20],[1,68,4],[2,0,0],[2,22,0],[2,23,0],[2,36,0],[3,1,0],[3,18,6],[3,29,0],[3,44,30],[3,62,11],[3,83,-1],[3,99,-1],[3,108,0],[3,136,64],[3,149,110],[3,166,20],[3,188,12],[3,203,81],[3,217,0],[3,234,39],[3,254,39],[3,270,72],[3,292,29],[3,308,0],[3,330,0],[3,351,0],[3,367,0],[4,0,0],[4,18,40],[4,37,31],[4,47,39],[4,63,0],[5,0,0],[5,13,7],[5,33,123],[5,47,5],[5,70,13],[5,86,10],[5,106,13],[5,122,42],[6,14,10],[6,34,80],[7,14,5],[7,33,0],[7,53,60],[7,69,0],[7,90,48],[7,109,39],[7,130,10],[7,153,4],[7,174,5],[7,186,1],[8,8,0],[8,25,63],[8,34,0],[8,53,12],[8,71,0],[9,3,0],[9,25,7],[9,48,5],[9,62,39],[9,86,21],[9,103,4],[9,124,39],[9,149,19],[10,5,19],[10,30,5],[10,57,10],[10,73,0],[10,93,0],[10,114,55],[10,133,33],[10,153,28],[10,165,7],[10,190,19],[10,205,27],[10,227,24],[10,240,-1],[11,14,7],[11,30,7],[11,56,4],[11,75,71],[11,96,65],[11,114,14],[11,141,31],[11,160,10],[11,177,40],[11,199,10],[11,238,0],[11,260,28],[11,277,0],[11,294,-1],[12,0,0],[12,16,0],[12,36,0],[12,59,29],[12,79,16],[12,96,81],[12,115,1],[12,129,36],[12,148,7],[12,165,28],[12,184,27],[12,198,29],[13,14,14],[13,30,13],[13,50,14],[13,75,0],[14,14,5],[14,32,26],[14,50,10],[14,69,0],[14,93,10],[14,119,3],[14,134,39],[14,155,7],[14,178,0],[14,198,0],[14,218,21],[15,1,0],[15,30,6],[15,49,0],[15,70,1],[15,87,0],[15,106,0],[15,126,7],[16,2,0],[16,24,8],[16,44,10],[16,59,7],[16,77,44],[16,97,11],[16,122,12],[17,0,0],[17,18,2],[17,38,1],[18,16,0],[18,34,0],[18,53,39],[18,70,0],[18,82,48],[18,110,10],[19,2,13],[19,22,13],[19,45,8],[19,61,24],[19,84,44],[19,102,9],[19,120,0],[19,138,6],[19,151,0],[19,166,21],[19,184,24],[19,196,32],[19,208,81],[19,223,6],[19,237,-1],[19,238,0],[20,8,33],[20,30,18],[20,53,0],[20,73,0],[20,96,0],[20,118,24],[20,142,3],[20,161,6],[20,165,0],[20,169,22],[21,0,0],[22,0,0],[22,8,1],[22,18,69],[23,0,0],[23,10,0],[23,23,60]], TOC = [["卷首",1,-1,0,"",0,0],["封面",2,-1,0,"",0,0],["書名頁",2,-1,1,"",0,0],["釋斌宗大師德相",2,-1,2,"",0,0],["上開下心老和尚德相",2,-1,3,"",0,0],["偈：境無好壞因心有",2,-1,4,"",0,0],["斌宗大師略傳",1,-1,5,"",1,18],["前言",2,-1,5,"",1,1],["家世環境",2,-1,9,"",1,2],["出家因緣",2,-1,20,"",2,3],["結茅汴峰",2,-1,33,"",3,4],["內渡求法",2,-1,45,"",4,4],["遊山參拜",2,-1,58,"",4,5],["受俱足戒",2,-1,63,"",5,5],["續遊名山",2,-1,67,"",5,6],["朝禮九華山",2,-1,76,"",6,7],["觀宗參學",2,-1,92,"",7,7],["天臺得法",2,-1,107,"",8,8],["離山歸臺",2,-1,113,"",8,9],["被禁基津",2,-1,131,"",9,11],["觀音感應",2,-1,157,"",11,12],["東渡遊日",2,-1,185,"",13,13],["弘法利生",2,-1,190,"",13,14],["創建法源",2,-1,202,"",14,15],["獅山避難",2,-1,211,"",15,16],["大施法雨",2,-1,221,"",16,16],["閉般若關",2,-1,235,"",17,17],["再轉法輪",2,-1,239,"",17,18],["果滿示寂",2,-1,249,"",18,18],["斌宗和尚塔銘",1,1,0,"",19,21],["出家與內渡求法",2,1,0,"",19,20],["創建法源寺",2,1,17,"",20,21],["銘曰",2,1,32,"",21,21],["序",1,1,33,"",22,24],["《心經》普遍人間",2,1,33,"",22,22],["誦經容易解經難",2,1,47,"",22,23],["斌宗老法師的白話註解",2,1,66,"",23,24],["《心經》全文",1,2,0,"",25,25],["總科分判表",1,2,22,"",26,26],["前言",1,2,24,"",27,28],["正釋：分做三階段來講",1,2,47,"",28,28],["般若波羅密多心經",1,3,1,"甲初：經題（分二）",29,50],["一、般若：尊重不翻",2,3,1,"",29,30],["四例翻經",2,3,28,"",30,30,-1],["五種不翻",2,3,28,"",30,30,-2],["般若的意義",2,3,29,"",31,31],["實相般若",2,3,42,"",31,32],["觀照般若",2,3,50,"",32,32],["文字般若",2,3,52,"",32,33],["三般若與聞思修三慧",2,3,63,"",33,33],["方便般若",2,3,83,"",33,34],["約三德、三因佛性會通",2,3,84,"",34,35],["般若有共、不共二類",2,3,100,"",35,35],["八部般若",2,3,106,"",35,36],["天台宗的三智",2,3,117,"",36,36],["唯識宗的四智",2,3,134,"",36,37],["轉識成智",2,3,144,"",37,38],["到底般若是什麼",2,3,153,"",38,39],["二、波羅密多：到彼岸",2,3,174,"",39,40],["般若與波羅密多合攏來講",2,3,203,"",40,41],["六度能度六蔽",2,3,209,"",41,41],["六度中單明般若的理由",2,3,217,"",42,43],["「多」字是語尾詞",2,3,236,"",43,43],["三、心有多種",2,3,242,"",43,44],["真如心",2,3,255,"",44,45],["萬法唯心所現",2,3,283,"",45,45],["六即判釋此心",2,3,291,"",45,46],["六百卷《大般若》的中心",2,3,300,"",46,47],["四、經：契理契機",2,3,316,"",47,48],["貫、攝、常、法四義",2,3,331,"",48,49],["三藏：經藏、律藏、論藏",2,3,352,"",49,49],["八字總合起來講",2,3,361,"",49,50],["經題八字，義有四對",2,3,374,"",50,50],["唐三藏法師玄奘譯",1,4,0,"甲二：譯人",51,55],["講述譯人的必要",2,4,0,"",51,51],["三藏法師",2,4,8,"",51,52],["玄奘法師西遊求法",2,4,31,"",52,53],["曲女城大會",2,4,41,"",53,54],["玄奘法師回國譯經",2,4,48,"",54,54],["本經先後共有八譯",2,4,55,"",54,55],["正文：序、正宗、流通三分",1,5,0,"甲三：正文（分二）",56,57],["觀自在菩薩",1,5,20,"丁初：明能觀人",57,63],["觀自在就是觀世音菩薩",2,5,20,"",57,57],["因中自利與果上利他",2,5,33,"",57,59],["觀自在聖號的建立",2,5,61,"",59,60],["空觀、假觀、中觀",2,5,72,"",60,60],["自在亦有三種",2,5,82,"",60,61],["菩薩：覺有情",2,5,99,"",61,63],["行深般若波羅密多時",1,6,0,"丁二：明所修行",63,65],["行淺般若與行深般若",2,6,0,"",63,64],["三觀屬因，三智屬果",2,6,18,"",64,64],["時指工夫得力之時",2,6,26,"",64,65],["預釋：約二義明般若空義",1,7,0,"",65,66],["照見五蘊皆空",1,7,30,"丁三：明所觀境",66,75],["照是觀照，見即徹見",2,7,30,"",66,67],["何謂五蘊",2,7,38,"",67,67],["色蘊",2,7,51,"",67,68],["受想行識四蘊",2,7,58,"",68,69],["五蘊屬生理、心理",2,7,71,"",69,69],["五蘊為什麼皆空",2,7,89,"",69,70],["四大和合，虛妄不實",2,7,93,"",70,70],["五蘊幻妄不實的譬喻",2,7,109,"",70,71],["空的意義在破我執",2,7,124,"",71,72],["是空相，還是空性",2,7,144,"",72,73],["五蘊無自性故說空",2,7,158,"",73,74],["般若如鑰匙的譬喻",2,7,182,"",74,75],["五蘊表",2,7,188,"",75,75,-1],["度一切苦厄",1,8,0,"丁四：明所得益",75,80],["苦是苦惱，厄是災厄",2,8,0,"",75,76],["分段、變易二種生死苦",2,8,9,"",76,76],["三苦：苦苦、壞苦、行苦",2,8,13,"",76,77],["八苦",2,8,32,"",77,78],["病源在不能照見蘊空",2,8,40,"",78,79],["見思、塵沙、無明三惑",2,8,54,"",79,80],["五蘊如水底月影",2,8,72,"",80,80],["色不異空，空不異色",1,9,3,"丁初：遣執",81,88],["舍利子是本經的當機",2,9,3,"",81,81],["釋色不異空等四句",2,9,17,"",81,82],["何謂緣起性空",2,9,33,"",82,83],["約真如緣起申明",2,9,53,"",83,84],["「不異」除執，「即是」進取",2,9,73,"",84,85],["約三觀發揮",2,9,90,"",85,86],["破我執、法執、二邊之執",2,9,120,"",86,86],["依金製器的譬喻",2,9,124,"",86,87],["取波水喻色空",2,9,130,"",87,87],["色即物質，空指精神",2,9,143,"",87,88],["受想行識，亦復如是",2,9,156,"",88,88],["是諸法空相",1,10,0,"丁二：顯性",88,91],["空相就是真空實相",2,10,0,"",88,89],["妄見生滅、垢淨、增減",2,10,27,"",89,90],["電球、日光、掘地的比喻",2,10,35,"",90,91],["是故空中無色",1,10,60,"己初：破五蘊",91,92],["破相文共有三科",2,10,60,"",91,91],["空中謂真空實相之中",2,10,73,"",92,92],["無眼、耳、鼻、舌、身、意",1,10,82,"己二：破十二入",92,96],["何謂十二入",2,10,82,"",92,92],["六根的作用",2,10,91,"",92,93],["扶塵根與淨色根",2,10,104,"",93,94],["六塵亦名六境",2,10,118,"",94,95],["法境亦名法塵",2,10,144,"",95,95],["「無」字有兩種說法",2,10,151,"",95,96],["十二入表",2,10,161,"",96,96,-1],["無眼界，乃至無意識界",1,10,162,"己三：破十八界",96,101],["何謂十八界",2,10,162,"",96,97],["界含作用、保持二義",2,10,182,"",97,98],["六識的作用",2,10,191,"",98,99],["根塵識相依為命",2,10,207,"",99,99],["根塵脫粘，識無所寄",2,10,221,"",99,100],["真空實相本無虛妄之法",2,10,230,"",100,100],["十八界表",2,10,240,"",101,101,-1],["無無明，亦無無明盡",1,11,0,"己初：破緣覺十二因緣法",101,115],["何謂十二因緣",2,11,0,"",101,101],["緣覺與獨覺",2,11,10,"",101,103],["流轉門與還滅門",2,11,31,"",103,103],["無明",2,11,43,"",103,104],["行、識、名色",2,11,61,"",104,105],["六入、觸、受、愛",2,11,81,"",105,106],["取、有、生、老死",2,11,98,"",106,107],["十二因緣總說",2,11,119,"",107,108],["《雜集論》的十二因緣",2,11,142,"",108,109],["惑業苦三道與因果律",2,11,164,"",109,110],["生死的根源：無明",2,11,194,"",110,111],["斷無明為下手功夫",2,11,238,"",112,113],["空流轉、還滅十二因緣",2,11,261,"",113,114],["十二因緣就是四諦",2,11,281,"",114,114],["三世十二因緣表",2,11,294,"",115,115,-1],["無苦、集、滅、道",1,12,0,"己二：破聲聞四諦法",116,127],["四諦為聲聞所修之法",2,12,0,"",116,116],["苦諦",2,12,16,"",117,117],["集諦",2,12,31,"",117,118],["滅諦與道諦",2,12,37,"",118,119],["世間因果與出世間因果",2,12,60,"",119,120],["「諦」是什麼意思",2,12,84,"",120,121],["三轉法輪",2,12,98,"",121,121],["聲聞四果",2,12,111,"",121,122],["小乘與大乘之分",2,12,120,"",122,123],["怎樣叫做無苦集滅道",2,12,134,"",123,123],["四諦為佛教的根本思想",2,12,147,"",123,124],["四諦各具三諦理性",2,12,150,"",124,125],["七種真如",2,12,171,"",125,125],["四種四諦",2,12,179,"",125,126],["四弘誓願依準於四諦",2,12,187,"",126,127],["四諦表",2,12,198,"",127,127,-1],["無智亦無得",1,13,0,"戊三：破權教菩薩法相",127,131],["能觀智所證理皆不可得",2,13,0,"",127,128],["不著所修，不取所證",2,13,16,"",128,128],["權教菩薩與實教菩薩",2,13,25,"",128,129],["無智即是真智",2,13,32,"",129,129],["《楞嚴經》破相一文",2,13,42,"",129,130],["染淨雙亡，凡聖情盡",2,13,54,"",130,130],["人空、法空、俱空",2,13,67,"",130,131],["以無所得故",1,14,0,"戊初：明菩薩得斷果",131,134],["承上起下之詞",2,14,0,"",131,132],["能得、所得、本具三義",2,14,19,"",132,133],["無所得即是真得",2,14,37,"",133,134],["心無罣礙",1,14,51,"戊初：明菩薩得斷果",134,135],["何謂罣礙",2,14,51,"",134,134],["恐怖的發生",2,14,60,"",134,135],["遠離顛倒夢想",1,14,74,"戊初：明菩薩得斷果",135,137],["何謂顛倒",2,14,74,"",135,135],["常、樂、我、淨四倒",2,14,86,"",135,136],["四念處對治四倒",2,14,100,"",136,136],["人生如夢",2,14,105,"",136,137],["究竟涅槃",1,14,126,"戊初：明菩薩得斷果",137,142],["有餘涅槃與無餘涅槃",2,14,126,"",137,138],["小乘和大乘涅槃的分野",2,14,137,"",138,139],["二乘、菩薩、佛所證涅槃",2,14,156,"",139,139],["性淨涅槃與無住涅槃",2,14,168,"",139,140],["涅槃譯為圓寂",2,14,179,"",140,141],["究竟乃至極之謂",2,14,208,"",141,141],["不能說死即是涅槃",2,14,214,"",141,142],["從無所得至究竟涅槃",2,14,223,"",142,142],["三世諸佛",1,15,1,"戊二：明諸佛得智果",143,149],["佛陀譯為覺者",2,15,1,"",143,143],["佛陀到底覺些什麼",2,15,21,"",143,144],["自覺、覺他、覺滿",2,15,38,"",144,145],["佛性人人本具",2,15,63,"",145,145],["二乘、菩薩不能稱佛陀",2,15,67,"",145,146],["無上正等正覺",2,15,75,"",146,147],["三世必具十方",2,15,95,"",147,147],["不有不空的中道義",2,15,106,"",148,148],["一心三觀，一境三諦",2,15,125,"",148,149],["狂妄自欺，空談闊論",2,15,139,"",149,149],["故知般若波羅密多",1,16,2,"丙初：出名嘆益",150,153],["顯說般若與密說般若",2,16,2,"",150,151],["特出四種咒名以結嘆",2,16,30,"",151,152],["能除一切苦",2,16,49,"",152,152],["真實不虛，有兩種解釋",2,16,56,"",152,153],["即說咒曰：揭諦揭諦",1,16,71,"丙二：正說咒語",153,156],["至心念誦，自然獲益",2,16,71,"",153,154],["總持、真言、密語",2,16,80,"",154,154],["揭諦，華言去也、度也",2,16,93,"",154,155],["菩提娑婆訶",2,16,99,"",155,155],["一心持誦，勿起思惟",2,16,118,"",155,156],["破心執，除心障",2,16,125,"",156,156],["結論",1,17,0,"",157,159],["佛陀設教度生的方案",2,17,0,"",157,157],["全經的綱要",2,17,12,"",157,159],["本經五重玄義",1,18,0,"",159,165],["講經須先解釋經題",2,18,0,"",159,159],["七番共解",2,18,11,"",159,161],["五重各釋",2,18,36,"",161,161],["初、釋名：七種立名",2,18,50,"",161,163],["本經以法喻立名",2,18,73,"",163,163],["二、顯體：第一義空",2,18,78,"",163,164],["三、明宗：觀照般若",2,18,95,"",164,165],["四、論用：破妄除障",2,18,114,"",165,165],["五、判教",1,19,1,"五時八教",165,181],["判別一經所屬之教相",2,19,1,"",165,166],["智者大師的五時八教",2,19,6,"",166,166],["華嚴時",2,19,21,"",166,167],["阿含時",2,19,26,"",167,167],["方等時",2,19,40,"",167,168],["般若時",2,19,50,"",168,168],["法華涅槃時",2,19,57,"",168,169],["涅槃追說、追泯四教",2,19,65,"",169,170],["通五時：隨時應機施教",2,19,88,"",170,171],["五時五味的譬喻",2,19,105,"",171,171],["頓、漸、秘密、不定四教",2,19,114,"",171,173],["同聽異聞的明證",2,19,145,"",173,173],["約教、行、部三義釋之",2,19,150,"",173,175],["藏教",2,19,172,"",175,175],["通教",2,19,179,"",175,175],["別教",2,19,183,"",175,176],["圓教",2,19,195,"",176,177],["五時中何時攝何教",2,19,206,"",177,179],["五時八教為天台的判法",2,19,231,"",179,179],["五時八教圖",2,19,237,"",180,180,-1],["本經屬於何時何教",2,19,238,"",181,181],["附註",1,20,0,"",181,191],["註一：轉五蘊成五分法身",2,20,0,"",181,182],["註二：轉五蘊成三德",2,20,26,"",182,183],["註三：二種生死",2,20,43,"",183,184],["註四：見思惑",2,20,69,"",184,185],["五利使：身見、邊見等",2,20,96,"",186,187],["五鈍使：貪瞋癡慢疑",2,20,126,"",187,188],["見惑八十八使",2,20,155,"",188,189],["思惑八十一品",2,20,165,"",190,191],["註五：五味的譬喻",2,20,173,"",191,191],["三觀妙用與義理分齊",1,21,0,"",192,192],["自跋",1,22,0,"",193,195],["本書問世的始末因緣",2,22,0,"",193,194],["變更現代文體",2,22,10,"",194,195],["病患中寫出來的講義",2,22,19,"",195,195],["開心法師生平簡介",1,23,0,"",196,198],["頓時明心見性",2,23,0,"",196,196],["建立正法道場",2,23,6,"",196,196],["弘揚《心經》四十三年",2,23,10,"",197,198],["留給弟子的心經講演錄音",2,23,24,"",198,198]], $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const IX = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';
let sh = null, back = null;
const close = () => { if (sh) { sh.remove(); sh = null; document.querySelectorAll('.jk.on,.jks.on').forEach(b => { if (!(op && b.matches('.jk') && b.dataset.x === String(op[0]))) b.classList.remove('on'); }); unlit(); if (back) { back.setAttribute('aria-expanded', String(!!(op && back.dataset.x === String(op[0])))); back.focus({ preventScroll: true }); } } };
const sheet = (ttl, sub, extra, body, from) => {
  close(); jzClose(); X.closeMenus(); back = from;
  sh = document.createElement('div'); sh.className = 'ys'; sh.setAttribute('role', 'dialog'); sh.setAttribute('aria-modal', 'true'); sh.setAttribute('aria-label', ttl);
  sh.innerHTML = `<div class="ys-bg"></div><div class="ys-pn"><div class="ys-hd"><h3>${esc(ttl)}${sub ? `<small>${esc(sub)}</small>` : ''}</h3><button type="button" class="ys-x" aria-label="關閉">${IX}</button></div>${extra}<div class="ys-bd">${body}</div></div>`;
  document.body.appendChild(sh); if (from) from.setAttribute('aria-expanded', 'true');
  sh.addEventListener('click', e => { if (e.target.closest('.ys-bg,.ys-x')) close(); });
  return sh;
};
addEventListener('keydown', e => { if (e.key === 'Escape') { close(); jzClose(); qaOff(true); } if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('.yz')) { e.preventDefault(); jz(e.target); } });
const DIR = { a38: '38', a46: '46', b46: '46', a70: '70', a71: '71', a77: '77' }, p2 = n => String(Math.max(0, n)).padStart(2, '0');
const tiles = (k, L, lab) => `<div class="yt">${lab ? `<span>${lab}</span>` : ''}${L.map(([v, s]) => `<a href="../${DIR[k]}/${p2(v)}.html#s=${s}" aria-label="第${v}卷">${v}</a>`).join('')}</div>`;
let IDX0 = {}; X.sync(() => { D = X.D; });
const atx = (x, f) => X.at(X.win().find(c => { const T = X.rec(c).D.tt; return T && x in T; }) || D.book, f);
const idx = () => {
  if (IDX0[D.book]) return IDX0[D.book];
  if (D._tp) { D.tp = JSON.parse(D._tp); D._tp = null; } else if (!D.tp) { const te = $('tpd'); D.tp = te ? JSON.parse(te.textContent) : {}; } const P = {}, mk = s => s.replace(/\ue000\d+\ue001/g, ''); let n = 0;
  D.blocks.forEach(b => { const L = b.segs || []; if (b.x != null && !(b.x in P)) P[b.x] = [n, 0, /^(tb|img|note)$/.test(b.t) ? $('tp' + b.x) : null]; (b.y || []).forEach(y => { P[y[1]] = [n + y[0], y[2] ? Math.max(0, mk(L[y[0]]).indexOf(mk(y[2]))) : 0, null]; }); n += L.length; });
  const PS = Object.keys(D.tp).map(Number).sort((a, b) => a - b), HD = [...new Set(X.rec(D.book).els.flatMap(e => [...e.querySelectorAll('.jk')]).map(b => +b.dataset.x))].sort((a, b) => a - b), ST = PS.filter(x => P[x]).map(x => [P[x][0] - (P[x][2] ? .5 : 0), String(x)]).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  return IDX0[D.book] = { P, PS, HD, ST };
};
const grp = x => { const { PS, HD } = idx(); let i = 0; HD.forEach((k, j) => { if (k <= x) i = j; }); const e = HD[i + 1] === undefined ? Infinity : HD[i + 1]; return PS.filter(k => k >= HD[i] && k < e); };
const tns = g => { const w = document.createTreeWalker(g, NodeFilter.SHOW_TEXT), T = []; let n; while ((n = w.nextNode())) if (n.data && !n.parentNode.closest('.jz,.jk')) T.push(n); return T; };
const part = x => {
  const { P, PS } = idx(), a = P[x], y = PS.find(k => k > x && P[k]), z = y === undefined ? [X.segs.length, 0] : P[y], o = []; if (!a) return o;
  for (let i = a[0]; i <= z[0] && i < X.segs.length; i++) { if (i === z[0] && !z[1]) break; if (X.segs[i].closest('h3')) continue; const p = i === a[0] ? a[1] : 0, q = i === z[0] ? z[1] : 1e9; let c = 0; for (const n of tns(X.segs[i])) { const u = Math.max(0, p - c), v = Math.min(n.length, q - c); if (v > u) o.push([n, u, v]); c += n.length; } }
  return o;
};
const tab = x => { const e = (idx().P[x] || [])[2]; if (!e) return null; for (let q = e.nextElementSibling; q && !q.matches('.para,.jl,h3'); q = q.nextElementSibling) if (q.matches('.tbw,.tw,.dx')) return q; return null; };
let lt = false, op = null;
const unlit = () => { if (!lt) return; lt = false; document.querySelectorAll('mark.jkq').forEach(m => { const p = m.parentNode; while (m.firstChild) p.insertBefore(m.firstChild, m); m.remove(); p.normalize(); }); document.querySelectorAll('.jkt').forEach(e => e.classList.remove('jkt')); };
const lit = x => {
  unlit(); const L = part(x), q = tab(x); lt = true;
  if (q) q.classList.add('jkt'); else if (!L.length) { const g = X.segs[(idx().P[x] || [])[0]]; if (g && g.closest('h3')) g.closest('h3').classList.add('jkt'); }
  for (const [n, a, b] of L) { let m = n; if (a) m = m.splitText(a); if (b - a < m.length) m.splitText(b - a); const k = document.createElement('mark'); k.className = 'jkq'; m.replaceWith(k); k.appendChild(m); }
};
let jv = null, ju = 0;
const jspot = x => { if (tab(x)) return [idx().P[x][2]]; for (const [n, a, b] of part(x)) { const m = /[\u3400-\u9fff]/.exec(n.data.slice(a, b)); if (m) return [n, a + m.index]; } return null; };
const jput = () => { if (op) atx(op[0], jput0); };
const jput0 = () => {
  if (!op) return; const B = $('body'), s = getComputedStyle(B), f = parseFloat(s.fontSize) || 20, lh = (parseFloat(s.lineHeight) || f * 1.95) / f;
  const c = document.createElement('canvas').getContext('2d'); c.font = `${f}px ${s.fontFamily}`; const m = c.measureText('國'); ju = m.fontBoundingBoxAscent ? Math.max(-.1, Math.min(.5, (m.fontBoundingBoxAscent - m.actualBoundingBoxAscent) / f - .05)) : 0;
  const gp = lh - (m.actualBoundingBoxAscent + m.actualBoundingBoxDescent || f * .95) / f - .11, h = f * Math.max(.32, Math.min(gp, lh < 1.95 ? .66 - (1.95 - lh) * .467 : .66 + (lh - 1.95) * .38)), W = op.map(jspot), b = B.getBoundingClientRect(), R = W.map(w => { if (!w) return null; if (w.length < 2) { const r = w[0].getBoundingClientRect(); return [r.left - b.left + h * .5, r.bottom - b.top - f * .1]; } const g = document.createRange(); g.setStart(w[0], w[1]); g.setEnd(w[0], w[1] + 1); const L = [...g.getClientRects()].filter(r => r.width > 1), r = L[L.length - 1]; return r ? [r.left - b.left + Math.min(r.width, f * 1.3) / 2, r.top - b.top + ju * parseFloat(getComputedStyle(w[0].parentNode).fontSize)] : null; });
  if (!jv || !jv.isConnected) { jv = document.createElement('div'); jv.className = 'jov'; B.appendChild(jv); }
  jv.style.setProperty('--sl', h.toFixed(1) + 'px'); jv.style.setProperty('--jf', f + 'px');
  jv.innerHTML = op.map((x, i) => R[i] ? `<button type="button" class="jks" data-x="${x}" aria-haspopup="dialog" aria-label="講解：${esc(D.tp[x].t)}" style="left:${R[i][0].toFixed(1)}px;top:${R[i][1].toFixed(1)}px"></button>` : '').join('');
};
X.after(on => { if (on) qaFit(); if (!op) return; if (on) jput(); else if (jv) jv.textContent = ''; });
if (window.ResizeObserver) new ResizeObserver(() => { if (op && !document.body.classList.contains('bk-on')) jput(); }).observe($('body'));
const setG = G => {
  unlit(); op = G; if (jv) { jv.remove(); jv = null; }
  document.querySelectorAll('#body .jk.on').forEach(b => { b.classList.remove('on'); b.setAttribute('aria-expanded', 'false'); });
  document.body.classList.toggle('jo', !!G);
  if (G) { jput(); document.querySelectorAll(`#body .jk[data-x="${G[0]}"]`).forEach(b => { b.classList.add('on'); b.setAttribute('aria-expanded', 'true'); }); }
  X.fresh();
};
const shown = () => { const sd = document.querySelector('.side').getBoundingClientRect(), t = sd.width > innerWidth * .8 ? sd.bottom : 0; return [...document.querySelectorAll('#body .jks')].some(b => { const r = b.getBoundingClientRect(); return r.width && r.left >= 0 && r.right <= innerWidth && r.bottom > t && r.top < innerHeight - 8; }); };
const tapG = (G, b, x) => {
  jzClose(); if (G.length < 2) return jk(G[0], b);
  const had = !!op && op[0] === G[0]; if (had && !x) return setG(null);
  if (!had) setG(G); if (!x) return;
  if (shown()) { if (had) setG(null); return; }
  if (!had) setG(null); jk(x, b);
};
const jk = (x, b) => {
  const t = D.tp[x], row = (n, h) => `<section class="yr"><h4>${n}</h4>${h}</section>`, no = s => `<p class="no">${s}</p>`, NO = '沒有單獨講這一段', YET = '講到這一段的卷還沒上線';
  sheet(t.t, `書上第 ${t.p} 頁`, '', [
    row('心經38卷', t.a38.length ? tiles('a38', t.a38) : no(NO)),
    row('心經46卷', t.a46.length || t.b46.length ? (t.a46.length ? tiles('a46', t.a46) : '') + (t.b46.length ? tiles('b46', t.b46, '承上起下') : '') : no(NO)),
    row('心經70問答', t.a70.length ? tiles('a70', t.a70) : no(t.n70 ? '從「觀自在菩薩」開始講' : NO)),
    row('心經71卷', t.a71.length ? tiles('a71', t.a71) : no(t.n71 ? YET : NO)),
    row('心經77卷', t.a77.length ? tiles('a77', t.a77) : no(t.n77 ? YET : NO))
  ].join(''), b);
  if (b.matches('.jk,.jks')) b.classList.add('on'); lit(+x);
  sh.addEventListener('click', e => { if (e.target.closest('.yt a')) try { sessionStorage.setItem('xj-jo', op ? D.book + ':' + op[0] : ''); } catch (x) {} });
};
const jp = document.createElement('div'); jp.className = 'jzp'; jp.hidden = true; document.body.appendChild(jp);
let jb = null;
let jzT = 0;
new MutationObserver(() => { if (!jp.hidden) { clearTimeout(jzT); jzPut(); jzT = setTimeout(jzPut, 500); } }).observe(document.documentElement, { attributes: true, attributeFilter: ['style'] });
addEventListener('resize', () => { if (!jp.hidden) { clearTimeout(jzT); jzT = setTimeout(jzPut, 300); } });
function jzClose() { if (jp.hidden) return; jp.hidden = true; document.querySelectorAll('mark.jzq').forEach(m => { const p = m.parentNode; while (m.firstChild) p.insertBefore(m.firstChild, m); m.remove(); p.normalize(); }); jb = null; }
const quote = (b, q) => { if (q && q.includes('……')) { q.split('……').filter(Boolean).reverse().forEach(x => quote1(b, x)); if (document.querySelector('mark.jzq')) return; } quote1(b, q); };
const quote1 = (b, q) => {
  const par = b.closest('p'); if (!par || !q) return;
  const w = document.createTreeWalker(par, NodeFilter.SHOW_TEXT), ns = []; let n, off = 0, end = -1;
  while ((n = w.nextNode())) { if (n.parentNode.closest('.jk,.jz')) { if (n.parentNode === b) end = off; continue; } ns.push([n, off]); off += n.length; }
  const all = ns.map(x => x[0].data).join(''); if (end < 0) end = all.length;
  let a = all.lastIndexOf(q, end); if (a < 0) { const c = q.replace(/^[「『]|[」』。]+$/g, ''); a = all.lastIndexOf(c, end); if (a < 0) return; q = c; }
  const z = a + q.length;
  for (const [t, s] of ns) { const i = Math.max(a, s) - s, j = Math.min(z, s + t.length) - s; if (i >= j || j <= 0 || i >= t.length) continue; let m = t; if (i) m = m.splitText(i); if (j - i < m.length) m.splitText(j - i); const k = document.createElement('mark'); k.className = 'jzq'; m.replaceWith(k); k.appendChild(m); }
};
const yq = y => {
  const o = [];
  for (let i = y[2]; i <= y[0]; i++) { const p = i === y[2] ? y[3] : 0, q = i === y[0] ? y[1] + 1 : 1e9; let c = 0; for (const n of tns(X.segs[i])) { const u = Math.max(0, p - c), v = Math.min(n.length, q - c); if (v > u) o.push([n, u, v]); c += n.length; } }
  for (const [n, a, b] of o) { let m = n; if (a) m = m.splitText(a); if (b - a < m.length) m.splitText(b - a); const k = document.createElement('mark'); k.className = 'jzq'; m.replaceWith(k); k.appendChild(m); }
};
const jz = b => {
  if (jb === b) return jzClose(); jzClose(); X.closeMenus();
  const y = b.dataset.y && D.yz[b.dataset.y], o = y ? { o: `出處：${esc(y[5])}，引自CBETA線上閱讀`, u: y[4] } : D.jz[b.dataset.j]; if (!o) return; jb = b; if (y) yq(y); else quote(b, o.q);
  jp.innerHTML = `<div class="s"><p>${o.u ? o.o.replace('CBETA線上閱讀', `<a href="${esc(o.u)}" target="_blank" rel="noopener">CBETA線上閱讀\u00a0↗</a>`) : o.o}</p></div><button type="button" class="ys-x" aria-label="關閉">${IX}</button>`;
  jp.hidden = false; jzPut();
};
const jzPut = () => {
  if (!jb) return;
  jp.classList.toggle('big', (jp.clientWidth - 70) / parseFloat(getComputedStyle(jp.querySelector('p')).fontSize) < 9);
  const r = jb.getBoundingClientRect(), sd = document.querySelector('.side'), sb = sd ? sd.getBoundingClientRect() : { bottom: 0, width: 0 }, ft = document.querySelector('.bk-ft'), fr = document.body.classList.contains('bk-on') && ft ? ft.getBoundingClientRect().top : innerHeight;
  const top = sb.width > innerWidth * .8 ? Math.max(0, sb.bottom) : 0, all = fr - top - 16, on = r.width && r.bottom > top && r.top < fr && r.right > 0 && r.left < innerWidth, low = on ? r.top > (top + fr) / 2 : jp.style.bottom === 'auto';
  jp.style.maxHeight = Math.round(Math.min(all, Math.max(all * .55, on ? (low ? r.top - top : fr - r.bottom) - 12 : 0))) + 'px';
  jp.style.top = low ? top + 8 + 'px' : 'auto'; jp.style.bottom = low ? 'auto' : innerHeight - fr + 8 + 'px';
};
document.addEventListener('click', e => {
  const t = e.target, b = t.closest && t.closest('.jk'), z = t.closest && t.closest('.jz,.yz'), y = t.closest && t.closest('.zy');
  if (y) { e.preventDefault(); e.stopPropagation(); const z = +y.href.slice(-1); X.get(20).then(P => { const h = P && zHd(P.D).find(r => r[1] === z); X.open(20, h ? h[0] : 0, 0, { st: { zy: z } }); }); return; }
  const w = t.closest && t.closest('.jks'), v = w && e.clientY && document.elementsFromPoint(e.clientX, e.clientY).find(n => n.matches('.yz') && e.clientY < n.getBoundingClientRect().bottom - parseFloat(getComputedStyle(n).paddingBottom)); if (v) { e.preventDefault(); e.stopPropagation(); return jz(v); } if (w) { e.preventDefault(); e.stopPropagation(); return jk(w.dataset.x, w); }
  if (b) { e.preventDefault(); e.stopPropagation(); return tapG(grp(+b.dataset.x), b); }
  const kh = t.closest && t.closest('.kh'); if (kh && jp.hidden && getSelection().isCollapsed) { e.preventDefault(); e.stopPropagation(); return kpGo(+kh.dataset.k, kh); }
  if (z) { e.preventDefault(); e.stopPropagation(); return jz(z); }
  if (!jp.hidden && !t.closest('#ffb,.ffm') && (t.closest('.jzp .ys-x') || !jp.contains(t))) { jzClose(); if (t.closest('.txt') && !t.closest('a,button')) { e.preventDefault(); e.stopPropagation(); } }
}, true);
const mkb = (id, lab, ic) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn'; b.id = id; b.innerHTML = ic; b.title = lab; b.setAttribute('aria-label', lab); b.setAttribute('aria-haspopup', 'dialog'); b.setAttribute('aria-expanded', 'false'); return b; };
const tb = mkb('ytoc', '目錄', '<span class="dt-t" aria-hidden="true">目錄</span>'), qb = mkb('yfind', '搜尋整本課文', '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 20.5 20.5"/></svg>');
tb.className = 'btn dt-b ly-b';
const kb = mkb('yjk', '講解', '<span class="lgi" aria-hidden="true"></span>'); kb.className = 'btn';
X.place(tb, kb, qb);
const bigC = () => { let b = D.book, m = 0; for (const c of X.win()) X.at(c, () => { let n = 0; for (const i of X.seen()) n += X.segs[i].textContent.length; if (n > m) { m = n; b = c; } }); return b; };
kb.onclick = e => {
  e.stopPropagation(); if (sh && back === kb) return close();
  X.use(bigC()); const x = here(); if (x === null) return X.toast('這一頁沒有對到的講解', 2500); tapG(grp(+x), kb, +x);
};
try { localStorage.setItem('xj-ys', p2(D.book)); } catch (e) {}
let jmp = null;
const mark = s => { jmp = null; setTimeout(() => { const v = X.seen(); let x = null; for (const r of idx().ST) { if (r[0] <= s) x = r[1]; if (r[0] === s) break; } if (x !== null && v.includes(s)) jmp = [v[0], x]; }, 450); };
try { const n = performance.getEntriesByType('navigation')[0], v = (sessionStorage.getItem('xj-jo') || '').split(':'); if (n && n.type === 'back_forward' && +v[0] === D.book && v[1]) setTimeout(() => setG(grp(+v[1])), 60); sessionStorage.removeItem('xj-jo'); } catch (e) {}
setTimeout(() => { new Image().src = '../img/shifu-s-' + ({ sepia: 'b', green: 'c', black: 'd', gray: 'd' }[document.documentElement.dataset.theme] || 'a') + '.webp'; }, 4000);
const here = () => {
  const { P, ST } = idx(); if (!ST.length) return null; const S = X.seen(), w = {}; let best = null; if (jmp && S[0] === jmp[0]) return jmp[1];
  const last = i => { let x = null; for (const r of ST) if (r[0] <= i) x = r[1]; else break; return x === null ? D.x0 != null ? String(D.x0) : ST[0][1] : x; };
  for (const i of S) { const x = last(i); w[x] = (w[x] || 0) + X.segs[i].textContent.length; }
  for (const x in P) if (P[x][2]) { const q = tab(x), c = q && q.getBoundingClientRect(); if (!c || !c.height || c.left >= innerWidth || c.right <= 0) continue; const f = Math.max(0, Math.min(innerHeight, c.bottom) - Math.max(0, c.top)) / c.height; if (f > .3) w[x] = (w[x] || 0) + f * q.textContent.trim().length + 1; }
  for (const x in w) if (best === null || w[x] > w[best]) best = x; return best;
};
window.xjHere = here;
const hs0 = /[#&]s=(\d+)/.exec(location.hash); if (hs0) setTimeout(() => mark(+hs0[1]), 400);
const link = (c, s) => c ? `${p2(c)}.html#s=${s}` : s;
const goto = (c, s) => { if (c === D.book) { close(); history.replaceState(null, '', '#s=' + s); X.go(s); mark(s); return true; } if (!c) return false; close(); X.open(c, s).then(ok => { if (ok) mark(s); }); return true; };
const pp = r => r[5] ? `第 ${r[5]}${r[6] > r[5] ? '–' + r[6] : ''} 頁` : r[1] === 1 ? '' : '卷首';
const pNow = () => {
  const h = X.here(); if (h) return h;
  const S = X.seen(), a = S.length ? S[0] : X.now(), t0 = X.top(), y = t0 + (innerHeight - t0) * .3; let p = 0;
  PGT.forEach(([c, i, o], k) => { if (c > D.book || c === D.book && i > a && !S.includes(i)) return; if (c === D.book && S.includes(i) && X.yAt(i, o) > y) return; p = k + 1; });
  return { c: D.book, i: -1, o: 0, p, j: -1 };
};
const toc = (y, from) => {
  const q0 = pNow(), p0 = q0.p, k = X.pt.at(q0), ttl = n => { const j = n === p0 ? k : lfP(n); return j >= 0 ? TOC[j][0] : ''; }, pn = n => n ? `第 ${n} 頁` : '卷首';
  sheet('《心經要釋》目錄', '', '<div class="yj"><div class="pj-v"><span class="pj-t"><b class="pj-n"></b><small class="pj-c"></small></span><button type="button" class="pj-go">跳過去</button></div><div class="pj-r"><button type="button" class="pj-m" aria-label="前一頁">−</button><input type="range" class="pj-s" min="0" max="198" step="1" aria-label="頁數"><button type="button" class="pj-p" aria-label="後一頁">＋</button></div></div>', `<div class="pj-l">${X.pt.H(k)}</div>`, from || tb);
  const kb2 = document.createElement('button'); kb2.type = 'button'; kb2.className = 'ys-k ys-kp'; kb2.innerHTML = '<i class="kmi" aria-hidden="true"></i>科判表'; sh.querySelector('.ys-x').before(kb2); sh.classList.add('yt2');
  const bd = sh.querySelector('.ys-bd'), c = bd.querySelector('[aria-current]'), yj = sh.querySelector('.yj'), q = s => yj.querySelector(s), rg = q('.pj-s'); let v = p0;
  kb2.onclick = e => { e.stopPropagation(); kpGo(Math.max(0, kpAt(D.book || 0, X.now())), null, bd.scrollTop); };
  if (y !== undefined) bd.scrollTop = y; else if (c) bd.scrollTop = Math.max(0, c.offsetTop - bd.offsetTop - bd.clientHeight * .4);
  bd.addEventListener('click', e => {
    const t = e.target.closest('button'); if (!t) return;
    if (t.dataset.g != null) { const op = t.getAttribute('aria-expanded') !== 'true', g = t.nextElementSibling, b = bd.offsetTop; if (op && !g.firstChild) g.innerHTML = X.pt.kids(+t.dataset.g, k); t.setAttribute('aria-expanded', op); g.hidden = !op; if (op && g.offsetTop + g.offsetHeight > b + bd.scrollTop + bd.clientHeight) bd.scrollTop = Math.min(t.offsetTop - b, g.offsetTop + g.offsetHeight - b - bd.clientHeight); return; }
    const n = +t.dataset.j, r = TOC[n]; if (!r) return; close(); X.jump(r[2], r[3], r[7] || 0, `已到${esc(r[0])}`, n, r[5]).then(ok => { if (ok && !r[7] && D.book === r[2]) mark(r[3]); });
  });
  const show = () => { rg.value = v; rg.setAttribute('aria-valuetext', pn(v)); rg.style.setProperty('--p', v / 198 * 100 + '%'); q('.pj-n').textContent = pn(v); q('.pj-c').textContent = ttl(v); q('.pj-go').disabled = v === p0; q('.pj-m').disabled = v <= 0; q('.pj-p').disabled = v >= 198; };
  const go = () => { if (v === p0) return; const [c, i, o] = v ? PGT[v - 1] : [-1, 0, 0]; close(); X.jump(c, i, o, `已到${v ? `書上第 ${v} 頁` : '卷首'}`, -1, v); };
  rg.addEventListener('input', () => { v = +rg.value; show(); }); rg.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); go(); } });
  yj.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.classList.contains('pj-go')) return go(); v = Math.max(0, Math.min(198, v + (t.classList.contains('pj-p') ? 1 : -1))); show(); });
  show();
};
tb.onclick = e => { e.stopPropagation(); if (sh && back === tb) return close(); toc(); };
const KP = [[1,"甲初：經題","般若波羅密多心經",3,0],[1,"甲二：譯人","唐三藏法師玄奘譯",4,0],[1,"甲三：正文（分二）","",5,0],[2,"乙初：顯說般若（分二）","",5,0],[3,"丙初：總示菩薩修證境界（分四）","",5,0],[4,"丁初：明能觀人","觀自在菩薩",5,22],[4,"丁二：明所修行","行深般若波羅密多時",6,0],[4,"丁三：明所觀境","照見五蘊皆空",7,0],[4,"丁四：明所得益","度一切苦厄。",8,0],[3,"丙二：詳明般若真空實義（分四）","",9,0],[4,"丁初：遣執","舍利子！色不異空，空不異色，色即是空，空即是色；受想行識，亦復如是。",9,1],[4,"丁二：顯性","舍利子！是諸法空相：不生不滅，不垢不淨，不增不減。",10,0],[4,"丁三：破妄（分三）","",10,60],[5,"戊初：破凡夫我相（分三）","",10,60],[6,"己初：對迷心重者破五蘊","是故空中無色，無受想行識。",10,62],[6,"己二：對迷色重者破十二入","無眼耳鼻舌身意；無色聲香味觸法。",10,82],[6,"己三：對心色並迷者破十八界","無眼界，乃至無意識界。",10,162],[5,"戊二：破二乘法相（分二）","",11,0],[6,"己初：破緣覺十二因緣法","無無明，亦無無明盡；乃至無老死，亦無老死盡。",11,1],[6,"己二：破聲聞四諦法","無苦集滅道。",12,0],[5,"戊三：破權教菩薩法相","無智，亦無得。",13,0],[4,"丁四：證果（分二）","",14,0],[5,"戊初：明菩薩得斷果","以無所得故！菩提薩埵，依般若波羅密多故，心無罣礙，無罣礙故，無有恐怖，遠離顛倒、夢想，究竟涅槃。",14,1],[5,"戊二：明諸佛得智果","三世諸佛，依般若波羅密多故，得阿耨多羅三藐三菩提！",15,0],[2,"乙二：密說般若（分二）","",16,0],[3,"丙初：出名嘆益","故知般若波羅密多，是大神咒，是大明咒，是無上咒，是無等等咒。能除一切苦！真實不虛！",16,1],[3,"丙二：正說咒語","故說般若波羅密多咒，即說咒曰：揭諦，揭諦，波羅揭諦，波羅僧揭諦，菩提娑婆訶！",16,71]];
const kpAt = (c, s) => { let i = -1, p = ''; KP.forEach((r, j) => { if (r[3] < c || r[3] === c && r[4] <= s) { const k = r[3] + ':' + r[4]; if (k !== p) i = j; p = k; } }); return i; };
const kpGo = (i, from, y) => {
  const up = new Set(); for (let j = i, l = KP[i][0]; j >= 0; j--) if (KP[j][0] < l) { up.add(j); l = KP[j][0]; }
  let h = '', d = 0;
  KP.forEach((r, j) => { while (d < r[0]) { h += '<ul>'; d++; } while (d > r[0]) { h += '</li></ul>'; d--; } if (j && KP[j - 1][0] >= r[0]) h += '</li>'; h += `<li${up.has(j) ? ' class="up"' : ''}><a href="${link(r[3], r[4])}" data-i="${j}"${j === i ? ' aria-current="true"' : ''}><b>${esc(r[1])}</b>${j === i ? '<em>您讀到這裡</em>' : ''}${r[2] ? `<span>${esc(r[2])}</span>` : ''}</a>`; });
  while (d) { h += '</li></ul>'; d--; }
  sheet('《心經》科判表', '總科分判表，書上第26頁', '', `<div class="km">${h}</div>`, null); back = from;
  if (y !== undefined) { const b = document.createElement('button'); b.type = 'button'; b.className = 'ys-k'; b.setAttribute('aria-label', '回到目錄'); b.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 5.5 8 12l6.5 6.5"/></svg>目錄'; b.onclick = e => { e.stopPropagation(); toc(y); }; sh.querySelector('.ys-x').before(b); sh.classList.add('ky'); }
  const bd = sh.querySelector('.ys-bd'), c = bd.querySelector('[aria-current]'); if (c) bd.scrollTop = Math.max(0, c.offsetTop - bd.offsetTop - bd.clientHeight * .38);
  bd.addEventListener('click', e => { const a = e.target.closest('a'); if (a && goto(KP[+a.dataset.i][3], KP[+a.dataset.i][4])) e.preventDefault(); });
};
X.part(P => P.els.flatMap(e => [...(e.matches('h3.sec') ? e.querySelectorAll(':scope>.seg') : e.querySelectorAll('h3.sec>.seg'))]).forEach(e => { const n = +e.dataset.i, i = KP.findIndex(r => r[3] === D.book && r[4] === n); if (i >= 0) { e.classList.add('kh'); e.dataset.k = i; e.setAttribute('role', 'button'); e.setAttribute('aria-haspopup', 'dialog'); const m = document.createElement('i'); m.className = 'kmi'; m.setAttribute('aria-hidden', 'true'); const q = e.querySelector('.ki'), l = q ? q.previousSibling : e.lastChild; if (l && l.nodeType === 1 && l.classList.contains('fx')) l.appendChild(m); else if (l && l.nodeType === 3 && l.length > 3) { const w = document.createElement('span'); w.className = 'fx'; w.appendChild(l.splitText(l.length - 2)); w.appendChild(m); e.insertBefore(w, q); } else e.insertBefore(m, q); } }));
X.part(P => { if (D.book > 2 && D.book < 17) P.els.flatMap(e => [...e.querySelectorAll('.tv .gn,.tv .lf')]).forEach(e => { const w = e.textContent.trim(), i = KP.findIndex(r => (r[1] === w || r[1].replace(/（分.）$/, '') === w) && Math.abs(kpAt(D.book, 1e4) - KP.indexOf(r)) < 14); if (/^[甲乙丙丁戊己][初二三四]：/.test(w) && i >= 0) { const s = document.createElement('span'); s.className = 'kh'; const w0 = e.closest('.tv').querySelector('.gn').textContent.trim(); s.dataset.k = KP.findIndex(r => r[1] === w0); const q = e.firstElementChild && e.firstElementChild.tagName === 'SPAN' && e.children.length === 1 && e.classList.contains('gn') ? e.firstElementChild : e; while (q.firstChild) s.appendChild(q.firstChild); q.appendChild(s); } }); });
let IDX = null, qT = 0;
qb.onclick = e => {
  e.stopPropagation(); if (sh && back === qb) return close();
  sheet('搜尋整本課文', '', '<div class="yq"><input type="search" enterkeyhint="search" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="輸入要找的字" aria-label="要找的字"></div><p class="yq-n" aria-live="polite"></p>', '<div class="yf"></div>', qb);
  sh.classList.add('full');
  const box = sh, bd = sh.querySelector('.ys-bd'), out = sh.querySelector('.yf'), inp = sh.querySelector('input'), n = sh.querySelector('.yq-n');
  const names = c => { const r = TOC.filter(r => r[2] === c && r[1] === 1)[0]; return r ? r[0] : ''; };
  const secOf = (c, s) => { let l = names(c); for (const r of TOC) if (r[2] === c && r[3] <= s) l = r[0]; return l; };
  const run = async () => {
    const q = inp.value.trim();
    if (!q) { out.innerHTML = n.textContent = ''; return; }
    if (!IDX) { try { IDX = await fetch('../search/yaoshi.json').then(r => r.json()); } catch (e) { n.textContent = '現在連不上網路，沒辦法搜尋。'; return; } if (inp.value.trim() !== q) return; }
    const R = IDX.filter(r => r[2].includes(q)); n.textContent = R.length ? `找到 ${R.length} 句` : '課文裡沒有找到，可以少打幾個字。';
    out.innerHTML = R.slice(0, 200).map(r => { const i = r[2].indexOf(q), a = Math.max(0, i - 16); return `<a href="${link(r[0], r[1])}" data-c="${r[0]}" data-s="${r[1]}"><small>${esc(secOf(r[0], r[1]))}</small>${a ? '…' : ''}${esc(r[2].slice(a, i))}<mark>${esc(q)}</mark>${esc(r[2].slice(i + q.length, i + 60))}</a>`; }).join(''); bd.scrollTop = 0;
  };
  inp.addEventListener('input', () => { clearTimeout(qT); qT = setTimeout(run, 200); });
  inp.addEventListener('keydown', e => { if (e.key === 'Enter') { clearTimeout(qT); run(); inp.blur(); } });
  bd.addEventListener('click', e => { const a = e.target.closest('a'); if (a && goto(+a.dataset.c, +a.dataset.s)) e.preventDefault(); });
  const vv = window.visualViewport, fit = () => { if (!box.isConnected) { vv.removeEventListener('resize', fit); vv.removeEventListener('scroll', fit); return; } const k = vv.scale < 1.05 && innerHeight - vv.height > 120; box.classList.toggle('kb', k); if (k) { box.style.setProperty('--vt', vv.offsetTop + 'px'); box.style.setProperty('--vh', vv.height + 'px'); } };
  if (vv) { vv.addEventListener('resize', fit); vv.addEventListener('scroll', fit); }
  inp.focus({ preventScroll: true });
};
const zb = $('zyb'), zHd = D => { const H = []; D.blocks.reduce((n, b) => { const k = b.t === 'h' ? /^【註([一二三四五])/.exec(b.l) : null; if (k) H.push([n, '一二三四五'.indexOf(k[1]) + 1]); return n + (b.segs || []).length; }, 0); return H; };
const zpt = () => { const b = document.body.classList.contains('bk-on') && document.querySelector('.book') || document.body; if (zb.parentNode !== b) b.append(zb); };
zb.onclick = e => {
  e.preventDefault(); X.use(20); const P = X.rec(20), H = zHd(P.D), zOf = i => { let z = 1; for (const [n, k] of H) if (n <= i) z = k; return z; }, w = {}, f = history.state && history.state.zy || 0; let z = 0;
  for (const i of X.seen()) { const k = zOf(i); w[k] = (w[k] || 0) + X.segs[i].textContent.length; }
  if (f && w[f]) z = f; else for (const k in w) if (!z || w[k] > w[z]) z = +k;
  if (z === f) return history.back(); const [c, s] = P.D.zy[z || 1];
  X.get(c).then(Q => { const g = Q && Q.segs[s], y = g && g.querySelector('.zy[href$="=' + (z || 1) + '"]'); let o = 0; if (y) { const r = document.createRange(); r.setStart(g, 0); r.setEndBefore(y); o = r.toString().length; } X.open(c, s, o); });
};
zb.hidden = D.book !== 20; zpt(); X.zf(zpt); X.on(c => { zb.hidden = c !== 20; zpt(); });
const CH = [], LF = []; TOC.forEach((r, j) => { if (r[1] === 1) CH.push(j); if (r[1] === 2 || !TOC[j + 1] || TOC[j + 1][1] === 1) LF.push(j); });
const lfP = p => { const k = LF.find(j => TOC[j][5] === p); return k === undefined ? LF.reduce((a, j) => TOC[j][5] < p ? j : a, -1) : k; };
X.pt = { T: PGT, L: TOC, show: b => { if (sh && back === b) return close(); toc(undefined, b); }, now: () => pNow().p,
  at: q => {
    if (!q) return -1; if (q.j >= 0) return q.j; const p = q.p; let k = LF.find(j => TOC[j][2] === q.c && TOC[j][3] === q.i && !TOC[j][7] && !q.o); if (k !== undefined) return k;
    const w = {}; for (const i of X.seen()) { let b = -1; for (const j of LF) { const r = TOC[j]; if (r[2] < D.book || r[2] === D.book && (r[7] ? r[3] < i : r[3] <= i)) b = j; } w[b] = (w[b] || 0) + X.segs[i].textContent.length; }
    k = -1; for (const j in w) if (k < 0 || w[j] > w[k]) k = +j;
    return k < 0 || TOC[k][5] > p || TOC[k][6] < p ? lfP(p) : k;
  },
  row: (j, k, g) => { const r = TOC[j]; return `<button type="button" class="${r[1] === 2 ? 'pj-2' : g === undefined ? 'pj-1' : 'pj-1 pj-g'}" ${g === undefined ? `data-j="${j}"` : `data-g="${j}" aria-expanded="${g}"`}${j === k ? ' aria-current="true"' : ''}><span>${esc(r[0]).replace(/[：，、]/g, '$&<wbr>')}${r[4] ? `<em>${esc(r[4])}</em>` : ''}</span><small>${pp(r)}</small></button>`; },
  kids: (g, k) => { let h = ''; for (let j = g + 1; TOC[j] && TOC[j][1] === 2; j++) h += X.pt.row(j, k); return h; },
  H: k => { let g = -1; for (const j of CH) if (j <= k) g = j; return CH.map(j => LF.includes(j) ? X.pt.row(j, k) : X.pt.row(j, k, j === g) + `<div class="pj-k"${j === g ? '' : ' hidden'}>${j === g ? X.pt.kids(j, k) : ''}</div>`).join(''); } };
const QIC = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.6 2.9h9.2a2.4 2.4 0 0 1 2.4 2.4v4.4a2.4 2.4 0 0 1-2.4 2.4H8.4l-3.3 2.8v-2.8h-.5a2.4 2.4 0 0 1-2.4-2.4V5.3a2.4 2.4 0 0 1 2.4-2.4z"/><path d="M19.3 8.6a2.4 2.4 0 0 1 2.5 2.4v4.6a2.4 2.4 0 0 1-2.4 2.4h-.5v2.9L15.5 18h-4.6a2.4 2.4 0 0 1-2.4-2.2"/></svg>', QT = '相關的問答';
let qp = null, qk = '', qId = 0, qT0 = 0, qMs = 0, qSaw = false, qB = null;
const qaD = D => { if (D.qa === undefined) { const e = D._qa === undefined && $('qad'); D.qa = D._qa ? JSON.parse(D._qa) : e ? JSON.parse(e.textContent) : []; D._qa = null; } return D.qa; };
function qaFit() {
  const L = [...document.querySelectorAll('#body .qam:not(.mid)')]; if (!L.length) return;
  const bk = document.body.classList.contains('bk-on') && document.querySelector('.book'), cs = bk && getComputedStyle(bk), pw = bk ? parseFloat(cs.getPropertyValue('--pw')) : 0, st = bk ? pw + (parseFloat(cs.getPropertyValue('--g')) || 0) : 0, b0 = $('body').getBoundingClientRect().left;
  L.map(b => {
    const w = b.parentNode, r = w.getClientRects(), q = r[r.length - 1]; if (!q || !q.height) return null;
    const f = parseFloat(getComputedStyle(b).fontSize) || 20, e = bk ? b0 + Math.floor((q.left - b0 + 2) / st) * st + pw : (w.closest('.para') || $('body')).getBoundingClientRect().right;
    return [b, q.right + f * 1.44 > e + 6];
  }).forEach(x => { if (x) x[0].classList.toggle('up', x[1]); });
}
X.part(P => {
  qaD(P.D).forEach((q, k) => {
    let g = P.segs[q.b], n = null, j = 0, t; if (!g) return;
    if (!g.textContent.trim()) { const h = P.els.findIndex(e => e.contains(g)); for (let i = h; i < P.els.length && i < h + 4 && !n; i++) n = P.els[i].matches('.tcp') ? P.els[i] : P.els[i].querySelector('.tcp'); if (!n) return; g = n; n = null; }
    const w = document.createTreeWalker(g, NodeFilter.SHOW_TEXT); while ((t = w.nextNode())) if (t.parentNode.closest('.jz')) j = 1; else if (/[^\s\ue000-\uf8ff]/.test(t.data)) { n = t; j = 0; } if (!n) return;
    const o = document.createElement('span'), s = n.data.replace(/[\s\ue000-\uf8ff]+$/, ''), c = [...s].pop(), a = s.length - c.length, m = a ? n.splitText(a) : n; if (m.length > c.length) m.splitText(c.length); o.className = 'qaw' + (/[。，、」』]/.test(c) ? ' lo' : ''); m.replaceWith(o); o.append(m);
    const b = document.createElement('button'), p = g.closest('.para'), L = p && p.querySelectorAll('.seg'); b.type = 'button'; b.className = 'qam' + (j || L && L[L.length - 1] !== g ? ' mid up' : ''); b.dataset.q = P.D.book + ':' + k; b.setAttribute('aria-haspopup', 'dialog'); b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-label', `${QT}：${q.h}`); b.innerHTML = QIC; o.append(b);
  });
  requestAnimationFrame(qaFit);
});
if (window.ResizeObserver) new ResizeObserver(() => { if (!document.body.classList.contains('bk-on')) qaFit(); }).observe($('body'));
if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => requestAnimationFrame(qaFit));
const qaSegs = () => { const [c, k] = qk.split(':'), P = X.rec(+c), q = P && qaD(P.D)[k]; return q ? P.segs.slice(q.a, q.b + 1).filter(e => !e.closest('h3')) : []; };
const qaPut = () => {
  if (!qp) return; const f = document.body.classList.contains('bk-on') && document.querySelector('.bk-ft'), fr = f && f.getBoundingClientRect(), tc = (f && document.querySelector('.bk-vp') || $('body')).getBoundingClientRect();
  const L = Math.max(10, tc.left - 20), R = Math.min(innerWidth - 10, tc.right + 20), w = Math.min(680, R - L), x = (L + R) / 2, bot = fr && fr.height && fr.top < innerHeight ? innerHeight - fr.top + 6 : 12;
  const bar = Math.max(0, ...[...document.querySelectorAll('.bar button,.bar a')].map(e => e.getBoundingClientRect()).filter(r => r.width && r.right > x - w / 2 && r.left < x + w / 2 && r.top < innerHeight / 2).map(r => r.bottom));
  const set = (k, v) => { if (qp.style[k] !== v) qp.style[k] = v; }; set('width', Math.round(w) + 'px'); set('left', Math.round(x) + 'px'); set('bottom', Math.round(bot) + 'px'); set('maxHeight', Math.max(150, Math.round(Math.min(innerHeight - bot - bar - 10, innerHeight - bot - 8))) + 'px');
};
const qaTick = () => {
  qaPut(); const L = qaSegs(), v = L.some(e => [...e.getClientRects()].some(r => r.width && r.right > 0 && r.left < innerWidth && r.bottom > 0 && r.top < innerHeight));
  if (v) { qSaw = true; qMs = 0; } else if (qSaw && L.length && ++qMs > 2) qaOff();
};
function qaOff(back) {
  if (!qp) return; clearInterval(qId); qp.remove(); qp = null; document.querySelectorAll('.qa-on').forEach(e => e.classList.remove('qa-on')); document.querySelectorAll('.qam[aria-expanded=true]').forEach(e => e.setAttribute('aria-expanded', 'false')); if (back && qB && qB.isConnected) qB.focus({ preventScroll: true }); qB = null;
}
const qaOpen = (id, from) => {
  qaOff(); jzClose(); X.closeMenus(); qk = id; const [c, k] = id.split(':'), P = X.rec(+c), q = P && qaD(P.D)[k]; if (!q) return; qB = from; qSaw = false; qMs = 0;
  qaSegs().forEach(e => e.classList.add('qa-on')); if (from) from.setAttribute('aria-expanded', 'true');
  const one = q.q.length < 2, CV = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
  qp = document.createElement('div'); qp.className = 'qap'; qp.tabIndex = -1; qp.setAttribute('role', 'dialog'); qp.setAttribute('aria-label', `${QT}：${q.h}`);
  qp.innerHTML = `<div class="qap-h">${QIC}<b>${QT}</b><button type="button" class="qap-x" aria-label="關閉">${IX}</button></div><div class="qap-b">` + q.q.map((r, i) => `<div class="qai${i ? '' : ' op'}">${one ? `<div class="qar q"><b>問</b><span>${esc(r.q)}</span></div>` : `<button type="button" class="qar q" aria-expanded="${!i}"><b>問</b><span>${esc(r.q)}</span>${CV}</button>`}<div class="qan"><div class="qar a"><b>答</b><span>${esc(r.a)}</span></div><a class="qas" href="../${esc(r.u)}"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l12-7.5z"/></svg><span>${esc(r.v)}${r.t ? `　${esc(r.t)}` : ''}</span><i>去聽</i></a></div></div>`).join('') + '</div>';
  document.body.appendChild(qp); qaPut(); qp.focus({ preventScroll: true }); qId = setInterval(qaTick, 400); requestAnimationFrame(() => { qT0 = Date.now(); }); qT0 = Date.now();
  qp.addEventListener('click', e => {
    const t = e.target; if (t.closest('.qap-x')) return qaOff(true); if (Date.now() - qT0 < 600) return e.preventDefault();
    const h = t.closest('button.q'), a = t.closest('.qas');
    if (h) { const o = h.getAttribute('aria-expanded') !== 'true'; h.setAttribute('aria-expanded', String(o)); h.parentNode.classList.toggle('op', o); qaPut(); if (o) { const b = qp.querySelector('.qap-b'), d = h.parentNode.getBoundingClientRect(), v = b.getBoundingClientRect(); if (d.bottom > v.bottom) b.scrollTop += Math.min(d.bottom - v.bottom, d.top - v.top); } return; }
    if (a) try { const n = pNow().p; sessionStorage.setItem('xj-qb', JSON.stringify({ p: a.getAttribute('href').slice(3).split('#')[0], u: location.pathname.split('/').pop(), n: n ? `第${n}頁` : '', t: Date.now() })); sessionStorage.setItem('xj-qo', qk); } catch (x) {}
  });
};
addEventListener('resize', () => { if (qp) { qSaw = false; qaPut(); } });
document.addEventListener('click', e => {
  const t = e.target, b = t.closest && t.closest('.qam'); if (b) { e.preventDefault(); e.stopPropagation(); return qp && qk === b.dataset.q ? Date.now() - qT0 < 400 || qaOff() : qaOpen(b.dataset.q, b); }
  if (!qp || !t.closest || qp.contains(t) || t.closest('#ffb,.ffm')) return; qaOff(); if (t.closest('.txt') && !t.closest('a,button,.tw')) { e.preventDefault(); e.stopPropagation(); }
}, true);
try { const n = performance.getEntriesByType('navigation')[0], v = sessionStorage.getItem('xj-qo') || '', y = sessionStorage.getItem('xj-qy'); sessionStorage.removeItem('xj-qo'); sessionStorage.removeItem('xj-qy'); if ((y || n && n.type === 'back_forward') && /^\d+:\d+$/.test(v)) { let k = 0; const f = () => { const b = document.querySelector(`#body .qam[data-q="${v}"]`); if (b) qaOpen(v, b); else if (++k < 12) setTimeout(f, 400); }; setTimeout(f, 400); } } catch (e) {}
addEventListener('pageshow', e => { if (!e.persisted) return; qSaw = false; qMs = 0; try { sessionStorage.removeItem('xj-qo'); sessionStorage.removeItem('xj-qy'); } catch (x) {} });
X.on((c, tap) => { if (tap || !op) return; if (!X.win().some(q => String(op[0]) in (X.rec(q).D.tt || {}))) setG(null); });
})();
