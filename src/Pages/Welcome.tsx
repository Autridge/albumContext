import welcomeImg from "../assets/welcome-img.png";
export default function Welcome() {
  return (
    <div className="px-60 py-30 flex gap-15">
      <div>
        <img src={welcomeImg} alt="illustration " />
      </div>
      <div className="flex flex-col items-center justify-center">
        <h1 className="text-8xl font-display italic font-bold">Welcome</h1>
        <p className="">This is a simple fake music album repository </p>
        <p className="mt-10 text-2xl mb-1">How should we call you</p>
        <input type="text" name="" placeholder="Input your name" />
      </div>
      <div></div>
    </div>
  );
}
