# Laravel 12 + React.js + Inertia.js + Gemini AI Chat Search

A modern AI-powered web application built with **Laravel 12**, **React.js**, and **Inertia.js** using **Google Gemini AI** for intelligent chat and search functionality.

---

## 🚀 Tech Stack

- **Backend:** Laravel 12
- **Frontend:** React.js
- **Bridge:** Inertia.js
- **AI Integration:** Google Gemini API
- **Styling:** Tailwind CSS
- **Database:** MySQL 
- **Authentication:** Laravel Breeze / Sanctum

---

## 📦 Features

- Laravel 12 backend API
- React.js frontend with Inertia.js SPA experience
- Google Gemini AI chat integration
- AI-powered search assistant
- Real-time chat interface
- Responsive UI with Tailwind CSS
- Authentication system
- Clean project structure
- RESTful architecture

---

## 📁 Project Structure

```bash
project-root/
├── app/
├── bootstrap/
├── config/
├── database/
├── public/
├── resources/
│   ├── js/
│   │   ├── Components/
│   │   ├── Pages/
│   │   ├── Layouts/
│   │   └── app.jsx
│   └── css/
├── routes/
├── storage/
├── tests/
└── vite.config.js
```

---

# ⚙️ Installation

## 1. Clone Repository

```bash
git clone https://oneil1198@bitbucket.org/oneil1198/ai-chat-google-gemini.git

cd project-name
```

---

## 2. Install PHP Dependencies

```bash
composer install
```

---

## 3. Install Node Dependencies

```bash
npm install
```

---

## 4. Create Environment File

```bash
cp .env.example .env
```

Generate application key:

```bash
php artisan key:generate
```

---

## 5. Configure Database

Update your `.env` file:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=your_database
DB_USERNAME=root
DB_PASSWORD=
```

Run migrations:

```bash
php artisan migrate
```

---

# 🤖 Google Gemini AI Setup

## 1. Get Gemini API Key

Create an API key from:

- https://ai.google.dev/

---

## 2. Add API Key to `.env`

```env
GEMINI_API_KEY=your_google_gemini_api_key
```

---

## 3. Install Laravel HTTP Client (Optional)

# 🧠  Chat Controller Example

Create controller:

```bash
php artisan make:controller AiChatController
```

------

# ⚛️ React + Inertia Chat Page

Example React component:

```jsx
import React, { useState } from 'react'

import Header from '@/components/custom/header'
import ChatInput from '@/components/custom/chatinput'
import Sidebar from '@/components/custom/sidebar'
import Overview from '@/components/custom/overview'

export default function Chatbot() {

    const [question, setQuestion] = useState('')
    const [isLoading, setIsLoading] = useState(false)

    const [messages, setMessages] = useState([])

    const handleSubmit = async (text) => {

        const message = text || question

        if (!message?.trim()) {
            return
        }

        setIsLoading(true)

        try {

            // Add user message instantly
            setMessages((prev) => [
                ...prev,
                {
                    role: 'user',
                    content: message,
                },
            ])

            const response = await fetch('/ai-chat', {

                method: 'POST',

                headers: {

                    'Content-Type': 'application/json',

                    'X-CSRF-TOKEN': document
                        .querySelector('meta[name="csrf-token"]')
                        ?.getAttribute('content'),
                },

                body: JSON.stringify({
                    message,
                }),
            })

            const data = await response.json()

            // Add AI response
            setMessages((prev) => [
                ...prev,
                {
                    role: 'assistant',
                    content: data.reply,
                },
            ])

            setQuestion('')

        } catch (error) {

            console.error(error)

        } finally {

            setIsLoading(false)
        }
    }


    return (
        <>
            <div className="flex h-screen overflow-hidden">

                <Sidebar />

                <div className="flex-1 flex flex-col">

                    <Header />

                    <div className="flex flex-col min-w-0 gap-6 flex-1 overflow-y-scroll pt-4">
                        <Overview messages={messages} />
                    </div>

                    <ChatInput
                        question={question}
                        setQuestion={setQuestion}
                        onSubmit={handleSubmit}
                        isLoading={isLoading}
                    />

                </div>
            </div>
        </>)
}
```

---

# ▶️ Run Development Server

Start Laravel server:

```bash
php artisan serve
```

Start Vite:

```bash
npm run dev
```

---

# 🏗️ Build for Production

```bash
npm run build
```

---

# 🔒 Environment Variables

```env
APP_NAME="Laravel AI Chat"
APP_ENV=local
APP_KEY=
APP_DEBUG=true
APP_URL=http://127.0.0.1:8000

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=laravel_ai
DB_USERNAME=root
DB_PASSWORD=

GEMINI_API_KEY=your_api_key
```

---

# 📸 Screenshots

Add your screenshots here:

```md
![Dashboard](screenshots/dashboard.png)
![AI Chat](screenshots/chat.png)
```

---

# 🧪 Testing

```bash
php artisan test
```

---

# 📚 Useful Commands

```bash
php artisan optimize
php artisan config:clear
php artisan cache:clear
php artisan route:clear
```

---

# 🌐 API Reference

## Chat Endpoint

```http
POST /ai-chat
```

### Request Body

```json
{
  "message": "Hello AI"
}
```

### Response

```json
{
  "response": "Hello! How can I help you today?"
}
```

---

# 📌 Future Improvements

- Streaming AI responses
- Chat history storage
- User conversations
- AI search indexing
- Voice input support
- Markdown rendering
- Multi-model AI support

---

# 👨‍💻 Author

Developed using Laravel 12, React.js, Inertia.js, and Google Gemini AI.

---

# 📄 License

This project is open-sourced software licensed under the MIT license.

