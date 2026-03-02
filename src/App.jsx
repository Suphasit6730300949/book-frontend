import './App.css';
import { useState, useEffect} from 'react';

function App() {
  const [book, setBook] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

 useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("https://fluffy-system-jjq6xxp56gvjc55pr-5001.app.github.dev/books"); 
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const result = await response.json(); 
        setBook(result.books);
      } catch (error) {
    console.error('Fetch error:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  const bookList = book.map((b, idx) => (
    <div className="book-card" key={idx}>
      <img src={b.image_url} alt={b.title} />
      <h2>{b.title}</h2>
      <p className="author">{b.author}</p>
      <p className="price">${b.price}</p>
    </div>
  ));
  console.log(book);

  return (
    <div className="App">
      <h1>Welcome to BroBooks</h1>
      <div className="book-grid">
        {bookList}
      </div>
    </div>
  );
}

export default App;