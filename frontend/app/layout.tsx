import './globals.css'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
    title: 'Quantum OpenAI Chatbot',
    description: 'Develop and visualize quantum circuits with GPT-4o',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en">
            <body className={`${inter.className} bg-slate-950 text-white`}>{children}</body>
        </html>
    )
}