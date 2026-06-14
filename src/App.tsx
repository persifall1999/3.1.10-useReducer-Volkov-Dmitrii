import { useEffect, useReducer } from 'react';
import './App.css';
import { User } from './types';

interface State {
  currentUser: User | null;
  searchQuery: string;
}

const initialState: State = {
  currentUser: null,
  searchQuery: '',
};

interface Action {
  type: string;
  payload?: any;
}

function reducer(state: State, action: Action) {
  switch (action.type) {
    case 'SET_SEARCH_QUERY':
      return {
        ...state,
        searchQuery: action.payload,
      };
    case 'SET_USER':
      return {
        ...state,
        currentUser: action.payload,
      };
    default:
      return state;
  }
}

const App = () => {
  const [state, dispatch] = useReducer(reducer, initialState);

  const { currentUser, searchQuery } = state;

  useEffect(() => {
    if (!searchQuery.trim()) {
      dispatch({ type: 'SET_USER', payload: null });
      return;
    }

    const fetchFunc = async () => {
      try {
        const response = await fetch(
          `https://jsonplaceholder.typicode.com/users?username=${searchQuery}`
        );
        const resJson = await response.json();
        console.log(resJson[0]);
        if (resJson && resJson.length > 0) {
          dispatch({ type: 'SET_USER', payload: resJson[0] });
        } else {
          dispatch({ type: 'SET_USER', payload: null });
        }
      } catch (e) {
        console.error('Ошибка загрузки:', e);
        dispatch({ type: 'SET_USER', payload: null });
      }
    };
    fetchFunc();
  }, [searchQuery]);

  const handleSearchQuery = (e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch({ type: 'SET_SEARCH_QUERY', payload: e.target.value });
  };

  return (
    <div className="card">
      <input type="search" value={searchQuery} onChange={handleSearchQuery} />
      {currentUser ? (
        <div>
          <h3>{currentUser.name}</h3>
          <h3>{currentUser.username}</h3>
          <h3>{currentUser.email}</h3>
        </div>
      ) : (
        <p>No user found</p>
      )}
    </div>
  );
};

export default App;
