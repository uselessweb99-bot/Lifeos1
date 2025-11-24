import './globals.css'
import { LenisProvider } from './providers/lenis-provider'
import Nav from '../components/Nav'
export const metadata = { title: 'LifeOS Ultimate', description: 'Flagship LifeOS with AI and Supabase' }
export default function RootLayout({ children }) {
  return (<html lang='en'><body><LenisProvider><Nav/>{children}</LenisProvider></body></html>)
}
