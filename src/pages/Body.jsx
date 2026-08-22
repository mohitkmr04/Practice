import { useState } from "react";

const add = (a, b) => {
  return a + b;
};

const foods = [
  {
    id: 1,
    name: "Pizza",
  },
  {
    id: 2,
    name: "Shake",
  },
  {
    id: 3,
    name: "Drink",
  },
  {
    id: 4,
    name: "Sandwich",
  },
];

const FoodCard = ({ food }) => {
  return (
    <div className="bg-slate-100 py-3 px-5 my-3 rounded-md border-l-[5px] border-indigo-600 transition-all duration-200 hover:bg-slate-200 hover:translate-x-1">
      <h2>{food.name}</h2>
    </div>
  );
};

const Body = () => {
  // let count = 10;
  const [count, setCount] = useState(7);
  const [name, setName] = useState("Rahul");
  return (
    
    <div className="bg-white p-6 my-6 rounded-lg border border-slate-200">
      <div>
        <h1>{count}</h1>
        <h1>{name}</h1>
        <button className = "bg-green-300 rounded-sm p-1 cursor-pointer" onClick={()=>{
          setName("Tony");
        }}>Change the name</button>
        <button className = "bg-green-300 rounded-sm p-1 cursor-pointer" onClick={()=>{
          // count++;
          setCount(count+1);
          console.log(count);
        }}>Increase</button>
        <button className = "bg-green-300 rounded-sm ml-4.5 p-1 cursor-pointer" onClick={()=>{
          // count++;
          setCount(count-1);
          console.log(count);
        }}>Decrease</button>
      </div>
      <h1>{add(3, 6)}</h1>

      <hr className="border-0 border-t border-slate-200 my-5" />

      {foods.map((food) => (
        <FoodCard
        key={food.id}
        food={food}
        />
      ))}
      
    </div>
  
  );
};

export default Body;