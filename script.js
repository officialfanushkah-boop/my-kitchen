const menuBtn=document.getElementById('menuBtn');
const navLinks=document.getElementById('navLinks');
menuBtn.addEventListener('click',()=>navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>navLinks.classList.remove('open')));

const categories=document.querySelectorAll('.category');
const recipeCards=document.querySelectorAll('.recipe-card');
const searchInput=document.getElementById('searchInput');
const noResults=document.getElementById('noResults');
let selectedCategory='All';

function filterRecipes(){
  const searchText=searchInput.value.toLowerCase().trim();
  let visibleCount=0;
  recipeCards.forEach(card=>{
    const title=card.querySelector('h3').textContent.toLowerCase();
    const category=card.dataset.category.toLowerCase();
    const matchesSearch=title.includes(searchText);
    const matchesCategory=selectedCategory==='All'||category===selectedCategory.toLowerCase();
    card.hidden=!(matchesSearch&&matchesCategory);
    if(!card.hidden)visibleCount++;
  });
  noResults.hidden=visibleCount!==0;
}
categories.forEach(button=>button.addEventListener('click',()=>{
  categories.forEach(btn=>btn.classList.remove('active'));
  button.classList.add('active');
  selectedCategory=button.dataset.category;
  filterRecipes();
}));
searchInput.addEventListener('input',filterRecipes);

const recipes={
  ugali:{title:'Ugali & Sukuma Wiki',ingredients:['Maize flour','Water','Fresh sukuma wiki','1 onion','1 tomato','Cooking oil','Salt'],instructions:'Bring water to a boil. Gradually add maize flour while stirring until the ugali becomes firm. For the sukuma wiki, sauté onion in a little oil, add tomato and cook until soft. Add chopped sukuma wiki and salt, then cook until tender. Serve together.'},
  pilau:{title:'Pilau, Egg & Kachumbari',ingredients:['Rice','Beef or vegetable stock','Onion','Pilau masala','Cooking oil','Eggs','Tomatoes','Red onion','Fresh coriander','Lemon juice'],instructions:'Fry onions until golden, add pilau masala and your stock, then add washed rice and cook until tender. Fry the egg separately. Mix chopped tomatoes, onion, coriander and lemon juice to make kachumbari. Serve together.'},
  beef:{title:'Rice, Beef & Avocado',ingredients:['Rice','Beef pieces','Onion','Tomatoes','Garlic','Cooking oil','Salt and spices','Avocado'],instructions:'Cook the rice until tender. Brown the beef with onion and garlic, add tomatoes, seasoning and a little water, then simmer until the beef is fully cooked and tender. Slice the avocado and serve alongside the rice and beef.'}
};

const modal=document.getElementById('recipeModal');
const modalTitle=document.getElementById('modalTitle');
const modalIngredients=document.getElementById('modalIngredients');
const modalInstructions=document.getElementById('modalInstructions');
document.querySelectorAll('.recipe-btn').forEach(button=>button.addEventListener('click',()=>{
  const recipe=recipes[button.dataset.recipe];
  if(!recipe)return;
  modalTitle.textContent=recipe.title;
  modalIngredients.replaceChildren();
  recipe.ingredients.forEach(item=>{const li=document.createElement('li');li.textContent=item;modalIngredients.appendChild(li);});
  modalInstructions.textContent=recipe.instructions;
  modal.classList.add('show');
  modal.setAttribute('aria-hidden','false');
}));
function closeModal(){modal.classList.remove('show');modal.setAttribute('aria-hidden','true');}
document.getElementById('closeModal').addEventListener('click',closeModal);
modal.addEventListener('click',event=>{if(event.target===modal)closeModal();});
document.addEventListener('keydown',event=>{if(event.key==='Escape')closeModal();});

document.getElementById('contactForm').addEventListener('submit',event=>{
  event.preventDefault();
  const name=document.getElementById('name').value.trim();
  document.getElementById('formMessage').textContent=`Thank you, ${name}! This is a demo form; your message has not been emailed.`;
  event.target.reset();
});
