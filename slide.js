 const quotes = document.querySelectorAll('.quote');
        const dotsContainer = document.getElementById('quoteDots');
        let currentQuote = 0;
        let quoteInterval;

        // Criar dots
        quotes.forEach((_, i) => {
            const dot = document.createElement('button');
            dot.classList.add('quote-dot');
            dot.setAttribute('aria-label', `Frase ${i + 1}`);
            if (i === 0) dot.classList.add('active');
            dot.addEventListener('click', () => goToQuote(i));
            dotsContainer.appendChild(dot);
        });

        const dots = document.querySelectorAll('.quote-dot');

        function goToQuote(index) {
            quotes[currentQuote].classList.remove('active');
            dots[currentQuote].classList.remove('active');
            currentQuote = index;
            quotes[currentQuote].classList.add('active');
            dots[currentQuote].classList.add('active');
            resetQuoteInterval();
        }

        function nextQuote() {
            goToQuote((currentQuote + 1) % quotes.length);
        }

        function resetQuoteInterval() {
            clearInterval(quoteInterval);
            quoteInterval = setInterval(nextQuote, 5000);
        }

        resetQuoteInterval();
