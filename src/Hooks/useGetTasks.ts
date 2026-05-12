import { useEffect, useState } from "react";
import type { Task } from "../Types";
import { TASKS_URL } from "../Constants";


export const useGetTasks = () => {
    const [data, setData] = useState<Task[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<Error | null>(null);

    useEffect(() => {
        const abortController = new AbortController();

        setLoading(true);
        setError(null);

        fetch(TASKS_URL, { signal: abortController.signal})
            .then(res => res.json())
            .then(data => setData(data))
            .catch(err => {
                if (err.name !== "AbortError") {
                    setError(err);
                }
            })
            .finally(() => setLoading(false));

        return () => abortController.abort();
    }, [])

    return { data, loading, error };
}