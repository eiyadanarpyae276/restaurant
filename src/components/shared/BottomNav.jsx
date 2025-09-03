import React,{useState} from 'react';
import { FaHome } from "react-icons/fa";
import { MdOutlineReorder } from "react-icons/md";
import { MdTableBar } from "react-icons/md";
import { CiCircleMore } from "react-icons/ci";
import {BiSolidDish} from "react-icons/bi";
import {useNavigate,useLocation} from "react-router-dom";
import Modal from './Modal';
import { useDispatch } from 'react-redux';
import { setCustomer } from '../../redux/slices/customerSlice';
import { FiPlusCircle } from 'react-icons/fi';

function BottomNav() {
  
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const [isModalOpen,setIsModalOpen] = useState(false);
  const [name,setName] = useState();
  const [phone,setPhone] = useState();

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);



  const isActive = (path) => location.pathname === path;

  const handleCreateOrder = () => {
    // send data to store 
    dispatch(setCustomer({name,phone}));
    navigate("/table");
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white p-2 h-16 flex justify-around">
      


      <button 
        disabled={isActive("/table") || isActive("/menu")}
        onClick={openModal} className="absolute right-5 bg-[#F6B100] text-[#f5f5f5] rounded-full p-3 flex items-center" 
      >
        <FiPlusCircle className="inline mr-2" size={30} /><p>New Order</p>
      </button>

      <Modal isOpen={isModalOpen} onClose={closeModal} title="Create Order">
        <div>
          <label className="block text-[#ababab] mb-2 text-sm font-medium">Customer Name</label>
          <div className="flex items-center rounded-lg p-3 px-4 bg-[#1f1f1f]">
            <input type="text" name="" value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter customer name" id="" className="bg-transparent flex-1 text-white focus:outline-none"/>
          </div>
        </div>

        <div>
          <label className="block text-[#ababab] mt-3 mb-2 text-sm font-medium">Customer Phone</label>
          <div className="flex items-center rounded-lg p-3 px-4 bg-[#1f1f1f]">
            <input type="number" name="" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+95 999999999" id="" className="bg-transparent flex-1 text-white focus:outline-none"/>
          </div>
        </div>

        <button onClick={handleCreateOrder} className="w-full bg-[#f68100] text-[#f5f5f5] rounded-lg py-3 mt-8 hover:bg-yellow-700">
          Create Order
        </button>
      </Modal>

    </div>
  )
}

export default BottomNav