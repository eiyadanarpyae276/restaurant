import React,{useRef, useState} from 'react';
import { items } from '../../constants';
import { FaShoppingCart } from 'react-icons/fa';
import { useDispatch } from 'react-redux';
import { addItems } from '../../redux/slices/cartSlice';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import CreateCategoryModal from './CreateCategoryModal';
import CreateItemModal from './CreateItemModal';

function MenuContainer() {

  const [selected, setSelected] = useState(items[0]);
  const [itemCount,setItemCount] = useState(0);
  const [itemId,setItemId] = useState();
  const dispatch = useDispatch();

  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -300 : 300,
        behavior: 'smooth',
      });
    }
  };


  const increment = (id) => {
    setItemId(id);
    if(itemCount >= 4) return
    setItemCount((prev) => prev + 1);
  };

  const decrement = (id) => {
    setItemId(id);
    if(itemCount <= 0) return
    setItemCount((prev) => prev - 1);
  };

  const handleAddToCart = (item) => {
    if(itemCount === 0) return;

    const {name,price} = item;
    const newObj = {
      id: Date.now(),
      name,
      image: item.image,
      pricePerQuantity:price, 
      quantity: itemCount,
      price:price * itemCount};

    dispatch(addItems(newObj));
    setItemCount(0);
  }

  const [cateModalOpen, setCateModalOpen] = useState(false);

  const handleSaveCategory = (data) => {
    console.log("New category:", data);
    // send to backend or update state here
  };

  const [itemModalOpen, setItemModalOpen] = useState(false);

  const handleSaveItem = (data) => {
    console.log("New category:", data);
    // send to backend or update state here
  };

  return (
    <>
      <div>
        <div className="relative px-6 py-4">
          <h2 className="text-gray-600 text-lg font-semibold px-4 mb-2">Category</h2>

          {/* Scroll Buttons */}
          <button
            onClick={() => scroll('left')}
            className="absolute right-10 top-1/2 transform -translate-y-1/2 z-10 p-2 bg-white shadow rounded-full"
          >
            <ChevronLeft size={20} />
          </button>

          <button
            onClick={() => scroll('right')}
            className="absolute right-0 top-1/2 transform -translate-y-1/2 z-10 p-2 bg-white shadow rounded-full"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        <div
          ref={scrollRef}
          className="flex overflow-x-auto space-x-4 px-12 scrollbar-hide"
        >
          <button onClick={() => setCateModalOpen(true)} className="min-w-[150px] bg-[#226769] bg-opacity-50 text-lg font-semibold rounded-lg border border-dashed border-black">
            + Add Category
          </button>
          
          {items.map((item) => (
            <div
              key={item.id}
              className={`min-w-[150px] flex-shrink-0 border ${
                selected.id === item.id ? 'bg-[#a3ddde] border-[#608da3] bg-opacity-30' : 'bg-white border-gray-300 bg-opacity-0'
              } rounded-xl p-4 cursor-pointer shadow-sm transition hover:shadow-md`}
              onClick={() => {
                setSelected(item);
                setItemId(0);
                setItemCount(0);
              }}
            >
              <div className="flex flex-col items-center text-center">
                <h3 className="font-semibold text-sm text-gray-800">{item.name}</h3>
                <p className="text-xs text-gray-500">{item.items.length} items</p>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Add category Modal */}
      {cateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <CreateCategoryModal
          open={cateModalOpen}
          onClose={() => setCateModalOpen(false)}
          onSave={handleSaveCategory}
        />
        </div>
      )}

      <hr className="border-t border-dashed border-[#2a2a2a]  mt-4"/>

      <div className="grid grid-cols-4 gap-4 px-10 py-4 w-[100%] h-[550px]  overflow-y-scroll scrollbar-hide">
        <button onClick={() => setItemModalOpen(true)} className="bg-[#226769] bg-opacity-50 text-lg font-semibold h-[300px] rounded-lg border border-dashed border-black">
          + Add Item
        </button>

        {
          selected?.items.map((item) => {
            return (
              <div key={item.id} className="h-[300px] flex flex-col items-start justify-between p-4 rounded-lg cursor-pointer bg-[#a3ddde] bg-opacity-40 hover:bg-[#a3ddde] relative">
                <button onClick={() => handleAddToCart(item)} className="text-[#1c1c18] p-2 rounded-lg cursor-pointer absolute right-0" ><FaShoppingCart size={25}/></button>

                <div className="mt-8 grid self-center">
                  <img src={item.image} alt={item.name} className="w-[150px] h-[150px] rounded-lg"/>
                </div>

                <h1 className="text-gray-600 text-lg font-semibold">{item.name}</h1>

                <div className="flex items-center justify-between w-full">
                  <p className="text-gray-500 text-lg font-bold">${item.price}</p>

                  <div className="flex items-center justify-between bg-[#226769] px-3 py-2 rounded-lg gap-6">
                    <button onClick={() => decrement(item.id)} className="text-yellow-500 text-2xl">&minus;</button>
                    <span className="text-white">{item.id === itemId ? itemCount : "0"}</span>
                    <button onClick={() => increment(item.id)} className="text-yellow-500 text-2xl">&#43;</button>
                  </div>
                </div>

              </div>
            ) 
          })
        }
        
        

      </div>
        
      {/* Add item Modal */}
      {itemModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <CreateItemModal
          open={itemModalOpen}
          onClose={() => setItemModalOpen(false)}
          onSave={handleSaveItem}
        />
        </div>
      )}
      


    </>
  )
}

export default MenuContainer