const Quote = document.getElementById("quote");
const Author = document.getElementById("author");
const button = document.getElementById("new");
const tweetbutton = document.getElementById("twitter");

async function getQuote() {
  const url = "https://zenquotes.io/api/random";
  const proxy = "https://corsproxy.io/?" + url + "?t=" + Date.now();
  // Use a CORS proxy because the ZenQuotes API blocks direct browser requests
  // "https://corsproxy.io/?"  => the proxy service endpoint
  // + url                    => the actual API URL to fetch (zenquotes.io/api/random)
  // + "?t=" + Date.now()      => add timestamp to prevent caching, ensures unique request
  // Example final URL:
  // https://corsproxy.io/?https://zenquotes.io/api/random?t=1756480502345
  // Proxy fetches the API, adds CORS headers, and returns the response to the browser

  try {
    const res = await fetch(proxy);
    const data = await res.json();
    Quote.innerHTML = `${data[0].q}`;
    Author.innerHTML = `${data[0].a}`;
  } catch (err) {
    console.error("Fetch Error:", err);
  }
}
button.addEventListener("click", () => {
  getQuote();
});
tweetbutton.addEventListener("click", () => {
  tweet();
});
function tweet() {
  window.open(
    "https://twitter.com/intent/tweet?text=" +
      Quote.innerHTML +
      "----by " +
      Author.innerHTML,
    "Tweet Window",
    "width=600, height=300"
  );
}
