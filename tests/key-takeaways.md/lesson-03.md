# I. Undo Action
```
- Đưa các file trở về từ vùng :
 - Vùng Stagging Area về vùng Working Directory
 - Vùng Repository về vùng Working Directory
```
## 1. Vùng Stagging Area về vùng Working Directory
```
Cú pháp:
- git store --staged <ten_file> => đưa 1 file chỉ định
- git store --staged . => đưa tất cả các file 
```
## 2. Vùng Repository về vùng Working Directory
```
Cú pháp
- git reset HEAD~(số commit)
```
# II. Branch
```
Cú pháp:
- git branch <ten_nhanh>
```
**Một số lệnh hay gặp trong Branch**
```
Kiểm tra nhánh
- git branh

Di chuyển nhánh sang nhánh khác
- git checkout<ten_nhanh>

Tạo nhánh đồng thời di chuyển sang nhánh khác (hay dùng)
- git checkout -b <tên_nhánh>

Xóa nhánh
- git branh -D <tên_nhánh>

Pull code
- git pull origin main
```
**Ignore File: Chỉ định file không được theo dõi bởi git**
# III. Javascript
## 1. Convention
```
Code theo 1 format chung, dễ nhìn,..
```
**Các convention phổ biến**
````
snake_cases: các từ viết thường và ngăn cách bởi dấu gạch dưới => thường không dùng

kebab-case: các từ viết thường và ngăn cách bởi dấu gạch ngang => sử dụng đặt tên file/folder

camlCase: các từ viết liền nhau, tên chữ cái đầu viết thường, tên các chữ cái đầu của các từ sau viết hoa=> sử dụng đặt tên biến

PascalCase: Chữ cái đầu tiên của các từ viết hoa, các từ được viết liền nhan=> sử dụng đạt tên class
`````

## 2. Console.log() nâng cao
```
Làm việc với biến
In dữ liệu dài => sử dụng cộng chuỗi
```
## 3. Object
```
Cú pháp
    <key>:<value>

- <key>: dùng quy tắc đặt tên biến => kiểu dữ liệu String

- <value>: có kiểu giống biến hoặc 1 object khác
```
```
Ví dụ về object

const sanPham {
    tenSanPham : "hop",
    mauSac: "do",
    khoiLuong: "5kg",
    thongTinBeMat{
        dai: 4,
        rong: 5,
        cao: 3
    }

}
```
**Truy xuất giá trị trong object**
```
console.log(sanPham.tenSanPham);

console.log(sanPham.thongTinBeMat.dai);

```
## 4. Array
```
Cú pháp

const arr =[value1, value2, value3,..., value(n)]

-index bắt đầu = 0

Vd: Lấy phần tử thứ 6

conslo.log(arr[5]);

Số lượng phần tử của mảng

console.log(arr.length);
```
## 5. Function
```
- Function: là 1 hàm/đoạn code được đặt tên và được tái sử dụng thực hiện 1 nhiệm vụ hoặc 1 tính toán cụ thể

- Cú pháp

function <tên_function>{
    code
}

- Hàm: có 2 loại ( Hàm có tham số và hàm không có tham số)
