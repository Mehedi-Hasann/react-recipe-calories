import Recipe from "../Recipe/Recipe";
import Sidebar from "../Sidebar/Sidebar";


const Recipes = ({recipes, handleItem, items, handleRemoveItem}) => {
    
    return (
        <div className="flex">
            <div className="grid grid-cols-2 gap-7 w-2/3">
                {
                recipes.map( recipe => <Recipe 
                    key={recipe.recipe_id} 
                    recipe={recipe} 
                    handleItem = {handleItem}
                    ></Recipe> )
                }
            </div>
            <div>
                <Sidebar 
                handleRemoveItem = {handleRemoveItem} 
                handleItem = {handleItem} 
                items = {items}></Sidebar>
            </div>
        </div>
    );
};

export default Recipes;