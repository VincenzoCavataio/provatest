import type { Task } from "../../Types";

const Card = ({ task }: { task: Task }) => {
    return (
        <div className="card">
            <h3>{task.title}</h3>
            <p>{task.completed ? "Completed" : "Not completed"}</p>
        </div>
    )
}

export default Card;