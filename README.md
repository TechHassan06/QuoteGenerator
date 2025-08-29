# Quote Generator

A simple and elegant **Quote of the Day Generator** built with **HTML, CSS, and JavaScript**.  
Fetches random quotes from the [ZenQuotes API](https://zenquotes.io/) and allows users to tweet them instantly.  

---


## 📸 Screenshots
<img width="1366" height="768" alt="image" src="https://github.com/user-attachments/assets/a65ac99c-57cf-43ba-9798-af68fb5e6836" />
<img width="1366" height="768" alt="image" src="https://github.com/user-attachments/assets/68c44115-5c13-455f-a235-67727e545864" />
<img width="1366" height="768" alt="image" src="https://github.com/user-attachments/assets/1c88bd81-c6b1-428e-ac37-f17445db47e9" />




---

## 💡 Features

- Fetches **random quotes** from ZenQuotes API
- **CORS proxy integration** to handle API requests from the browser
- **Tweet a quote** directly via Twitter
- **Responsive design** with modern card UI
- Easy-to-use **"New Quote"** button

---

## ⚙️ Technologies Used

- **HTML5**
- **CSS3** (Flexbox & Google Fonts)
- **JavaScript (ES6+)**
- **ZenQuotes API**
- **CORS Proxy** (`https://corsproxy.io/`)

---

## 📌 How It Works

1. When the page loads, a quote is fetched using the ZenQuotes API through a CORS proxy.  
2. Clicking **New Quote** fetches another random quote.  
3. Clicking **Tweet** opens a pre-filled Twitter share window.


const proxy = "https://corsproxy.io/?" + url + "?t=" + Date.now();
// Proxy ensures CORS headers are added and each request is unique
