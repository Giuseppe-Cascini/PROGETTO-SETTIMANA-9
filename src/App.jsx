
import './App.css'
import Header from './components/fixedComponents/Header'
import Footer from './components/fixedComponents/Footer'
import Genres from './components/Genres'
import MovieGallery from './components/MovieGallery'
import { Component } from 'react'


class App extends Component {
    state = {
        searchQuery: ""
    }

    handleSearch = (query) => {
      console.log("Ricerca ricevuta in App", query)
        this.setState({
            searchQuery: query
        });
    }

    render() {
        return (
            <>
                <Header onSearch={this.handleSearch} />

                <Genres />

                {this.state.searchQuery ? (
                    <MovieGallery
                        key={this.state.searchQuery}
                        saga={this.state.searchQuery}
                    />
                ) : (
                    <>
                        <MovieGallery saga="Harry Potter" />
                        <MovieGallery saga="Avengers" />
                        <MovieGallery saga="Star Wars" />
                    </>
                )}

                <Footer />
            </>
        )
    }
}

export default App
