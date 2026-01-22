import { useNavigate } from "react-router-dom";
import BookForm from "../components/BookForm";
import { addBook } from "../services/api";


export default function AddBook() {
const navigate = useNavigate();


const handleAdd = async (data) => {
await addBook(data);
navigate("/");
};


return <BookForm onSubmit={handleAdd} />;
}