import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { WavyBackground } from './components/ui/wavy-background'
import { BackgroundGradientAnimation } from './components/ui/background-gradient-animation'
import { BackgroundRippleEffect } from './components/ui/background-ripple-effect'
import ConversationDemo from './components/ui/ConversationDemo'
import ChatUi  from './components/ui/ChatUi'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    {/* <WavyBackground/> */}

     {/* <BackgroundGradientAnimation>
      <div className="absolute z-50 inset-0 flex items-center justify-center text-white font-bold px-4 pointer-events-none text-3xl text-center md:text-4xl lg:text-7xl">
        <p className="bg-clip-text text-transparent drop-shadow-2xl bg-gradient-to-b from-white/80 to-white/20">
          Gradients X Animations
        </p>
      </div>
    </BackgroundGradientAnimation> */}




     {/* <div className="relative flex min-h-screen w-full flex-col items-start justify-start overflow-hidden">
      <BackgroundRippleEffect/>
      <div className="mt-60 w-full">
        <h2 className="relative z-10 mx-auto max-w-4xl text-center text-2xl font-bold text-neutral-800 md:text-4xl lg:text-7xl dark:text-neutral-100">
          Interactive Background Boxes Ripple Effect
        </h2>
        <p className="relative z-10 mx-auto mt-4 max-w-xl text-center text-neutral-800 dark:text-neutral-500">
          Hover over the boxes above and click.To be used on backgrounds of hero
          sections OR Call to Action sections. I beg you don&apos;t use it
          everywhere.
        </p>
      </div>
    </div> */}


    {/* <ConversationDemo/> */}

<ChatUi/>




    </>
  )
}

export default App
