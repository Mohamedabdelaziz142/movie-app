import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import App from './App.jsx'
import Home from './pages/Home/Home.jsx';
import MovieDetails from './pages/MovieDetails/MovieDetails.jsx';
import TVShowDetails from './pages/TVShowDetails/TVShowDetails.jsx';
import CategoryPage from './pages/CategoryPage/CategoryPage.jsx';
import ActorsPage from './pages/Actors/ActorsPage.jsx';
import ActorDetails from './pages/ActorDetails/ActorDetails.jsx';
import GenrePage from './pages/GenrePage/GenrePage.jsx';
import SearchResults from './pages/SearchResults/SearchResults.jsx';
import './index.css'

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { path: "/", element: <Home /> },

      { path: "/movies/:category", element: <CategoryPage type="movie" /> },
      { path: "/tv/:category", element: <CategoryPage type="tv" /> },

      { path: "/movie/:id", element: <MovieDetails /> },
      { path: "/tv/:id", element: <TVShowDetails /> },
      { path: "/actor/:id", element: <ActorDetails /> },

      { path: "/actors", element: <ActorsPage /> },

      { path: "/genres", element: <GenrePage /> },
      { path: "/genre/:type/:genreId", element: <GenrePage /> },
      { path: "/search", element: <SearchResults /> }
    ]
  }
])

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router}/>
  </React.StrictMode>,
)