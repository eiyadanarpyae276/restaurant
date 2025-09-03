import { useState } from "react";


export default function CreateItemModal({ open, onClose, onSave }) {
  const [name, setName] = useState("");
  const [image, setImage] = useState(null);
  const [ price, setPrice] = useState(null);

  const handleSave = () => {
    if (!name.trim()) {
      alert("Item name is required!");
      return;
    }
    const categoryData = {
      name,
      image,
      price
    };
    onSave(categoryData);
    setName("");
    setImage(null);
    setPrice("");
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
          <h2 className="text-xl font-bold">Create New Item</h2>
        </div>
        <div className="grid gap-4 py-4">
          <div className="space-y-2">
            <label htmlFor="name" className="block">Item Name</label>
            <input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter item name"
              className="w-full bg-slate-200 px-4 py-2 rounded-lg focus:outline-none"
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="image" className="block">Item Image</label>
            <input
              id="image"
              type="file"
              accept="image/*"
              onChange={(e) => setImage(e.target.files[0])}
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="name" className="block">Item Price</label>
            <input
              id="price"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="Enter item price"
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
