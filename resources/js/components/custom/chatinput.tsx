import { useState } from 'react'
import { motion } from 'framer-motion'
import { toast } from 'sonner'

import { Textarea } from '../ui/textarea'
import { Button } from '../ui/button'
import { ArrowUpIcon } from './icons'

import { cx } from 'classix'

interface ChatInputProps {
    question: string
    setQuestion: (question: string) => void
    onSubmit: (text?: string) => Promise<void>
    isLoading: boolean
}

const suggestedActions = [
    {
        title: 'How is the weather',
        label: 'in Vienna?',
        action: 'How is the weather in Vienna today?',
    },
    {
        title: 'Tell me a fun fact',
        label: 'about pandas',
        action: 'Tell me an interesting fact about pandas',
    },
]

const ChatInput = ({

    question = '',

    setQuestion,

    onSubmit,

    isLoading,

}: ChatInputProps) => {

    const [showSuggestions, setShowSuggestions] = useState(true)

    const handleSubmit = async (text?: string) => {

        const finalText = text || question

        if (!finalText?.trim()) {
            return
        }

        if (isLoading) {
            toast.error('Please wait for AI response')
            return
        }

        try {

            setShowSuggestions(false)

            await onSubmit(finalText)

            setQuestion('')

        } catch (error) {

            toast.error('Something went wrong')
        }
    }

    return (
        <div className="flex mx-auto px-4 bg-background pb-4 md:pb-6 gap-2 w-full md:max-w-3xl">
            <div className='relative w-full flex flex-col gap-4'>
                {showSuggestions && (
                    <div className="hidden md:grid sm:grid-cols-2 gap-2 w-full">

                        {suggestedActions.map((suggestedAction, index) => (

                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 20 }}
                                transition={{ delay: 0.05 * index }}
                                className={index > 1 ? 'hidden sm:block' : 'block'}
                            >

                                <Button
                                    variant="ghost"
                                    onClick={() =>
                                        handleSubmit(suggestedAction.action)
                                    }
                                    className="
                                    text-left border rounded-xl
                                    px-4 py-3.5 text-sm flex-1
                                    gap-1 sm:flex-col w-full
                                    h-auto justify-start items-start
                                "
                                >

                                    <span className="font-medium">
                                        {suggestedAction.title}
                                    </span>

                                    <span className="text-muted-foreground">
                                        {suggestedAction.label}
                                    </span>

                                </Button>

                            </motion.div>
                        ))}

                    </div>
                )}

                <input
                    type="file"
                    className="
                    fixed -top-4 -left-4
                    size-0.5 opacity-0
                    pointer-events-none
                "
                    multiple
                    tabIndex={-1}
                />

                <Textarea
                    placeholder="Send a message..."
                    className={cx(
                        `
                    min-h-[24px]
                    max-h-[calc(75dvh)]
                    overflow-hidden
                    resize-none
                    rounded-xl
                    text-base
                    bg-muted
                    border-input
                    `
                    )}
                    value={question}
                    disabled={isLoading}
                    onChange={(e) => setQuestion(e.target.value)}
                    rows={3}
                    autoFocus
                    onKeyDown={async (event) => {

                        if (
                            event.key === 'Enter' &&
                            !event.shiftKey
                        ) {

                            event.preventDefault()

                            await handleSubmit()
                        }
                    }}
                />

                <Button
                    className="
                    rounded-full
                    p-1.5
                    h-fit
                    absolute
                    bottom-2
                    right-2
                    m-0.5
                    border
                    dark:border-zinc-600
                "
                    onClick={() => handleSubmit()}
                    disabled={
                        !question?.trim() || isLoading
                    }
                >

                    <ArrowUpIcon size={14} />

                </Button>
            </div>
        </div>
    )
}
export default ChatInput;