var _activeIcon = null;

function openPopup(iconEl) {
  _activeIcon = iconEl;
  document.getElementById('action-popup').classList.remove('hidden');
  document.querySelector('.container').classList.add('blurred');
}

function closePopup() {
  document.getElementById('action-popup').classList.add('hidden');
  document.querySelector('.container').classList.remove('blurred');
  _activeIcon = null;
}

function initActionPopup() {
  document.querySelector('.popup-grid').addEventListener('click', function (e) {
    var wrapper = e.target.closest('.popup-action');
    if (!wrapper || !_activeIcon) return;
    _activeIcon.src = wrapper.querySelector('.popup-action-icon').src;
    _activeIcon.setAttribute('data-action', wrapper.getAttribute('data-action'));
    closePopup();
    refreshUpdateButton();
  });

  document.getElementById('close-popup').addEventListener('click', closePopup);

  document.getElementById('action-popup').addEventListener('click', function (e) {
    if (e.target === this) closePopup();
  });
}
