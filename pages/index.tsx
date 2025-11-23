import Head from 'next/head'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Tools from '@/components/Tools'
import Features from '@/components/Features'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <Head>
        <title>PDF Tools - Modern PDF Solutions</title>
        <meta name="description" content="Professional PDF tools for all your needs" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <div className="app">
        <Header />
        <Hero />
        <Tools />
        <Features />
        <Footer />
      </div>
    </>
  )
}
