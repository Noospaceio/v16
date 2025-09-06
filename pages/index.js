import dynamic from 'next/dynamic'
const Noospace = dynamic(() => import('../components/Noospace'), { ssr: false })

export default function Home() {
  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    const mode = params.get('mode');
    if (mode) {
      window.location.href = '/app' + (mode ? ('?mode=' + mode) : '');
    }
  }
  return <Noospace />
}
