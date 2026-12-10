import { useEffect, useState } from 'react';
import { Button } from './components/ui/button';

function App() {
   const [message, setMessage] = useState('');

   useEffect(() => {
      callAPI();
   }, []);

   const callAPI = async () => {
      try {
         const response = await fetch('/api/hello');
         const result = await response.json();
         setMessage(result.message);
      } catch (err) {
         console.log(err);
      }
   };

   return (
      <div className="p-4">
         <p className="font-bold text-3xl">{message}</p>
         <Button>Click me</Button>
      </div>
   );
}

export default App;
