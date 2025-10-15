import { useEffect, useState } from "react";
import "./App.css";
import Header from "./Components/Header/Header";
import Navbar from "./Components/Navbar/Navbar";
import Ourrecipe from "./Components/OurRecipe/Ourrecipe";
import Recipes from "./Components/Recipes/Recipes";
import toast, { Toaster } from "react-hot-toast";

function App() {
  const [recipes, setRecipes] = useState([]);
  const [items, setItems] = useState([]);

  useEffect(() => {
    fetch("recipe.json")
      .then((res) => res.json())
      .then((data) => setRecipes(data));
  }, []);


  const handleItem = (item) => {
    const isValid = items.find((value) => value.recipe_id === item.recipe_id);
    if (!isValid) {
      const newItem = [...items, item];
      setItems(newItem);
      
    } else {
      toast.error("Already Exist", {
  style: {
    background: "rgba(0, 0, 0, 0.7)",
color: "#fff",
timer: 3000, 
  },
});
    }
  };
  const handleRemoveItem = (id) => {
    const remaining = items.filter((item) => item.recipe_id !== id);
    setItems(remaining);
  };

  //  console.log(recipes)
  return (
    <>
      <div className="p-10">
        <Navbar></Navbar>
        <Header></Header>
        <Ourrecipe></Ourrecipe>
        <Recipes
          handleRemoveItem={handleRemoveItem}
          items={items}
          recipes={recipes}
          handleItem={handleItem}
        ></Recipes>
        <Toaster position="top-right" reverseOrder={false} />
      </div>
    </>
  );
}

export default App;
