import React, { useState } from "react";
import Sidebar from "../components/shared/Sidebar";
import Header from "../components/shared/Header";

import { CircleUser, FilePenLine, Trash2 } from "lucide-react";


const roles = [
  {
    role: "Admin",
    access: [
      "Add/Edit Products",
      "View Reports"
    ],
    employees: 1,
    color: "text-orange-500",
  },
  {
    role: "Manager",
    access: ["Add/Edit Products"],
    employees: 1,
    color: "text-blue-500",
  },
  {
    role: "Cashier",
    access: ["Process Sales"],
    employees: 1,
    color: "text-green-600",
  },
  {
    role: "Cashier",
    access: ["Process Sales"],
    employees: 1,
    color: "text-green-600",
  },
  {
    role: "Cashier",
    access: ["Process Sales"],
    employees: 1,
    color: "text-green-600",
  },
  {
    role: "Cashier",
    access: ["Process Sales"],
    employees: 1,
    color: "text-green-600",
  }
];

const users = [
  {
    name: "Ei Yadanar Pyae",
    role: "Cashier",
    password: "emp0001"
  },
  {
    name: "Nu Nu",
    role: "Admin",
    password: "em005"
  },
  {
    name: "Yu Yu",
    role: "Manager",
    password: "em003"
  },
  {
    name: "Yu Yu",
    role: "Manager",
    password: "em003"
  },
  {
    name: "Yu Yu",
    role: "Manager",
    password: "em003"
  },
  {
    name: "Yu Yu",
    role: "Manager",
    password: "em003"
  },
  {
    name: "Yu Yu",
    role: "Manager",
    password: "em003"
  },
  {
    name: "Yu Yu",
    role: "Manager",
    password: "em003"
  },
];

const accessOptions = [
  "Add/Edit Products",
  "View Reports",
  "Apply Discounts",
  "Process Sales",
  "Manage Users",
  "Approve Refunds",
];



function User() {
  const [showModal, setShowModal] = useState(false);
  const [showRoleModal, setShowRoleModal] = useState(false);
  const [role, setRole] = useState("cr");
  const [selectedAccess, setSelectedAccess] = useState([]);

  const toggleAccess = (access) => {
    setSelectedAccess((prev) =>
      prev.includes(access)
        ? prev.filter((m) => m !== access)
        : [...prev, access]
    );
  };

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <div className="flex h-screen bg-slate-200">
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">

        <div className="sticky top-0 z-10 bg-white">
          <Header />
        </div>

        <div className="w-[900px] p-6">
            <button onClick={()=> setShowRoleModal(true)} className="mb-4 px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600">
              + Add Role
            </button>
         
            <div className="h-[250px] overflow-y-scroll scrollbar-hide">
              <table className="w-full border border-gray-200 shadow-sm rounded">
                <thead className="bg-gray-100 sticky top-0 z-10">
                  <tr>
                    <th className="p-3 text-left">Role</th>
                    <th className="p-3 text-left">Access</th>
                    <th className="p-3 text-left">Employees</th>
                    <th className="p-3 text-left">Action</th>
                  </tr>
                </thead>

                <tbody className="bg-white">
                  {roles.map((role, index) => (
                    <tr key={index} className="border-t border-gray-200">
                      <td className="p-3 flex items-center gap-2">
                        <CircleUser className={role.color} />
                        {role.role}
                      </td>
                      <td className="p-3 whitespace-pre-line">
                        {role.access.map((item, i) => (
                          <div key={i}>{item}</div>
                        ))}
                      </td>
                      <td className="p-3">{role.employees}</td>
                      <td className="p-3 flex gap-3">
                        <Trash2 className="text-red-500" />
                        <FilePenLine className="text-green-600" />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <button onClick={()=> setShowModal(true)} className="mt-4 px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600">
              + Add User
            </button>

            <div className="h-[400px] overflow-y-scroll scrollbar-hide mt-4">
              <table className="w-full border border-gray-200 shadow-sm rounded">
                <thead className="bg-gray-100 sticky top-0 z-10">
                  <tr>
                    <th className="p-3 text-left">Name</th>
                    <th className="p-3 text-left">Role</th>
                    <th className="p-3 text-left">Password</th>
                    <th className="p-3 text-left">Action</th>
                  </tr>
                </thead>

                <tbody className="bg-white">
                  {users.map((user, index) => (
                    <tr key={index} className="border-t border-gray-200">
                      <td className="p-3 flex items-center gap-2">
                        {user.name}
                      </td>
                      <td className="p-3 whitespace-pre-line">{user.role}</td>
                      <td className="p-3">{user.password}</td>
                      <td className="p-3 flex gap-3">
                        <Trash2 className="text-red-500" />
                        <FilePenLine className="text-green-600" />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
        </div>

        {/* Add user Modal */}
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
            <div className="bg-white rounded-2xl p-6 w-[600px] shadow-xl relative">
              {/* Close Button */}
              <button
                className="absolute top-4 right-4 text-gray-500 hover:text-red-600"
                onClick={() => setShowModal(false)}
              >
                ✕
              </button>

              <h2 className="text-xl font-bold mb-4">Add User</h2>

              <div className=" bg-white rounded-lg shadow">
                <form className="space-y-4" onSubmit={handleSubmit}>
                  <div>
                    <label className="block text-sm font-medium mb-1">Username</label>
                    <input
                      type="text"
                      name="username"
                      value={form.username}
                      onChange={handleChange}
                      placeholder="Username"
                      className="w-full bg-gray-100 border border-gray-300 px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1">Role</label>
                    <select value={role} onChange={(e) => setRole(e.target.value)} className="w-full bg-gray-100 text-gray-700 border p-3 mt-1 rounded-lg focus:outline-none">
                      <option value="cr" disabled>Choose role</option>
                      <option value="admin">Admin</option>
                      <option value="man">Manager</option>
                      <option value="cas">Cashier</option>
                    </select>
                  </div>


                  <div>
                    <label className="block text-sm font-medium mb-1">Password</label>
                    <input
                      type="password"
                      name="password"
                      value={form.password}
                      onChange={handleChange}
                      placeholder="Password"
                      className="w-full bg-gray-100 border border-gray-300 px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>




                  <button
                    type="submit"
                    className="w-full bg-green-600 text-[#f5f5f5] font-semibold py-2 rounded hover:bg-green-500 transition"
                  >
                    Submit
                  </button>
                </form>
              </div>
            
            </div>
          </div>
        )}

        {/* Add role Modal */}
        {showRoleModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
            <div className="bg-white rounded-2xl p-6 w-[600px] shadow-xl relative">
              {/* Close Button */}
              <button
                className="absolute top-4 right-4 text-gray-500 hover:text-red-600"
                onClick={() => setShowRoleModal(false)}
              >
                ✕
              </button>

              <h2 className="text-xl font-bold mb-4">Add Role</h2>

              <div className=" bg-white rounded-lg shadow">
                <form className="space-y-4" onSubmit={handleSubmit}>
                  <div>
                    <label className="block text-sm font-medium mb-1">Role</label>
                    <input
                      type="text"
                      name="username"
                      value={form.username}
                      onChange={handleChange}
                      placeholder="Username"
                      className="w-full bg-gray-100 border border-gray-300 px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>


                  <div className="p-4">
                    <h2 className="text-lg font-bold text-gray-800 mb-4">Choose Access</h2>
                    <div className="grid grid-cols-2 gap-2">
                      {accessOptions.map((access) => (
                        <label key={access} className="flex items-center space-x-2">
                          <input
                            type="checkbox"
                            checked={selectedAccess.includes(access)}
                            onChange={() => toggleAccess(access)}
                            className="form-checkbox text-blue-600"
                          />
                          <span>{access}</span>
                        </label>
                      ))}
                    </div>
                  </div>



                  <button
                    type="submit"
                    className="w-full bg-green-600 text-[#f5f5f5] font-semibold py-2 rounded hover:bg-green-500 transition"
                  >
                    Submit
                  </button>
                </form>
              </div>
                
            </div>
          </div>
        )}


      </div>

    </div>
    
  );
}

export default User
