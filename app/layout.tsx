import type { Metadata } from 'next';
import './globals.css';
import './form.css';

export const metadata: Metadata = {
  title: 'JLPII Industries, Inc. | Engineering, Manufacturing & AI Solutions',
  description: 'JLPII Industries provides engineering consulting, manufacturing strategy, industrial automation, prototype development, and AI-driven operational excellence solutions.',
  keywords: ['JLPII Industries','engineering consulting','manufacturing engineering','industrial automation','HVAC','aluminum','copper','semiconductor','oil and gas','AI manufacturing'],
  openGraph: { title: 'JLPII Industries, Inc.', description: 'Engineering. Manufacturing. AI-driven operational excellence.', type: 'website' }
};

export default function RootLayout({children}:{children:React.ReactNode}){
  return <html lang="en"><body>{children}</body></html>;
}
