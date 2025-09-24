import React, { useState } from "react";

export const Todo = () => {
  const [data, setdata] = useState(""); // input ke liye empty string
  const [shoedata, setshowdata] = useState([]); // list ke liye empty array
  const [mesage, setmesage] = useState("");

  const handlechange = () => {
    if (data === "") {
      setmesage("Please enter your task !");
    } else {
      setshowdata([...shoedata, data]);
      setdata(""); 
      setmesage(""); // ✅ task add hone par message clear ho jaye
    }
  };

  // ✅ delete function (specific index remove karega)
  const handledelete = (index) => {
    const newList = shoedata.filter((_, i) => i !== index);
    setshowdata(newList);
  };

  return (
    <div className="body">
      <div className="todo">
        <div className="header">
          <h1 className="h1">Todo App</h1>
        </div>

        {/* ✅ message sirf tab show hoga jab mesage me kuch likha ho */}
        {mesage && <h2 className="text-red-500 ml-20">{mesage}</h2>}

        <div className="inputdiv">
          <input
            type="text"
            placeholder="Add your task"
            className="input"
            value={data}
            onChange={(e) => setdata(e.target.value)}
          />
        </div>

        <div className="btndiv">
          <button className="btn" onClick={handlechange}>
            Add task
          </button>
        </div>

        <div className="mt-4 space-y-2">
          {shoedata.length > 0 &&
            shoedata.map((item, index) => (
              <div
                key={index}
                className="p-2 bg-green-200 rounded mb-2 flex items-center"
              >
                <span className="flex-1">{item}</span>

                <button className="ml-4 bg-yellow-600 w-20 h-10 text-white rounded font-bold">
                  Edit
                </button>

                {/* ✅ ab ye specific item delete karega */}
                <button
                  className="ml-4 bg-red-600 w-20 h-10 rounded text-white font-bold"
                  onClick={() => handledelete(index)}
                >
                  Delete
                </button>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};
