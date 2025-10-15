import { useState } from "react";

const Sidebar = ({items, handleRemoveItem}) => {
    const [cookings, setCookings] = useState([]);

    const handlePreparing = (item) =>{
        const newItem = [...cookings, item];
        setCookings(newItem);
        // console.log(newItem)
        handleRemoveItem(item.recipe_id);
    }
    

    return (
        <div className="border-1 ml-10 rounded-2xl">
            {/* want to cook  */}
            <div className="flex flex-col gap-y-3">
            <h1 className="font-bold text-2xl text-center my-2">Want to Cook : {items.length}</h1>
            <hr />
            <div>
                <div className="overflow-x-auto rounded-box border border-base-content/5 bg-base-100">
                    <table className="table">
    <thead>
      <tr>
        <th></th>
        <th>Name</th>
        <th>Time</th>
        <th>Calories</th>
      </tr>
    </thead>
    <tbody>
      {
        items.map( (item, index) => (
            <tr className="bg-gray-100 items-center">
                <th>{index+1}</th>
                <td>{item.recipe_name}</td>
                <td>{item.preparing_time} minutes</td>
                <td>{item.calories} calories</td>
                <td><button 
                key={index}
                onClick={ () => handlePreparing(item)} 
                className="btn text-black bg-[#0BE58A] rounded-3xl flex items-center justify-center mt-3"
                >Preparing
                </button></td>
            </tr>
        ))
      }
      
    </tbody>
  </table>
                </div>
            </div>
            </div>

            {/* currently cooking  */}
            <div className="flex flex-col gap-y-3 mt-5">
            <h1 className="font-bold text-2xl text-center my-2">Currently Cooking : {cookings.length}</h1>
            <hr />
            <div>
                <div className="overflow-x-auto rounded-box border border-base-content/5 bg-base-100">
                    <table className="table">
    <thead>
      <tr>
        <th></th>
        <th>Name</th>
        <th>Time</th>
        <th>Calories</th>
      </tr>
    </thead>
    <tbody>
      {
        cookings.map( (cooking, ind) => (
            <tr className="bg-gray-100 items-center">
                <th>{ind+1}</th>
                <td>{cooking.recipe_name}</td>
                <td>{cooking.preparing_time} minutes</td>
                <td>{cooking.calories} calories</td>
            </tr>
        ))
      }
      
    </tbody>
  </table>
                </div>
            </div>
            </div>
        </div>
    );
};

export default Sidebar;