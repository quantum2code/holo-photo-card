import Card from "./Components/Card";

function App() {
  return (
    <div className="w-screen h-screen flex justify-center items-center dotted-grid">
      <Card
        name="QuantumCode21"
        tagLine="YOLO"
        imgPath="./profile.jpg"
        showStamp={false}
      />
    </div>
  );
}

export default App;
