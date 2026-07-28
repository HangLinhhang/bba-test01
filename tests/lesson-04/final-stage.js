let count = 0;
const arr = [];
for (let i = 1; i <= 100; i++) {
    for (let j = i; j <= 100; j++) {
        if ((i + j) % 17 === 0) {
            count++;
            arr.push(`(${i}, ${j})`);
        }
    }
}
console.log("Các cặp số thỏa mãn tổng chia hết cho 17:");
console.log(arr)
console.log(`Tổng cộng có: ${count} cặp số.`);
