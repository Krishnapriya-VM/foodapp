import { useState } from "react";
import Search from "./components/Search";
import FoodList from "./components/FoodList";
import Navbar from "./components/Navbar";
import './App.css';
import Container from "./components/Container";
import InnerContainer from "./components/InnerCOntainer";
import FoodDetails from "./components/FoodDetails";

export default function App() {
  const [foodData, setFoodData] = useState([]);
  const [foodId, setFoodId] = useState("716300")
  return (
      <div className="App">
        <Navbar/>
        <Search foodData={foodData} setFoodData={setFoodData} />
        <Container>
          <InnerContainer>
              <FoodList setFoodId={setFoodId} foodData={foodData} />
          </InnerContainer>
          <InnerContainer>
              <FoodDetails foodId={foodId} />
          </InnerContainer>
        </Container>
      </div>
  )
}
