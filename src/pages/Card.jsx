import { useEffect, useState } from "react";

function Card() {
  const [users, setUsers] = useState([]);
  useEffect(() => {
    fetch("https://clinixflow.onrender.com/api/doctor/list")
      .then((response) => response.json())
      .then((data) => {
        setUsers(data);
      });
  },[]);
  console.log(users);
}

export default Card;
