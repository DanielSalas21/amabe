import Buttons from "./Buttons";
import Logo from "./Logo";

export default function Home() {
  return (
    <div className="flex flex-col items-center gap-4 w-full py-4">
      <Logo width={150} height={75} fill='#481b24' />
      <p className="font-bold text-lg">¡Síguenos en nuestras redes!</p>
      <Buttons />
    </div>
  );
}
