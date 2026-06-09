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