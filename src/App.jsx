
import './App.css'
import Header from './components/fixedComponents/Header'
import Footer from './components/fixedComponents/Footer'
import Genres from './components/Genres'
import MovieGallery from './components/MovieGallery'
import { Component } from 'react'
import { Container } from 'react-bootstrap'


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
                <Container fluid as= "main">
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
                </Container>
                <Footer />
            </>
        )
    }
}

export default App
