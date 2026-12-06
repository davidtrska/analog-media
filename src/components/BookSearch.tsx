import { useState } from 'react';


export function BookSearch() {
  const [bookIsbn, setBookIsbn] = useState('')

   function handleInputChange(e: React.ChangeEvent<HTMLInputElement>) {
    setBookIsbn(e.target.value)
  } 
  function saveBook(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    console.log(bookIsbn)
    setBookIsbn('')
  }
  return (
    <form onSubmit={saveBook}>
      <input value={bookIsbn} onChange={handleInputChange}/>
      <button>Save Book</button>
    </form>
  );
}
