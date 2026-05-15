import welcomeImg from "../assets/welcome-img.png";
import { useNavigate } from "react-router-dom";
import { useAlbums } from "../context/AlbumContext";
export default function Welcome() {
  const navigate = useNavigate();
  const { userName, setUserName } = useAlbums();

  function handleSubmit(e) {
    e.preventDefault();
    console.log("from Welcome", userName);
    navigate("app");
  }
  return (
    <div className="px-60 py-30 flex gap-15">
      <div>
        <img src={welcomeImg} alt="illustration " />
      </div>
      <div className="flex flex-col items-center justify-center">
        <h1 className="text-8xl font-display italic font-bold">Welcome</h1>
        <p className="">This is a simple fake music album repository </p>
        <p className="mt-10 text-2xl mb-1">How should we call you :) </p>
        <form className="flex items-center gap-2" onSubmit={handleSubmit}>
          <input
            type="text"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            name=""
            placeholder="Input your name"
          />

          <button>Let's Gooo</button>
        </form>
      </div>
      <div></div>
    </div>
  );
}
