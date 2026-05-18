import { useParams } from "react-router-dom";

const dogs = [
    { id: "1", name: "Gigi", size: "S", color: "white", age: 1 },
    { id: "2", name: "Tom", size: "M", color: "white", age: 2 },
    { id: "3", name: "Jake", size: "L", color: "white", age: 3 },
    { id: "4", name: "Hill", size: "S", color: "black", age: 1 },
    { id: "5", name: "Jack", size: "M", color: "black", age: 2 },
];

export default function SingleProduct() {
    const { id } = useParams();
    const dog = dogs.find((item) => item.id === id);

    if (!dog) {
        return (
            <div className="w-[200px] h-[140px] bg-[#f6f4e8] flex items-center justify-center mt-8">
                <p className="text-sm font-semibold text-black">Dog id no encontrado</p>
            </div>
        );
    }

    return (
        <div className="w-[200px] h-[200px] bg-[#f6f4e8] flex flex-col items-center justify-center gap-1 mt-8">
            <p className="text-xs font-semibold text-black">ID: {dog.id}</p>
            <p className="text-sm font-semibold text-black">{dog.name}</p>
            <p className="text-xs text-black">Size: {dog.size}</p>
            <p className="text-xs text-black capitalize">Color: {dog.color}</p>
            <p className="text-xs text-black">Age: {dog.age}</p>
        </div>
    );
}