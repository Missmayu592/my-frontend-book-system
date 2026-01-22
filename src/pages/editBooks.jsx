import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import BookForm from "../components/BookForm";
import { getBookById, updateBook } from "../services/api";


export default function EditBook() {
const { id } = useParams();
const navigate = useNavigate();
const [book, setBook] = useState(null);


useEffect(() => {
getBookById(id).then(res => setBook(res.data));
}, [id]);


const handleUpdate = async (data) => {
await updateBook(id, data);
navigate("/");
};



return book && <BookForm initialData={book} onSubmit={handleUpdate} />;
}