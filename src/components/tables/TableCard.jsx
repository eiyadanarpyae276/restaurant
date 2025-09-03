import React from 'react';
import { getBgColor } from '../../utils';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { updateTable } from '../../redux/slices/customerSlice';
import { MdOutlineTableBar } from 'react-icons/md';
import { GiWoodenChair } from 'react-icons/gi';


function TableCard({key,name,status,initials,seats}) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const handleClick = (name) => {
    if(status === "Booked") return;
    dispatch(updateTable({tableNo: name}))
    navigate("/menu");
  };

  return (
    <div onClick={() => handleClick(name)} key={key} className="w-[300px] hover:bg-gray-300 bg-white p-4 rounded-lg cursor-pointer">
      <div className="flex items-center justify-between px-1">
        <h1 className="text-gray-600 text-xl font-semibold">{name}</h1>
        <p className={`${status === "Booked" ? "text-green-600 bg-[#2e4a40]" : "bg-[#664a04] text-white"} px-2 py-1 rounded-lg`}>{status}</p>
      </div>

      <div className="flex flex-col items-center justify-center mt-5 mb-7">
        <h1 className={`text-white rounded-full p-5 text-xl`} style={{backgroundColor : getBgColor()}}>
          {initials}
        </h1>

        <div className="flex items-center justify-center text-gray-600 text-4xl mt-5">
          <GiWoodenChair />
          <MdOutlineTableBar/>
          <GiWoodenChair />
        </div>

      </div>

      <p className="text-gray-700 text-xs">Seats: <span className="text-gray-500">{seats}</span></p>
    </div>
  )
}

export default TableCard