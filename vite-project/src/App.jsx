import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Navigation from "./components/Navigation";
import Feed from "./components/Feed";
import Friends from "./components/Friends";
import Posts from "./components/Posts";
import BottomNav from "./components/BottomNav";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div className="flex min-h-screen w-full items-center justify-center md:flex-row">
        <main className="flex min-h-screen w-full">
          <Navigation />
          <Feed />
          <Friends />
          <BottomNav />
        </main>
      </div>
    </>
  );
}

export default App;
