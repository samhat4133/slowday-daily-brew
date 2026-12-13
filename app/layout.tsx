import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {
 title: 'SLOWDAY — Coffee for the unhurried',
 description: 'A warm, interactive Daily Brew coffee shop menu — a student frontend project.',
 applicationName: 'SLOWDAY — Daily Brew',
 authors: [{ name: 'Қуанбай Самғат' }]
};
export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
 return <html lang="en"><body>{children}</body></html>;
}
