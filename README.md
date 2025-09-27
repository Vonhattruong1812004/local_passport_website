# local_passport_website

Đây là project thực hành về xác thực người dùng trên Node.js sử dụng Passport.js với giao diện EJS, các chức năng thực hiện thông qua form HTML.

---

## Hướng dẫn test với trình duyệt hoặc POSTMAN

1. **Đăng ký tài khoản:**
   - Truy cập: `http://localhost:3000/register`
   - Trên trình duyệt sẽ hiện form:
     ```html
     <form action="/register" method="POST">
         <input type="text" name="username" placeholder="Username" required /><br>
         <input type="password" name="password" placeholder="Password" required /><br>
         <button type="submit">Register</button>
     </form>
     ```
   - Nhập username, password rồi nhấn **Register**.
   - Hoặc, trên POSTMAN, tạo request:
     - **Method:** POST
     - **URL:** `http://localhost:3000/register`
     - **Body:** chọn `x-www-form-urlencoded`, nhập `username`, `password`.

2. **Đăng nhập:**
   - Truy cập: `http://localhost:3000/login`
   - Trên trình duyệt sẽ hiện form:
     ```html
     <form action="/login" method="POST">
         <input type="text" name="username" placeholder="Username" required /><br>
         <input type="password" name="password" placeholder="Password" required /><br>
         <button type="submit">Login</button>
     </form>
     ```
   - Nhập username, password rồi nhấn **Login**.
   - Hoặc, trên POSTMAN:
     - **Method:** POST
     - **URL:** `http://localhost:3000/login`
     - **Body:** `x-www-form-urlencoded`, nhập `username`, `password`.

3. **Truy cập profile:**
   - Sau khi đăng nhập thành công, truy cập: `http://localhost:3000/profile`
   - Nếu đăng nhập rồi sẽ thấy thông tin tài khoản.

4. **Đăng xuất:**
   - Truy cập: `http://localhost:3000/logout`
   - Đăng xuất xong, vào lại `/profile` sẽ bị chuyển về `/login`.

---

## Ảnh kết quả test

### Đăng ký tài khoản
![register](public/results/register.png)

### Đăng nhập
![login](public/results/login.png)

### Profile sau đăng nhập
![profile](public/results/profile.png)

### Đăng xuất
![logout](public/results/logout.png)