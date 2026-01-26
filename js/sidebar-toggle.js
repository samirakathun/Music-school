const menuToggle = document.getElementById('menuToggle');
const sidebarMenu = document.getElementById('sidebarMenu');

menuToggle.addEventListener('click', () => {
  menuToggle.classList.toggle('active');
  sidebarMenu.classList.toggle('active');
});
