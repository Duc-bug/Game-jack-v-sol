# Jack vs Sol - Mini Game

🎮 **Game mini giống Dino Chrome với nhân vật Jack và chướng ngại vật Sol**

## � Chơi game trực tiếp
**[🎯 CHƠI NGAY TẠI ĐÂY](https://duc-bug.github.io/Game-jack-v-sol/)**

## �📁 Cấu trúc Project

```
├── index.html          # File HTML chính
├── styles.css          # File CSS cho giao diện
├── game.js            # File JavaScript chứa logic game
├── images/            # Thư mục chứa hình ảnh
│   ├── jack.jpg       # Hình ảnh nhân vật Jack
│   └── sol.webp       # Hình ảnh chướng ngại vật Sol
└── README.md          # File hướng dẫn này
```

## 🎮 Cách chơi

1. **Mục tiêu**: Giúp Jack nhảy qua các Sol để ghi điểm
2. **Điều khiển**:
   - **PC**: Nhấn phím Space để nhảy
   - **Mobile**: Chạm màn hình để nhảy
3. **Ghi điểm**: +1 điểm mỗi khi Jack vượt qua Sol
4. **Game Over**: Khi Jack chạm vào Sol

## ✨ Tính năng

- 🎯 Gameplay đơn giản, dễ chơi
- 📱 Tương thích cả PC và Mobile
- 🎨 Giao diện đẹp mắt với hiệu ứng mượt
- 🏃‍♂️ Tốc độ game tăng dần theo điểm
- 💾 Lưu high score tự động
- 🎵 Âm thanh phản hồi (sẵn sàng mở rộng)

## 🛠️ Chỉnh sửa Game

### Thay đổi màu sắc (styles.css):
```css
.jack { background: #FF6B35; }  /* Màu Jack */
.sol { background: #9B59B6; }   /* Màu Sol */
```

### Điều chỉnh gameplay (game.js):
```javascript
const GAME_CONFIG = {
    initialSpeed: 3000,    // Tốc độ ban đầu
    jumpDuration: 500,     // Thời gian nhảy
    scoreToSpeedUp: 5      // Điểm để tăng tốc
};
```

## 🚀 Chạy Local

1. Clone repository:
```bash
git clone https://github.com/Duc-bug/Game-jack-v-sol.git
```

2. Mở `index.html` trong trình duyệt

## 📱 Responsive Design

Game được tối ưu cho mọi thiết bị:
- 💻 Desktop/Laptop
- 📱 Mobile/Tablet
- 🎮 Touch controls

## 🐛 Báo lỗi

Nếu gặp lỗi hoặc có ý tưởng cải tiến, tạo [Issue](https://github.com/Duc-bug/Game-jack-v-sol/issues) mới.

## � License

MIT License - Tự do sử dụng và chỉnh sửa.

---
**Made with ❤️ by Duc-bug**
