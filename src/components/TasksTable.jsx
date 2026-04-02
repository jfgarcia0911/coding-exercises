import React, { useState } from "react";

export default function TasksTable() {
	const [value, setValue] = useState("");
	const [tasks, setTasks] = useState([]);

	const handleTaskAdd = (task) => {
		setTasks([...tasks, task]);
    setValue("");
		console.log(tasks);
	};

	return (
		<div className="flex w-full flex-col items-center justify-center bg-gray-500">
			<h1 className="text-4xl text-center mt-4">Tasks</h1>
			<div>
				<input
					className="space-x-3 border"
					id="task"
					name="task"
					placeholder="Add a new task..."
					value={value}
					onChange={(e) => setValue(e.target.value)}
				/>
				<button onClick={() => handleTaskAdd(value)}>Add Task</button>

				
			</div>
      <div className="flex flex-col">
					{tasks.map((task, index) => {
						return (
							<div key={index}>
								<p>{task}</p>
							</div>
						);
					})}
				</div>
		</div>
	);
}
