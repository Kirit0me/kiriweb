// app/layout.jsx
import { Lora } from 'next/font/google';
import './globals.css';

// Load Lora - Optimized for long-form book reading and editorial typography
const lora = Lora({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-lora',
});

export const metadata = {
  title: 'kirit0me',
  description: 'dev // cybersec // creative archive',
  icons: {
    icon: '/icon.svg',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={lora.variable}>
      <body className={`${lora.className} bg-black text-slate-100 antialiased selection:bg-purple-900 selection:text-purple-200 min-h-screen`}>
        {children}
      </body>
    </html>
  );
}