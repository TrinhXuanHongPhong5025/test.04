# CROWN-CO Full-Stack Web Application

Đây là dự án website bán hàng xa xỉ được nâng cấp thành full-stack sử dụng Node.js, Express, MySQL và React.

## Công nghệ sử dụng

- **Backend**: Node.js, Express.js, MySQL
- **Frontend**: React.js
- **Database**: MySQL (chạy bằng Docker)
- **Architecture**: MVC

## Cấu trúc thư mục

```
CROWN-CO.-1-main/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── chatController.js
│   │   └── productController.js
│   ├── repositories/
│   │   └── productRepository.js
│   ├── routes/
│   │   ├── chatRoutes.js
│   │   └── productRoutes.js
│   ├── services/
│   │   ├── chatService.js
│   │   └── productService.js
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── About.js
│   │   │   ├── ChatWidget.js
│   │   │   ├── Header.js
│   │   │   ├── Home.js
│   │   │   └── Products.js
│   │   ├── App.js
│   │   ├── index.css
│   │   └── index.js
│   └── package.json
├── database/
│   ├── init.sql
│   └── seed.sql
├── .devcontainer/
│   └── devcontainer.json
├── docker-compose.yml
└── README.md
```

## Cách chạy dự án

1. **Khởi động MySQL bằng Docker**
   ```bash
   docker compose up -d
   ```

2. **Cài đặt dependencies và chạy backend**
   ```bash
   cd backend
   npm install
   npm run dev
   ```

3. **Cài đặt dependencies và chạy frontend**
   ```bash
   cd frontend
   npm install
   npm start
   ```

## Tính năng chính

- Hiển thị danh sách sản phẩm
- Tìm kiếm sản phẩm
- Chatbot hỗ trợ khách hàng
- Điều hướng giữa các trang (Trang Chủ, Sản Phẩm, Giới Thiệu)
