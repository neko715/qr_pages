const map={};
const rows=[['あいうえお','a i u e o'],['かきくけこ','ka ki ku ke ko'],['さしすせそ','sa si,shi su se so'],['たちつてと','ta ti,chi tu,tsu te to'],['なにぬねの','na ni nu ne no'],['はひふへほ','ha hi hu,fu he ho'],['まみむめも','ma mi mu me mo'],['やゆよ','ya yu yo'],['らりるれろ','ra ri ru re ro'],['わを','wa wo'],['がぎぐげご','ga gi gu ge go'],['ざじずぜぞ','za zi,ji zu ze zo'],['だぢづでど','da di du de do'],['ばびぶべぼ','ba bi bu be bo'],['ぱぴぷぺぽ','pa pi pu pe po'],['ぁぃぅぇぉゃゅょゎ','xa,la xi,li xu,lu,xyu,lyu xe,le xo,lo xya,lya xyu,lyu xyo,lyo xwa,lwa']];
for(const [kana,rom] of rows)[...kana].forEach((c,i)=>map[c]=rom.split(' ')[i].split(','));
for(const [c,p] of Object.entries({'き':'ky','ぎ':'gy','し':'sy,sh','じ':'zy,j,jy','ち':'ty,ch,cy','ぢ':'dy','に':'ny','ひ':'hy','び':'by','ぴ':'py','み':'my','り':'ry'}))for(const [k,v]of [['ゃ','a'],['ゅ','u'],['ょ','o']])map[c+k]=p.split(',').map(x=>x+v);
Object.assign(map,{'うぃ':['wi','whi'],'うぇ':['we','whe'],'うぉ':['who'],'てぃ':['thi'],'でぃ':['dhi'],'とぅ':['twu'],'どぅ':['dwu'],'ふぁ':['fa'],'ふぃ':['fi'],'ふぇ':['fe'],'ふぉ':['fo'],'ゔ':['vu'],'ゔぁ':['va'],'ゔぃ':['vi'],'ゔぇ':['ve'],'ゔぉ':['vo'],'ー':['-'],'、':[','],'。':['.'],'！':['!'],'？':['?'],'「':['['],'」':[']'],'（':['('],'）':[')'],'　':[' ']});
export function normalize(s){return s.normalize('NFKC').replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96));}
export class Engine {
 constructor(text){this.text=normalize(text);this.edges=Array.from({length:this.text.length+1},()=>[]);this.nodes=this.edges;for(let i=0;i<this.text.length;i++){const c=this.text[i];if(c==='ん'){this.add(i,i+1,'nn');this.add(i,i+1,'xn');if(i+1===this.text.length||!/[あいうえおなにぬねのやゆよん]/.test(this.text[i+1]))this.add(i,i+1,'n');continue;}if(c==='っ'){for(const r of ['xtu','ltu','xtsu','ltsu'])this.add(i,i+1,r);for(const r of (map[this.text.slice(i+1,i+3)]||[])){if(/^[bcdfghjklmpqrstvwxyz]/.test(r)&&r[0]!=='n')this.add(i,i+3,r[0]+r);}for(const r of this.options(i+1)){if(/^[bcdfghjklmpqrstvwxyz]/.test(r)&&r[0]!=='n')this.add(i,i+2,r[0]+r);}continue;}for(const r of this.options(i))this.add(i,i+1,r);if(map[this.text.slice(i,i+2)])for(const r of map[this.text.slice(i,i+2)])this.add(i,i+2,r);}
 this.states=new Set([0]);this.typed='';this.done=false;this.total=this.hint().length;
 }
 options(i){const c=this.text[i];return c?(map[c]||[c]):[];}
 add(from,to,s){let node=from;for(let j=0;j<s.length;j++){let dest=j===s.length-1?to:this.nodes.push([])-1;this.nodes[node].push([s[j],dest]);node=dest;}}
 input(key){const next=new Set();for(const s of this.states)for(const [k,n]of this.nodes[s])if(k===key)next.add(n);if(!next.size)return false;this.states=next;this.typed+=key;this.done=next.has(this.text.length);return true;}
 hint(){let q=[...this.states].map(n=>[n,'']),seen=new Set();while(q.length){const [n,s]=q.shift();if(n===this.text.length)return s;if(seen.has(n))continue;seen.add(n);for(const [k,d]of this.nodes[n])q.push([d,s+k]);}return '';}
}
