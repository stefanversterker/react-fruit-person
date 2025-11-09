import './App.css'
import citroen from './assets/citroenen.jpeg';
import limoen from './assets/limoenen.png';
import ijsblokjes from './assets/ijsblokjes.jpg';
import ShoppingCart from './assets/winkelmandje.svg?react';

function App() {
    function logClick() {
        console.log("You Clicked")
    }

    return (

        <>
            <nav>
                <ul>
                    <li>
                        <a href="/">Shop</a>
                    </li>
                    <li>
                        <a href="/">Ons Verhaal</a>
                    </li>
                    <li>
                        <a href="/">Blog</a>
                    </li>
                </ul>
                <ShoppingCart className="shopping-cart-icon"/>
            </nav>

            <header>
                <h1>Fruit Perfection</h1>
                <button type="button"
                        onClick={logClick}>Shop nu</button>
            </header>

            <main>
                <article className="product">
                    <img
                        src={citroen}
                        alt="Citroenen"
                    />
                    <h2 className="product-name">Citroen</h2>
                    <p className="product-decription">Een citroen is voor de meeste mensen te zuur om zo uit de hand
                        te
                        eten. Van citroen kun je het
                        vruchtvlees, het sap en de schil gebruiken. Het sappige, lichtgele zure vruchtvlees versterkt de
                        smaak van ander voedsel.</p>
                </article>

                <article className="product">
                    <img
                        src={limoen}
                        alt="Limoen"
                    />
                    <h2 className="product-name">Limoen</h2>
                    <p className="product-decription">Limoen is familie van de citroen en de sinaasappel en behoort
                        tot de
                        citrusvruchten (Wijnruitfamilie). Limoenen zijn rond en kleiner dan citroenen. De schil is dun,
                        vrij
                        glad en groen.</p>
                </article>

                <article className="product">
                    <img
                        src={ijsblokjes}
                        alt="ijsblokjes"
                    />
                    <h2 className="product-name">IJsblokjes</h2>
                    <p className="product-decription">Een ijsblokje of ijsklontje is bevroren water in de vorm van een
                        klein blokje. Het wordt gemaakt in een diepvriezer door water in een plastic vorm te laten
                        bevriezen.</p>
                </article>
            </main>
        </>
    )
}

export default App
