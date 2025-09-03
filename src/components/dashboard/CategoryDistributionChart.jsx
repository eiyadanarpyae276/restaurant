import { motion } from "framer-motion";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts";

const categoryData = [
	{ name: "Appetizers", value: 4500 },
	{ name: "Main Courses", value: 3200 },
	{ name: "Beverages", value: 2800 },
	{ name: "Soups", value: 2100 },
	{ name: "Desserts", value: 1900 },
	{ name: "Salads", value: 1000 },
	{ name: "Pizza", value: 2000 },
	{ name: "Coffee", value: 1900 },
	{ name: "Burger", value: 3000 },
	{ name: "Ice Cream", value: 4600 },
];

const colors = ["#cc6257", "#bbc255", "#e2e320", "#99e320", "#20e363","#20e3a6","#20e3e0","#55a0c2","#6955c2","#b755c2"];

const CategoryDistributionChart = () => {
	return (
		<motion.div
			className='bg-gray-700 bg-opacity-10 backdrop-blur-md shadow-lg rounded-xl p-6 border border-gray-400'
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ delay: 0.3 }}
		>
			<h2 className='text-lg font-medium mb-4 text-gray-700'>Category Distribution</h2>
			<div className='h-80'>
				<ResponsiveContainer width={"100%"} height={"100%"}>
					<PieChart>
						<Pie
							data={categoryData}
							cx={"50%"}
							cy={"50%"}
							labelLine={false}
							outerRadius={80}
							fill='#8884d8'
							dataKey='value'
							label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
						>
							{categoryData.map((entry, index) => (
								<Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
							))}
						</Pie>
						<Tooltip
							contentStyle={{
								backgroundColor: "rgba(31, 41, 55, 0.8)",
								borderColor: "#4B5563",
							}}
							itemStyle={{ color: "#E5E7EB" }}
						/>
						<Legend />
					</PieChart>
				</ResponsiveContainer>
			</div>
		</motion.div>
	);
};
export default CategoryDistributionChart;