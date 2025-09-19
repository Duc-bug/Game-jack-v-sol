# Jack vs Sol - Mini Game

## 📁 Cấu trúc Project

```
App game jack/
├── index.html          # File HTML chính
├── styles.css          # File CSS cho giao diện
├── game.js            # File JavaScript chứa logic game
├── images/            # Thư mục chứa hình ảnh
│   ├── jack.png       # Hình ảnh nhân vật Jack (cần thêm)
│   └── sol.png        # Hình ảnh chướng ngại vật Sol (cần thêm)
└── README.md          # File hướng dẫn này
```

## 🎮 Cách chơi

1. **Mục tiêu**: Giúp Jack nhảy qua các Sol để ghi điểm
2. **Điều khiển**:
   - **PC**: Nhấn phím Space để nhảy
   - **Mobile**: Chạm màn hình để nhảy
3. **Ghi điểm**: +1 điểm mỗi khi Jack vượt qua Sol
4. **Game Over**: Khi Jack chạm vào Sol

## 🛠️ Cách chỉnh sửa

### 1. Thay đổi giao diện (styles.css)

#### Màu sắc nhân vật:
```css
/* Jack - dòng 72 */
.jack {
    background: #FF6B35; /* Đổi màu Jack */
}

/* Sol - dòng 96 */
.sol {
    background: #9B59B6; /* Đổi màu Sol */
}
```

#### Kích thước nhân vật:
```css
/* Jack */
.jack {
    width: 60px;    /* Đổi chiều rộng */
    height: 60px;   /* Đổi chiều cao */
}

/* Sol */
.sol {
    width: 50px;    /* Đổi chiều rộng */
    height: 50px;   /* Đổi chiều cao */
}
```

#### Màu nền game:
```css
/* Nền chính - dòng 9 */
body {
    background: linear-gradient(135deg, #87CEEB 0%, #98FB98 100%);
}

/* Nền game container - dòng 19 */
.game-container {
    background: #f0f8ff;
}
```

### 2. Thay đổi gameplay (game.js)

#### Tốc độ game:
```javascript
/* Dòng 14-21 */
const GAME_CONFIG = {
    initialSpeed: 3000,     // Tốc độ ban đầu (ms)
    speedIncrement: 200,    // Tăng tốc mỗi lần
    minSpeed: 1500,         // Tốc độ tối đa
    jumpDuration: 600,      // Thời gian nhảy (ms)
    jumpHeight: 200,        // Độ cao nhảy (px)
    scoreToSpeedUp: 5,      // Điểm để tăng tốc
    solCreateDelay: 2000    // Delay tạo Sol đầu tiên
};
```

#### Độ khó:
```javascript
/* Thay đổi tần suất xuất hiện Sol - dòng 60 */
let nextSolDelay = getRandomInterval(gameSpeed * 0.8, gameSpeed * 1.2);
// 0.8 và 1.2 = khoảng thời gian xuất hiện Sol (80%-120% tốc độ game)
```

### 3. Thêm hình ảnh

1. **Thêm ảnh Jack**: Đặt file `jack.png` vào thư mục `images/`
2. **Thêm ảnh Sol**: Đặt file `sol.png` vào thư mục `images/`
3. **Kích thước đề xuất**: 
   - Jack: 60x60 pixels
   - Sol: 50x50 pixels

### 4. Thêm âm thanh

#### Trong file game.js, tìm function `playJumpSound()` (dòng 83):
```javascript
function playJumpSound() {
    // Thêm audio cho nhảy
    let jumpAudio = new Audio('sounds/jump.mp3');
    jumpAudio.play().catch(e => console.log('Audio play failed:', e));
}
```

#### Tạo thư mục `sounds/` và thêm file âm thanh:
- `jump.mp3` - Âm thanh nhảy
- `score.mp3` - Âm thanh ghi điểm
- `gameover.mp3` - Âm thanh game over

## 🚀 Chạy game

1. Mở file `index.html` trong trình duyệt web
2. Hoặc sử dụng Live Server trong VS Code

## 🔧 Tính năng nâng cao có thể thêm

1. **Power-ups**: Vật phẩm đặc biệt
2. **Multiple levels**: Nhiều màn chơi
3. **Leaderboard**: Bảng xếp hạng online
4. **Themes**: Nhiều chủ đề khác nhau
5. **Particle effects**: Hiệu ứng đặc biệt

## 📱 Responsive Design

Game đã được tối ưu cho:
- Desktop (PC/Laptop)
- Tablet
- Mobile (điện thoại)

## 🐛 Debug

Mở Console (F12) để xem debug logs:
- Tốc độ game hiện tại
- High score
- Âm thanh nhảy

## 📞 Hỗ trợ

Nếu cần hỗ trợ chỉnh sửa, hãy mô tả rõ:
1. File nào cần chỉnh sửa
2. Tính năng muốn thay đổi
3. Hiệu ứng mong muốn
