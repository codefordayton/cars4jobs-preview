// Site navigation: mobile menu toggle and the Donate dropdown.
(function () {
  var menuToggle = document.querySelector('.menu-toggle');
  var menu = document.querySelector('nav > ul');

  menuToggle.addEventListener('click', function () {
    var open = menu.classList.toggle('active');
    menuToggle.setAttribute('aria-expanded', open);
  });

  // Close the mobile menu when a link is chosen
  menu.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      menu.classList.remove('active');
      menuToggle.setAttribute('aria-expanded', false);
    });
  });

  document.querySelectorAll('.has-dropdown').forEach(function (item) {
    var button = item.querySelector('.dropdown-toggle');

    function setOpen(open) {
      item.classList.toggle('open', open);
      button.setAttribute('aria-expanded', open);
    }

    button.addEventListener('click', function () {
      setOpen(!item.classList.contains('open'));
    });

    document.addEventListener('click', function (event) {
      if (!item.contains(event.target)) setOpen(false);
    });

    item.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        setOpen(false);
        button.focus();
      }
    });

    item.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setOpen(false);
      });
    });
  });
})();
