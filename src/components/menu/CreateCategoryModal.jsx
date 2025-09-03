import { useState } from "react";


export default function CreateCategoryModal({ open, onClose, onSave }) {
  const [name, setName] = useState("");
  

  const handleSave = () => {
    if (!name.trim()) {
      alert("Category name is required!");
      return;
    }
    const categoryData = {
      name
    };
    onSave(categoryData);
    setName("");
    onClose();
  };

  return (
    <div open={open}>
      <div className="bg-white rounded-2xl p-6 w-[400px] shadow-xl relative">
        {/* Close Button */}
        <button
          className="absolute top-4 right-4 text-gray-500 hover:text-red-600"
          onClick={onClose}
        >
          ✕
        </button>
        <div>
          <h2 className="text-xl font-bold">Create New Category</h2>
        </div>
        <div className="grid gap-4 py-4">
          <div className="space-y-2">
            <label htmlFor="name" className="block">Category Name</label>
            <input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter category name"
              className="w-full bg-slate-200 px-4 py-2 rounded-lg focus:outline-none"
            />
          </div>
        </div>

        <div className="flex justify-between items-center">
          <button onClick={onClose} className="bg-red-500 text-[#f5f5f5] px-3 py-2 rounded-lg">
            Cancel
          </button>
          <button onClick={handleSave} className="bg-green-500 text-[#f5f5f5] px-3 py-2 rounded-lg">
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
