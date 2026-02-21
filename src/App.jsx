// App.jpx
import { useState, useEffect } from 'react';
import { AgGridReact } from 'ag-grid-react';
import { ModuleRegistry, AllCommunityModule } from 'ag-grid-community';
import { themeQuartz } from 'ag-grid-community'; 
ModuleRegistry.registerModules([AllCommunityModule]);
import AppBar from '@mui/material/AppBar'; 
import Toolbar from '@mui/material/Toolbar'; 
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton'; 
import DeleteIcon from '@mui/icons-material/Delete';
import './App.css';
import AddBook from './AddBook';


function App() {
  const [books, setBooks] = useState([]);
  
  const columnDefs = [ 
    { field: 'title', sortable: true, filter: true}, 
    { field: 'author', sortable: true, filter: true}, 
    { field: 'year', sortable: true, filter: true}, 
    { field: 'isbn', sortable: true, filter: true}, 
    { field: 'price', sortable: true, filter: true}, 
    { 
      headerName: '', 
      field: 'id', 
      width: 90, 
      cellRenderer: params => 
      <IconButton onClick={() => deleteBook(params.value)} size="small" color="error"> 
        <DeleteIcon /> 
      </IconButton> 
    }
  ]

   useEffect(() => { 
    fetchItems(); 
  }, [])


  const fetchItems = () => { 
    fetch('https://bookstore-b1fa8-default-rtdb.europe-west1.firebasedatabase.app/books/.json') 
    .then(response => response.json()) 
    .then(data => addKeys(data))
    .catch(err => console.error( err)); 
  };

  const addKeys = (data) => {
    const keys = Object.keys(data);
    const valueKeys = Object.values(data).map((books, index) => 
    Object.defineProperty(books, 'id', {value: keys[index]}));
    setBooks(valueKeys);
  }

  const addBook = (newBook) => { 
    fetch('https://bookstore-b1fa8-default-rtdb.europe-west1.firebasedatabase.app/books/.json', 
    { 
      method: 'POST', 
      body: JSON.stringify(newBook) 
    }) 
    .then(response => fetchItems()) 
    .catch(err => console.error(err)) 
  }

  const deleteBook = (id) => { 
    fetch(`https://bookstore-b1fa8-default-rtdb.europe-west1.firebasedatabase.app/books/${id}.json`, 
    { 
      method: 'DELETE', 
    }) 
    .then(response => fetchItems()) 
    .catch(err => console.error(err)) 
  }

  return (
    <>
      <AppBar position="static"> 
        <Toolbar> 
          <Typography variant="h5"> 
            Bookstore 
          </Typography> 
        </Toolbar> 
      </AppBar>
      <AddBook addBook={addBook} />  

      <div style={{ 
          height: '500px', 
          width: '80vw', 
          boxSizing: 'border-box', 
          backgroundColor: '#f0f0f0'}}> 
        <AgGridReact 
        rowData={books} 
        columnDefs={columnDefs} 
        headerHeight={48}
        theme={themeQuartz}
        />
      </div>
    </>
  );
}

export default App
