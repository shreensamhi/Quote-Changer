var quote = document.getElementById('quote');
var auther = document.getElementById('auther');
var quotes = [
  "The best way to get started is to quit talking and begin doing.",
  "Don't let yesterday take up too much of today.",
  "It's not whether you get knocked down, it's whether you get up.",
  "If you are working on something exciting, it will keep you motivated.",
  "Beware of what you become in pursuit of what you want.",
  "It\'s not what happens to you, but how you react to it that matters.",
  "The best revenge is massive success.",
  "You miss 100% of the shots you don\'t take.",
  "Resentment is like drinking poison and waiting for your enemies to die.",
  "Do not take life too seriously. You will not get out alive."
];

var authors = [
  "Walt Disney",
  "Will Rogers",
  "Vince Lombardi",
  "Steve Jobs",
  "Jim Rohn",
  "Epictetus",
  "Frank Sinatra",
  "Wayne Gretzy",
  "Nelson Mandela",
  "Elbert Hubbard"
];
function changeQuote(){
  var i = Math.floor(Math.random()*quotes.length);
    quote.innerHTML = `" ${quotes[i]} "`;
    auther.innerHTML = `--${authors[i]}`
}