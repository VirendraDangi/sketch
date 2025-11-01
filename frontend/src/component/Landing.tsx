import { BackgroundLines } from "@/components/ui/background-lines"
import { HoverBorderGradient } from "@/components/ui/hover-border-gradient"
import { TextHoverEffect } from "@/components/ui/text-hover-effect"
import { WobbleCard } from "@/components/ui/wobble-card"
import { createBoard } from "@/utils/BoardUtil"
import { ArrowDownIcon, Share2Icon, SquarePen, Users2, Zap } from "lucide-react"
import { useNavigate } from "react-router-dom"
import Logo from "./Logo"
import { motion } from "framer-motion";


const Landing = () => {

const navigate = useNavigate();

  const handleCreateBoard = async () => {
    try {
      await createBoard(navigate);
      
    } catch (error) {
      console.error("Error creating board:", error);
    }
  }

  return (
    <div className="bg-gray-900 h-full">
      <Logo/>
      {/* First Section - Hero */}
   <section className="h-screen w-full relative">
  <BackgroundLines className="h-full w-full bg-gray-900 flex items-center justify-center flex-col px-4">

    {/* Animated Heading */}
    <motion.h2
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: "easeOut" }}
      className="bg-clip-text text-transparent text-center bg-gradient-to-b from-neutral-700 to-neutral-300 dark:from-neutral-300 dark:to-white text-2xl md:text-4xl lg:text-7xl font-sans py-2 md:py-10 relative z-20 font-bold tracking-tight"
    >
      Draw Together, Create Together
    </motion.h2>

    {/* Animated Paragraph */}
    <motion.p
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
      className="max-w-xl mx-auto text-sm md:text-lg text-neutral-400 dark:text-neutral-400 text-center mb-8"
    >
      The collaborative whiteboard that brings your ideas to life <br />
      Draw, chat, and brainstorm in real-time with your team
    </motion.p>

    {/* Animated Button */}
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.6, duration: 0.6, ease: "easeOut" }}
    >
      <HoverBorderGradient
        duration={0.5}
        containerClassName="rounded-full"
        as="button"
        onClick={handleCreateBoard}
        className="dark:bg-black cursor-pointer bg-gray-700 text-white dark:text-white flex items-center space-x-2 px-6 py-3"
      >
        <span>Start Drawing</span>
      </HoverBorderGradient>
    </motion.div>

  </BackgroundLines>
</section>
  

      {/* Second Section - Features */}
     <section className="w-full bg-gray-900 relative overflow-hidden">
  <div className="text-center px-4 py-10">
    <h1 className="text-white text-2xl sm:text-3xl lg:text-4xl font-medium mb-10">
      Everything you need to collaborate
    </h1>

    {/* Card 1 */}
    <WobbleCard
      containerClassName="min-h-[300px] w-[30vw] absolute left-10 mt-20 
      max-md:static max-md:w-[90%] max-md:mx-auto max-md:mt-6"
    >
      <h1 className="absolute top-8">
        <SquarePen color="#111827" size={30} />
      </h1>
      <h2 className="max-w-80 text-left text-base md:text-xl lg:text-3xl font-semibold tracking-[-0.015em] text-white">
        Real-time Drawing
      </h2>
      <p className="mt-4 max-w-[26rem] text-left text-base/6 text-neutral-200">
        Collaborative canvas with live feedback, where every stroke and idea appears instantly.
        Brainstorm together, sketch wireframes, or map out projects seamlessly — just like being
        in the same room, but online.
      </p>
    </WobbleCard>

    {/* Connector Line */}
    <div className="flex items-center flex-col justify-center pt-20 max-md:hidden">
      <div className="flex items-center justify-center w-8 h-8 border mb-4 border-solid opacity-80 bg-[rgb(79,79,93)] rounded-full">
        <h3 className="text-white"><ArrowDownIcon /></h3>
      </div>
      <div className="w-0.2 h-80 border border-solid opacity-80 text-gray-900"></div>
      <div className="flex items-center justify-center w-8 h-8 border mt-4 border-solid opacity-80 bg-[rgb(79,79,93)] rounded-full">
        <h3 className="text-white">01</h3>
      </div>
    </div>

    {/* Card 2 */}
    <WobbleCard
      containerClassName="min-h-[300px] w-[30vw] absolute right-10 mt-10 
      max-md:static max-md:w-[90%] max-md:mx-auto max-md:mt-10"
    >
      <h1 className="absolute top-8">
        <Zap color="#111827" size={30} />
      </h1>
      <h2 className="max-w-80 text-left text-base md:text-xl lg:text-3xl font-semibold tracking-[-0.015em] text-white">
        Lightning Fast
      </h2>
      <p className="mt-4 max-w-[26rem] text-left text-base/6 text-neutral-200">
        No lag, instant synchronization across all devices.  
        Every stroke, shape, and idea appears in real-time, making collaboration feel natural and effortless.  
        Built for speed so your creativity never gets interrupted.
      </p>
    </WobbleCard>

    <div className="flex items-center flex-col justify-center pt-4 max-md:hidden">
      <div className="w-0.2 h-80 border border-solid opacity-80 text-gray-900"></div>
      <div className="flex items-center justify-center w-8 h-8 border mt-4 border-solid opacity-80 bg-[rgb(79,79,93)] rounded-full">
        <h3 className="text-white">02</h3>
      </div>
    </div>

    {/* Card 3 */}
    <WobbleCard
      containerClassName="min-h-[300px] w-[30vw] absolute left-10 mt-10 
      max-md:static max-md:w-[90%] max-md:mx-auto max-md:mt-10"
    >
      <h1 className="absolute top-8">
        <Users2 color="#111827" size={30} />
      </h1>
      <h2 className="max-w-80 text-left text-base md:text-xl lg:text-3xl font-semibold tracking-[-0.015em] text-white">
        Any Browser
      </h2>
      <p className="mt-4 max-w-[26rem] text-left text-base/6 text-neutral-200">
        Work seamlessly across all modern browsers including Chrome, Safari, and Edge. 
        No installations or extra setup required — just open your browser and start collaborating instantly.
      </p>
    </WobbleCard>

    <div className="flex items-center flex-col justify-center pt-4 max-md:hidden">
      <div className="w-0.2 h-80 border border-solid opacity-80 text-gray-900"></div>
      <div className="flex items-center justify-center w-8 h-8 border mt-4 border-solid opacity-80 bg-[rgb(79,79,93)] rounded-full">
        <h3 className="text-white">03</h3>
      </div>
    </div>

    {/* Card 4 */}
    <WobbleCard
      containerClassName="min-h-[300px] w-[30vw] absolute right-10 mt-10 
      max-md:static max-md:w-[90%] max-md:mx-auto max-md:mt-10"
    >
      <h1 className="absolute top-8">
        <Share2Icon color="#111827" size={30} />
      </h1>
      <h2 className="max-w-80 text-left text-base md:text-xl lg:text-3xl font-semibold tracking-[-0.015em] text-white">
        Share & Join
      </h2>
      <p className="mt-4 max-w-[26rem] text-left text-base/6 text-neutral-200">
        One-click room sharing with anyone.  
        Invite teammates, friends, or collaborators instantly with a simple link—no sign-up or setup needed.  
        Jump in and start drawing together in seconds.
      </p>
    </WobbleCard>

    <div className="flex items-center flex-col justify-center pt-4 pb-10 max-md:hidden">
      <div className="w-0.2 h-80 border border-solid opacity-80 text-gray-900"></div>
    </div>
  </div>
</section>


   <section className="relative w-full py-32 px-4 bg-gradient-to-b from-gray-900 to-black overflow-hidden">
        {/* Glow effects */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] -translate-y-1/2"></div>
          <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-primary-glow/20 rounded-full blur-[120px] -translate-y-1/2"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-effect mb-6">
            {/* <Sparkles className="text-primary" size={18} /> */}
            <span className="text-xl text-neutral-300">Start collaborating today with</span>
          </div>

        
            <div className=" flex items-center justify-center">
      <TextHoverEffect text="SKETCH" duration={2} />
    </div>
         
          
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Ready to bring your <br />
            <span className="text-gradient">ideas to life?</span>
          </h2>
          
          <p className="text-lg md:text-xl text-neutral-400 mb-10 max-w-2xl mx-auto">
            Join thousands of teams using our collaborative whiteboard to brainstorm, design, and create together.
          </p>
          
     
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full bg-black border-t border-neutral-800 py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <SquarePen className="text-primary" size={24} />
             <div className="w-[10rem]">
      <TextHoverEffect  text="SKETCH" duration={1} />
</div>
            </div>
            
            <p className="text-neutral-500 text-sm">
              © 2025 DrawTogether. Built for collaboration.
            </p>
            
            <div className="flex gap-6 text-sm text-neutral-400">
              <a href="#" className="hover:text-primary transition-colors">Privacy</a>
              <a href="#" className="hover:text-primary transition-colors">Terms</a>
              <a href="#" className="hover:text-primary transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </footer>

    </div>
  )
}

export default Landing