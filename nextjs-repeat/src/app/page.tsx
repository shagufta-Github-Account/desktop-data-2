import Image from "next/image";

export default function Home() {

  let name: string = "adeena";
  const myfunction = () => {
    name = "safwaan";
    console.log(name);
  }
  return (
    <div className="h-screen flex flex-col justify-center items-center">
      <h1>wellcome{name}</h1>
      <button onClick={myfunction}>click me</button>

    </div>
    
  );
}
