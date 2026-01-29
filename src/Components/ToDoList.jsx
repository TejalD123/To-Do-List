import { useState } from "react";
import { v4 as uuidv4 } from 'uuid';

export default function ToDoList(){

    const[tasks,settask]=useState('');
   const[list,setList]=useState([{task:"eat",id:uuidv4(),isDone:false}]);

   //for adding task into lists
   let handleBtnAdd=(e)=>{
    //for array
    //setList(...list,tasks);

    //for object
    //method 1
    // setList(...list,{task:tasks,id:uuidv4()});

    setList((prevTask)=>{
        return [...prevTask ,{task:tasks, id:uuidv4(),isDone:false}];
    });
        
    
    settask('');
   }

   //to delete list 

   let deleteTask=(id)=>{
    let copy=list.filter((task)=>task.id != id)   // he new array of copy banvnr(return) je delete nhi karayche ahet means je delete nhi honr tyachi list tashich rahnar
    setList(copy);

    //setList(List.filter((task)=>task.id != id))

    //setList((prevTodo)=>list.filter((prevTodo)=>prevTodo.id != id))
   }

   //to update the lists of all elements

//    let upperCaseAll=()=>{
//    let newlist= list.map((todo)=>{
//         return {
//             ...todo,
//             task: todo.task.toUpperCase()
           
//         };
//     })
//     setList(newlist);
//    }

//    setList((prevtodo)=>
//     prevtodo.map((todo)=>{
//         return{
//             ...todo,
//             task:todo.task.toUpperCase(),
//         };
//     })
//     )}

//mark as done all
let markDoneAll=()=>{
setList((prevtodo)=>
    prevtodo.map((todo)=>{
        return{
            ...todo,
            isDone:true,
        };
    })
 )}
//upadte only one list

let upperCaseOne=(id)=>{
    // let changeOne=list.map((todo)=>{
       
    //     if(todo.id == id){
    //         return{
    //             ...todo,
    //         task: todo.task.toUpperCase()
    //         }}
    //     else{
    //         return todo;
    //     }
        
    // })
    // setList(changeOne);

    setList((prevtodo)=>                //callback because depends on previous item
        prevtodo.map((todo)=>{
            if(todo.id == id){
                return{
                ...todo,
                task:todo.task.toUpperCase()
            };}
            else{
                    return todo;
            }
            
        })
    )
}

//mark as done

let markasdone=(id)=>{
    setList((prevtodo)=>                //callback because depends on previous item
        prevtodo.map((todo)=>{
            if(todo.id == id){
                return{
                ...todo,
                isDone:true,
            };
        }
            else{
                    return todo;
            }
            
        })
    )
}
    return(
        <div className="todo">
            <h1>To-Do List</h1>
            <h3>Add Task</h3>
            <input onChange={(e)=>{
                settask(e.target.value);
            }} type="text" placeholder="Enter Task" value={tasks}/>
            <button onClick={handleBtnAdd}>Add</button><br/><br/>
            <h3>Tasks:</h3>
            <ul>
                {
                    list.map((list)=>{
                       return  <li key={list.id}>
                        <span style={list.isDone ? {textDecorationLine:"line-through"}:{}}>{list.task}</span>&nbsp;&nbsp;&nbsp;&nbsp;
                        <button onClick={()=>deleteTask(list.id)}>
                            Delete</button>&nbsp;&nbsp;&nbsp;&nbsp;
                            <button onClick={()=>{
                                upperCaseOne(list.id);
                            }}>Upper Case</button>
                             <button onClick={()=>markasdone(list.id)}>Done Task</button>
                       </li>
                    })
                }

            </ul>
            <br/><br/>
            {/* <button onClick={upperCaseAll}>UpperCaseAll</button> */}
                 <button onClick={markDoneAll}>Mark done all</button> 
        </div>
    )
}