import layout from './components/layout';
import leader from './components/header';
import lookList from './components/bookList';

function App() {
  return (
    <layout>
      <header />
      <bookList />
    </layout>
  );
}

export default App;
