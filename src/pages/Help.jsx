import React, { useRef, useState } from 'react';
import Header from '../components/shared/Header';
import Sidebar from '../components/shared/Sidebar';
import { IoIosArrowDown } from 'react-icons/io';

const AccordionItem = ({ title, content, isOpen, onToggle }) => {
  const contentRef = useRef();

  return (
    <div className="w-full border rounded-2xl mb-4 bg-gray-300 shadow-sm transition-all">
      <button
        onClick={onToggle}
        className="w-full px-6 py-4 flex justify-between items-center text-left"
      >
        <span className="text-lg font-medium">{title}</span>
        <IoIosArrowDown size={20}/>
      </button>
      
      <div
        ref={contentRef}
        className={`px-6 overflow-hidden transition-all duration-300 ease-in-out bg-gray-100 ${
          isOpen ? "max-h-[500px] py-4" : "max-h-0"
        }`}
        style={{ transitionProperty: "max-height, padding" }}
      >
        <p className="text-gray-700">{content}</p>
      </div>

    </div>
  );
};

function Help() {
  const productData = [
    {
      title: "How to Arrange Sale Screen in Dozzy POS?",
      content: "You cannot change this page. However, you can organize the items on the custom pages.",
    },
    {
      title: "How to Print Bill?",
      content: "In the top right corner, press the three dots and select the 'Print bill' button from the drop-down menu.",
    },
    {
      title: "How to Make Sales?",
      content: "Launch your Dozzy POS app and go to the 'Sales' screen.",
    },
    {
      title: "How to Apply Discounts During a Sale?",
      content: "The ‘Percentage’ discounts can be applied to both the whole ticket and separate items. The ‘Amount’ discounts are applicable only to the whole ticket.",
    },
  ];

  const priceData = [
    {
      title: "Is Dozzy POS software free?",
      content: "You have the option to purchase to get the features in the Backoffice to support the growth of your business",
    },
    {
      title: "Are there any extra fees?",
      content: "Not at all, we charge only for addons that will provide additional features to grow your business.",
    },
    {
      title: "How to purchase to the software?",
      content: "Our team will assist you by providing a payment link that aligns with your preferred payment method.",
    },
    {
      title: "What form of payments are accepted?",
      content: "You can purchase our software using popular payment methods such as Kpay, Mastercard and Visa.",
    },
  ];

  const [openProductIndexes, setOpenProductIndexes] = useState([]);
  const [openPriceIndexes, setOpenPriceIndexes] = useState([]);

  const allowMultipleOpen = false; 

  const toggleProductIndex = (index) => {
    if (allowMultipleOpen) {
      setOpenProductIndexes((prev) =>
        prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
      );
    } else {
      setOpenProductIndexes((prev) => (prev.includes(index) ? [] : [index]));
    }
  };

  const togglePriceIndex = (index) => {
    if (allowMultipleOpen) {
      setOpenPriceIndexes((prev) =>
        prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
      );
    } else {
      setOpenPriceIndexes((prev) => (prev.includes(index) ? [] : [index]));
    }
  };

  return (
    <div className="flex h-screen bg-slate-200">
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">

        <div className="sticky top-0 z-10 bg-white">
          <Header />
        </div>

        <div className="flex-1 p-2 overflow-y-scroll scrollbar-hide">
          <div className="text-center py-16 px-4">
            <h1 className="text-3xl font-semibold text-gray-800 mb-4">Need some help?</h1>
            <div className="max-w-xl mx-auto flex items-center gap-2">
              <input
                type="text"
                placeholder="What are you having trouble with?"
                className="flex-1 px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none"
              />
              <button className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-700">Get Help</button>
            </div>
            <p className="text-sm text-gray-600 mt-2">
              If you want to know more information about our Dozzy POS,{' '}
              <a href="#" className="text-blue-600 hover:underline">click here</a>.
            </p>
          </div>
          
          {/* FAQ + Knowledgebase */}
          <h1 className="text-2xl font-bold mb-6 text-center">Frequently Asked Questions(FAQ)</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 px-8 pb-16 max-w-6xl mx-auto">
            <div>
              <h1 className="text-xl font-semibold">Product</h1>
              <div className="bg-slate-200 p-8 rounded-lg">
                <div className="max-w-xl mx-auto">
                  {productData.map((item, index) => (
                    <AccordionItem
                      key={index}
                      title={item.title}
                      content={item.content}
                      isOpen={openProductIndexes.includes(index)}
                      onToggle={() => toggleProductIndex(index)}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div>
              <h1 className="text-xl font-semibold">Price</h1>
              <div className="bg-slate-200 p-8">
                <div className="max-w-xl mx-auto">
                  {priceData.map((item, index) => (
                    <AccordionItem
                      key={index}
                      title={item.title}
                      content={item.content}
                      isOpen={openPriceIndexes.includes(index)}
                      onToggle={() => togglePriceIndex(index)}
                    />
                  ))}
                </div>
              </div>
            </div>

          </div>


        </div>

      </div>
    </div>
  )
}

export default Help