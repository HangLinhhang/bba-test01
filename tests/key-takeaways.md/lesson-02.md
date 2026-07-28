# Kiến thức về git và Java basic
## Kiến thức về git
### 1. Chức năng của git 
```
Git dùng để quản lý các version và có 3 trạng thái - 3 vùng: 
- Working Directory: Chứa các file mới, file thay đổi trong quá trình làm việc
- Stagging Area: Đưa vào vùng file tạo các commit ( tạo ra các phiên bản)
- Repository: Chứa các commit (phiên bản)
```
### 2. Các bước thực hiện khi tạo các commit
```
Bước 1: git init => Khởi tạo git, tạo ở vùng Working Directry
Bước 2: git add [Tên file] hoặc git add . => Bê tất cả các file lên vùng Stagging Area
Bước 3: git commit -m"Message" => Các commit được đẩy lên
```
#### Lưu ý
```
1. Khi đẩy các file mà file nằm trong 1 folder => cần chỉ đến đường dẫn của file
vd: git add [Tên folder]/[Tên file].txt

2. Kiểm tra trạng thái của file => git status

3. Git cho phép cấu hình linh động, cấu hình cho từng repo khác nhau tùy thuộc vào tính chất, đặc thù của mỗi dự án

4. Lấy tất cả các phiên bản => git log

5. Commit Convention
- Cú pháp <type> : <short_description>
 - type = chore => Sửa nhỏ chính tả, xóa file
 - type = feat => Thêm tính năng mới, testcase mới ==> hay dùng
 - type = fix => Sửa 1 lỗi mới fix trước đó ==> hay dùng

- Ví dụ : git commit -m"fix : buglistproduct"
```
## Kiến thức Java Script Basic
### 1. Lệnh in ra 1 từ hoặc dữ liệu
```
console.log ("Hello");
console.log ('Good morning');
```
```
Chạy một file js => chạy lệnh sau : node [tên file].js
```
### 2. Comment Code
``` 
- Dùng comment code khi không dùng tới, khi biên dịch đoạn code sẽ bỏ qua đoạn code đã commnet
- Dùng // để comment dòng code không dùng tới
```
### 3. Biến và Hằng
```
Cú pháp: < từ khóa> <tên biến> = <giá trị 1>;
```
#### 3.1 Biến
```
Cú pháp: < từ khóa> <tên biến> = <giá trị 1>;
Có 2 kiểu khai báo biến:

- var <tên biến> = <giá trị>;
- let <tên biến> = <giá trị>;

==> Nên dùng let để khai báo biến
```
#### 3.2 Hằng
```
Cú pháp: const <tên biến> = <giá trị 1>;
```

**Ví dụ về khai báo biến và hằng và cách in dữ liệu trong javascript**

```
let age = 12;
console.log(age);

const gioiTinh = 1;
console.log(gioiTinh);
```
### 4. Kiểu dữ liệu
```
Number
String
Boolean
Undefinded
Null
Sysmbol
BigInt
Object
```
### 5. Toán tử
#### 5.1 Toán tử so sánh
```
===/==
>
<
>=
<=
!=
```
#### 5.2 Toán tử logic
```
AND => cú pháp trong javascript = &&
OR => cú pháp trong javascript = ||

Kết quả của toán tử logic trả về kiểu boolean
```
#### 5.3 Toán tử 1 hạng (1 ngôi)
```
Trong phép toán chỉ có 1 ngôi
```
#### 5.4 Toán tử toán học
```
+
-
*
/
```
### 6. Câu điều kiện
```
if => điều kiện để kiểm tra 1 đoạn logic nếu đúng thì mới chạy
- ví dụ:
  let gioiTinh = 0;
  if gioiTinh = 0 {
    console.log("Giới tính là Nam");
  }
```
```
if.. else
if .. else   if..else
switch ...  case
```
### 7. Vòng lặp
```
for (i) => Chạy 1 lần duy nhất, khi vòng lặp bắt đầu; nếu đúng chạy tiếp, sai thì dừng lại; cập nhật giá trị vào cuối vòng lặp để thay đổi giá trị biến đếm
- ví dụ:
  for (let lop = 1; lop <=5; lop++) {
    console.log("Học sinh cấp tiểu học")
  }
```
```
for (of)
for (each)
for (in)
while
do..while
```