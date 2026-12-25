import { useEffect, useState } from "react";
import './quote.css';

function RandomQuoteGenerator() {

    const [loading, setLoading] = useState(false);
    const [quote, setQuote] = useState(null);

    async function fetchQuote() {
        try {
            setLoading(true);

            const apiResponse = await fetch(
                'https://dummyjson.com/quotes/random'
            );

            const result = await apiResponse.json();

            console.log(result);

            setQuote(result);

        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchQuote();
    }, []);

    function handleRefresh() {
        fetchQuote()
    }

    return (
        <div className="random-quote-generator">
            <h1>Random Quote Generator</h1>

            {loading && <p>Loading...</p>}

            {quote && (
                <div className="quote-wrapper">
                    <p>{quote.quote}</p>
                    <h4>{quote.author}</h4>
                </div>
            )}

            <button  className="refresh-btn" onClick={handleRefresh}>
                Generate New Quote
            </button>
        </div>
    );
}

export default RandomQuoteGenerator;