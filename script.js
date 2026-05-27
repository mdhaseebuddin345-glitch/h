document.getElementById('printBtn').addEventListener('click', function () {
  window.print();
});

document.getElementById('toggleBtn').addEventListener('click', function () {
  document.body.classList.toggle('dark');
});
