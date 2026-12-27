let s = 0 ;
let sc = 0 ;
let sl = 0 ;
mang = [1, 4, 7, 9, 10, 12, 15] ;
for (let i = 0 ; i < mang.length ; i++){
    s += mang[i] ;
    if (mang[i] % 2 == 0){
        sc += mang[i] ;
    } else {
        sl += mang[i] ;
    }
}

console.log("Tong cac phan tu trong mang la: " + s) ;
console.log("Tong cac phan tu chan trong mang la: " + sc) ;
console.log("Tong cac phan tu le trong mang la: " + sl) ;