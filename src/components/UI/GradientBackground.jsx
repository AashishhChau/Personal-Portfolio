export default function GradientBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-void">
      <div className="absolute inset-0 grid-overlay opacity-60" />
      <div className="absolute -top-40 -left-40 h-[32rem] w-[32rem] rounded-full bg-violet/25 blur-[120px] animate-drift" />
      <div className="absolute top-1/3 -right-40 h-[28rem] w-[28rem] rounded-full bg-cyan/20 blur-[130px] animate-drift-slow" />
      <div className="absolute bottom-0 left-1/4 h-[26rem] w-[26rem] rounded-full bg-pink/20 blur-[120px] animate-drift" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-void/40 to-void" />
    </div>
  )
}
