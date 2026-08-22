import { useState } from "react";

const isLoggedIn = !true;
const name = "World";

const Header = () => {
  const [isLogin, setIsLogin] = useState(false);
  return (
    <div className="bg-gradient-to-br from-indigo-600 to-violet-600 p-[30px] text-white rounded-lg text-center">
      <h1 className="m-0 mb-2.5 text-[2.5rem] font-bold">
        Hello {name}
      </h1>

      <h2>{isLogin?"Welcome":"Login"}</h2>
      <button className="bg-green-300 rounded-sm p-1 cursor-pointer" onClick = {() => setIsLogin(!isLogin)}>{isLogin ? "Logout" : "Login"}</button>
    </div>
  );
};

export default Header;