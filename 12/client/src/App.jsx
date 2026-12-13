import { useState,useEffect } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

const API_URL = "http://localhost:5000/api/books/"

function App() {
  const [books,setBooks] = useState([]);
  const [newbook,setNewBook] = useState({title:"",author:"",stock:0,price:0});

  const addBook = async(book)=>{
    try{
      const data = await fetch(API_URL,{
        method:"POST",
        headers:{
          "Content-Type":"application/json"
        },
        body:JSON.stringify(book)
      });
      setBooks(prevBooks => [...prevBooks,data])
      setNewBook({title:"",author:"",stock:0,price:0});
    }
    catch(error){
      console.error("Error adding book:", error);
    }
  }

  const getBooks = async()=>{
    try{
      const data = await fetch(API_URL);
      setBooks(await data.json());
    }
    catch(error){
      console.error("Error fetching books:",error);
    }
  }

  const deleteBook = async(id)=>{
    try{
      await fetch(`${API_URL}/${id}`,{
        method:"DELETE"
      });
      setBooks(prevBooks => prevBooks.filter(book => book._id !== id));
    }
    catch(error){
      console.error("Error deleting book:",error);
    }
  }

  useEffect(()=>{
    getBooks();
  },[]);


  return (
    <>
      <div>
        <h1>Book Store</h1>
        <div className="book-form">
          <input type="text" placeholder="Title" value={newbook.title} onChange={(e)=>setNewBook({...newbook,title:e.target.value})}/>
          <input type="text" placeholder="Author" value={newbook.author} onChange={(e)=>setNewBook({...newbook,author:e.target.value})}/>
          <input type="number" placeholder="Stock" value={newbook.stock} onChange={(e)=>setNewBook({...newbook,stock:Number(e.target.value)})}/>
          <input type="number" placeholder="Price" value={newbook.price} onChange={(e)=>setNewBook({...newbook,price:Number(e.target.value)})}/>
          <button onClick={()=>addBook(newbook)}>Add Book</button>
        </div>
        <div className="book-list">
          {books.map(book=>(
            <div key={book._id} className="book-item">
              <h3>{book.title}</h3>
              <p>Author: {book.author}</p>
              <p>Stock: {book.stock}</p>
              <p>Price: ${book.price.toFixed(2)}</p>
              <button onClick={()=>deleteBook(book._id)}>Delete</button>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

export default App
