import React {useState,useEffect}from "react";


const Practise = () => {
  const [isWide, setIswide] = useState();

  useEffect(() => {
    setIsWide(window.innerWidth >= 768);
  });

  return (
    <div>
      <p style={{ color: isWide ? "red" : "blue" }}>Hello Fita</p>
    </div>
  );
};

export default Practise;
