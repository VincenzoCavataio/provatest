import { useStore } from './../../Store/store';

const InputFilter = () => {
    const filterValue = useStore((state) => state.filterValue);
    const setFilterValue = useStore((state) => state.setFilterValue);


    const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const value = event.target.value;

        setFilterValue(value);
    }

    return (
        <div className="input-filter">
            <input type="text" placeholder="Search..." value={filterValue} onChange={handleInputChange} />
        </div>
    )
}

export default InputFilter;