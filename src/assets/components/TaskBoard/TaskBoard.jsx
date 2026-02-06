import React, { useState } from 'react'
import SearchTask from './SearchTask'
import TaskAction from './TaskAction'
import TaskList from './TaskList'
import AddTaskModal from './AddTaskModal'

export default function TaskBoard() {
const defaultTasks = 
	{
		'id': crypto.randomUUID(),
		'title': 'Integration Web API',
		'description': 'Connect an existing API to a third-party database using secure methods and handle data exchange efficiently.',
		'tags': ['Web', 'Python', 'API'],
		'priority': 'High',
		'isFavourite': true

	}
;
			const [tasks, setTasks] = React.useState([defaultTasks]);
			const [showAddModal, setShowAddModal] = React.useState(false);
			const [taskToUpdate, setTaskToUpdate] = useState(null);

			function handleAddTask(newTask, isAdd){
				
				if(isAdd){
					setTasks([...tasks, newTask]);
				}
				else{
					setTasks(
						tasks.map((task) =>{
							if(task.id === newTask.id){
								return newTask;
							}
							return task;
						})
					)
				}
				
				setShowAddModal(false);
			}


			function handleEditChange(task){

				// console.log('Edit button clicked', task );
				setTaskToUpdate(task);
				setShowAddModal(true);

			}


			function handleCloseClick(){
				setShowAddModal(false);
				setTaskToUpdate(null);
			}


			function handleDeleteChange(taskId){
				console.log('Delete button clicked', taskId );
				const tasksAfterDeletion = tasks.filter((task) => task.id !== taskId);
				setTasks(tasksAfterDeletion);
			}

  return (
    <>

        <section className="mb-20" id="tasks">

		{/* {showAddModal && <AddTaskModal/>}	 */}
		{showAddModal && <AddTaskModal setShowAddModal={setShowAddModal} handleAddTask={handleAddTask} handleCloseClick={handleCloseClick}  taskToUpdate={taskToUpdate}/>}	
		
		<div className="container">
			
		<SearchTask></SearchTask>
		
			<div className="rounded-xl border border-[rgba(206,206,206,0.12)] px-6 py-8 md:px-9 md:py-16">
				<TaskAction setShowAddModal={setShowAddModal}></TaskAction>
				<TaskList 
				tasks={tasks} 
				handleEditChange={handleEditChange} 
				handleDeleteChange={handleDeleteChange}>
				</TaskList>
			</div>
		</div>
	</section>
    </>
  )
}
