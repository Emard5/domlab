// Menu data structure
var menuLinks = [
  {text: 'about', href: '/about'},
  {text: 'catalog', href: '#', subLinks: [
    {text: 'all', href: '/catalog/all'},
    {text: 'top selling', href: '/catalog/top'},
    {text: 'search', href: '/catalog/search'},
  ]},
  {text: 'orders', href: '#' , subLinks: [
    {text: 'new', href: '/orders/new'},
    {text: 'pending', href: '/orders/pending'},
    {text: 'history', href: '/orders/history'},
  ]},
  {text: 'account', href: '#', subLinks: [
    {text: 'profile', href: '/account/profile'},
    {text: 'sign out', href: '/account/signout'},
  ]},
];


// Select and cache the <main> element in a variable named mainEl.
let mainEl = document.querySelector('main');


// Set the background color of mainEl to the value stored in the --main-bg CSS custom property.
// Hint: Assign a string that uses the CSS var() function like this: 'var(--main-bg)'.
mainEl.style.backgroundColor=`var(--main-bg)`;

// Set the content of mainEl to <h1>DOM Manipulation</h1>. There are a variety of ways to do this; pick whichever one that you think works best in this situation.
mainEl.innerHTML = `<h1>DOM Manipulation</h1>`;
// Add a class of flex-ctr to mainEl.
// Hint: Use the Element.classList API.
mainEl.classList.add('flex-ctr');




// Select and cache the <nav id="top-menu"> element in a variable named topMenuEl.
let topMenuEl = document.getElementById('top-menu');

// Set the height of the topMenuEl element to be 100%.
topMenuEl.style.height = `100%`

// Set the background color of topMenuEl to the value stored in the --top-menu-bg CSS custom property.
topMenuEl.style.backgroundColor = `var(--top-menu-bg)`

// Add a class of flex-around to topMenuEl.
topMenuEl.classList.add("flex-around");





//---Part 3

// Iterate over the entire menuLinks array and for each "link" object:
for(let link of menuLinks){

// Create an <a> element.
let menuButton = document.createElement('a');
// On the new element, add an href attribute with its value set to the href property of the "link" object.
menuButton.setAttribute("href", link.href);

// Set the new element's content to the value of the text property of the "link" object.
menuButton.textContent = link.text;

// Append the new element to the topMenuEl element
topMenuEl.appendChild(menuButton);
}


const subMenuEl = document.getElementById('sub-menu');

subMenuEl.style.height=`100%`;

subMenuEl.style.backgroundColor= `var(--sub-menu-bg)`

subMenuEl.classList.add("flex-around");

subMenuEl.style.position = 'absolute';

subMenuEl.style.top = '0';

const topMenuLinks = topMenuEl.querySelectorAll('a');







function buildSubMenu(subLinks) {
  subMenuEl.innerHTML = '';

  subLinks.forEach(link => {
    const subLinkEl = document.createElement('a');
    subLinkEl.setAttribute('href', link.href);
    subLinkEl.textContent = link.text;
    subMenuEl.appendChild(subLinkEl);
  });
}

function buildSubMenu(subLinks) {
  subMenuEl.innerHTML = '';
  subLinks.forEach(link => {
    const subLinkEl = document.createElement('a');
    subLinkEl.setAttribute('href', link.href);
    subLinkEl.textContent = link.text;
    subMenuEl.appendChild(subLinkEl);
  });
}

topMenuEl.addEventListener('click', function(event) {
  event.preventDefault();

  if (event.target.tagName !== 'A') return;

  if (event.target.classList.contains('active')) {
    event.target.classList.remove('active');
    subMenuEl.style.top = '0';  
    return;
  }

  const activeLink = topMenuEl.querySelector('.active');
  if (activeLink) activeLink.classList.remove('active');

  event.target.classList.add('active');

  const clickedText = event.target.textContent;
  const menuLinkObj = menuLinks.find(link => link.text === clickedText);

  if (menuLinkObj && menuLinkObj.subLinks) {
    buildSubMenu(menuLinkObj.subLinks);
    subMenuEl.style.top = '100%'; 
  } else {
    subMenuEl.style.top = '0'; 
    mainEl.innerHTML = '<h1>About</h1>';

  }
});

subMenuEl.addEventListener('click', function(event){
  event.preventDefault();
  if (event.target.tagName !== 'A') return;
  subMenuEl.style.top = '0';
topMenuLinks.forEach(link => {
  link.classList.remove('active');
});
mainEl.innerHTML = `<h1>${event.target.textContent}</h1>`;


});