/* Numerical generators: five templates per difficulty. */
window.UFAPuzzles=(()=>{const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));const make=(text,answer,explain,wrong)=>({text,answer,explain,wrong});const groups={
800:[
()=>{let a=R(11,99),b=R(2,19),c=R(2,9);return make(a+' + '+b+' × '+c,a+b*c,'Perkalian dahulu: '+b*c+', lalu tambah '+a,[(a+b)*c,a+b+c,a*b+c])},
()=>{let a=R(2,30),b=R(2,9);return make(a*b+' ÷ '+b,a,'Pembagian adalah kebalikan perkalian.',[a*b,a+b,a-b])},
()=>{let a=R(2,15),b=R(2,15);return make('FPB dari '+a*6+' dan '+b*6,6*gcd(a,b),'Cari faktor persekutuan terbesar.',[6,a*b,6*a*b])},
()=>{let a=R(2,20),b=R(2,9);return make(a+'² − '+b+'²',a*a-b*b,'Hitung kedua kuadrat, lalu kurangkan.',[(a-b)**2,a*a+b*b,a-b])},
()=>{let a=R(2,9),b=R(3,20);return make('1/'+a+' dari '+a*b,b,'Bagi jumlah dengan '+a,[a,a*b,b*a*a])}],
1200:[
()=>{let p=R(2,9)*5,v=R(10,80)*20;return make(p+'% dari '+v,p*v/100,'Kalikan '+v+' dengan '+p+'/100.',[v-p,v*(100-p)/100,p*v])},
()=>{let a=R(2,9),b=R(2,9),k=R(3,20);return make('Rasio A:B = '+a+':'+b+'. Total '+(a+b)*k+'. Berapa A?',a*k,'Total dibagi '+(a+b)+', lalu kali '+a,[b*k,k,(a+b)*k])},
()=>{let a=R(10,40)*1000,p=R(1,5)*10;return make('Harga Rp'+a+' diskon '+p+'%. Harga akhir?',a*(100-p)/100,'Harga akhir = harga awal × '+(100-p)+'%.',[a*p/100,a*(100+p)/100,a-p])},
()=>{let a=R(10,50),b=R(2,9);return make('Rata-rata '+(a-b)+', '+a+', '+(a+b)+'?',a,'Jumlah ketiga angka dibagi tiga.',[a-b,a+b,3*a])},
()=>{let a=R(2,12),b=R(2,8);return make('Kecepatan '+a*10+' km/jam selama '+b+' jam. Jarak (km)?',a*10*b,'Jarak = kecepatan × waktu.',[a*10+b,a*b,a*10])}],
1600:[
()=>{let x=R(2,20),y=R(2,9),z=R(3,30);return make('Jika '+y+'x + '+z+' = '+(y*x+z)+', nilai x?',x,'Kurangi '+z+', lalu bagi '+y,[y*x,x+z,x*y+z])},
()=>{let a=R(2,12),b=R(2,8),c=R(2,8);return make('KPK dari '+a*b+' dan '+a*c,a*b*c/gcd(b,c),'KPK = hasil kali kedua bilangan / FPB.',[a,a*b*c,a*(b+c)])},
()=>{let a=R(2,9),b=R(2,9),k=R(2,10);return make('Jika x + y = '+(a+b)*k+' dan x − y = '+(a-b)*k+', nilai x?',a*k,'Jumlahkan persamaan, lalu bagi dua.',[b*k,(a+b)*k,(a-b)*k])},
()=>{let a=R(2,8),b=R(2,9);return make('Deret: '+[0,1,2,3].map(i=>a+b*i).join(', ')+', …',a+4*b,'Beda tetap '+b,[a+5*b,a+3*b,a+4+b])},
()=>{let a=R(2,9),b=R(2,6);return make('Deret: '+[0,1,2,3].map(i=>a*b**i).join(', ')+', …',a*b**4,'Rasio tetap '+b,[a*b**3+b,a*b**5,a*b**3])}],
2000:[
()=>{let x=R(2,12),k=R(2,7);return make([0,1,2,3,4].map(i=>x+k*i*(i+1)/2).join(', ')+', …',x+k*15,'Selisih naik '+k+' setiap langkah.',[x+k*14,x+k*10+k,x+k*21])},
()=>{let a=R(10,50)*1000;return make('Harga Rp'+a+' naik 20%, lalu turun 20%. Harga akhir?',a*96/100,'1,2 × 0,8 = 0,96 dari harga awal.',[a,a*80/100,a*104/100])},
()=>{let a=R(2,8),k=R(2,6);return make(a+' pekerja menyelesaikan tugas dalam '+k*6+' hari. Jika pekerja menjadi '+a*3+', berapa hari?',k*2,'Pekerja × hari konstan.',[k*6,k*18,k*3])},
()=>{let a=R(2,9),b=R(2,9),k=R(2,10);return make('Rata-rata 4 angka adalah '+(a+b)*k+'. Tiga angka pertama masing-masing '+a*k+'. Angka keempat?',(a+4*b)*k,'Total empat angka dikurangi jumlah tiga angka.',[(a+b)*k,b*k,4*(a+b)*k])},
()=>{let a=R(2,9),b=R(2,9);return make('Pola: '+[a,b,a+2,b+3,a+4,b+6,a+6].join(', ')+', …',b+9,'Posisi ganjil +2, posisi genap +3.',[a+8,b+6,b+12])}]
};
const add=(d,fn)=>groups[d].push(()=>{const a=R(2,20),b=R(2,9),c=R(2,12);const [text,answer,explain]=fn(a,b,c);return make(text,answer,explain,[answer-1,answer+1,answer+2])});
[
(a,b)=>[`${a*10} − ${b}`,a*10-b,'Kurangkan bilangan.'],
(a,b)=>[`${a+20} × ${b}`,(a+20)*b,'Gunakan distributif.'],
a=>[`√${a*a}`,a,'Akar adalah kebalikan kuadrat.'],
a=>[`${a}³`,a**3,'Kalikan tiga faktor yang sama.'],
a=>[`10% dari ${a*10}`,a,'Bagi 10.'],
a=>[`25% dari ${a*4}`,a,'Bagi 4.'],
a=>[`75% dari ${a*4}`,3*a,'Ambil tiga perempat.'],
(a,b)=>[`(${a} + ${b}) × 2`,2*(a+b),'Kerjakan kurung dahulu.'],
(a,b)=>[`${a} × ${b} − ${a}`,a*(b-1),'Faktorkan bilangan pertama.'],
a=>[`${a} jam = ... menit`,60*a,'Satu jam 60 menit.'],
a=>[`${a} kg = ... gram`,1000*a,'Satu kg 1000 gram.'],
(a,b)=>[`Keliling persegi panjang ${a} × ${b} cm?`,2*(a+b),'Keliling = 2(p+l).'],
a=>[`Luas persegi sisi ${a} cm?`,a*a,'Luas = sisi kuadrat.'],
(a,b)=>[`Sisa pembagian ${a*b+1} oleh ${b}?`,1,'Kelipatan pembagi ditambah satu.'],
a=>[`Bulatkan ${10*a+7} ke puluhan terdekat.`,10*(a+1),'Satuan 7 dibulatkan naik.']
].forEach(fn=>add(800,fn));
[
(a,b)=>[`(${a}/${b} + ${a}/${b}) × ${b}`,2*a,'Jumlahkan pembilang.'],
a=>[`0,25 × ${4*a}`,a,'0,25 = 1/4.'],
a=>[`Harga Rp${1000*a} naik 15%. Harga baru?`,1150*a,'Kalikan 1,15.'],
a=>[`Harga setelah diskon 20% Rp${800*a}. Harga awal?`,1000*a,'Bagi dengan 0,8.'],
(a,b)=>[`Jarak ${a*b} km dalam ${b} jam. Kecepatan (km/jam)?`,a,'Jarak dibagi waktu.'],
(a,b)=>[`Jarak ${a*b} km, laju ${a} km/jam. Waktu (jam)?`,b,'Jarak dibagi laju.'],
(a,b)=>[`Luas segitiga alas ${2*a} cm, tinggi ${b} cm?`,a*b,'Setengah alas kali tinggi.'],
(a,b,c)=>[`Volume balok ${a} × ${b} × ${c} cm?`,a*b*c,'Panjang × lebar × tinggi.'],
a=>[`Median: ${[a+5,a,a+2,a+9,a+3].join(', ')}?`,a+3,'Urutkan, ambil nilai tengah.'],
a=>[`Modus: ${[a,a+1,a+2,a,a+3].join(', ')}?`,a,'Nilai paling sering.'],
(a,b)=>[`${b} buku seharga Rp${a*b*1000}. Harga satu?`,a*1000,'Bagi harga total.'],
a=>[`Usia A ${a} tahun, B dua kali A. Jumlah?`,3*a,'A + 2A.'],
a=>[`Untung Rp${200*a} dari modal Rp${1000*a}. Persen untung?`,20,'Untung / modal × 100%.'],
a=>[`Skala 1:1000, jarak peta ${a} cm. Jarak nyata (m)?`,10*a,'Kalikan 1000 lalu bagi 100.'],
a=>[`Debit ${a} L/menit selama 15 menit. Volume (L)?`,15*a,'Debit × waktu.']
].forEach(fn=>add(1200,fn));
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}function generate(d){const list=groups[d];const q=list[R(0,list.length-1)]();const opts=new Set([q.answer]);for(const v of q.wrong)if(Number.isSafeInteger(v))opts.add(v);for(let k=1;opts.size<4;k++)opts.add(q.answer+k);const choices=[...opts].slice(0,4);for(let i=3;i>0;i--){const j=R(0,i);[choices[i],choices[j]]=[choices[j],choices[i]]}return {...q,choices,d}}return {generate,groups}})();