import { useEffect, useMemo } from "react";
import { useGetTasks } from "../../Hooks/useGetTasks";
import Card from "../Card";
import InputFilter from "../InputFilter";
import { useStore } from "../../Store/store";

const Drawer = () => {
    const { data, loading, error } = useGetTasks();
    const setTasks = useStore((state) => state.setTasks);
    const tasks = useStore((state) => state.tasks);
    const filterValue = useStore((state) => state.filterValue);

        const filteredTasks = useMemo(() => {
        return tasks.filter((task) => task.title.toLowerCase().includes(filterValue.toLowerCase()));
    }, [tasks, filterValue]);

    useEffect(() => {
        setTasks(data);
    }, [data])

    if (loading) {
        return <p>Loading...</p>
    }

    if (error) {
        return <p>{error?.message}</p>
    }



    return (
        <div>
            <InputFilter />
            {filteredTasks.map((task) => (
                <Card key={task.id} task={task} />
            ))}
        </div>
    )
}

export default Drawer;