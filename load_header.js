(function () {
  function showToast(message, duration = 500) {
    let toast = document.getElementById('toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'toast';
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.remove('hide');
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
      toast.classList.add('hide');
    }, duration);
  }

  function toWinPath(raw) {
    return (raw || '')
      .replace(/\//g, '\\'); // 万一スラッシュならバックスラッシュに変換
  }

  function setupOpenFolderLinks() {
    document.querySelectorAll('a.openfolder').forEach((a) => {
      const rawPath = a.dataset.path || '';
      const winPath = toWinPath(rawPath);

      // explorer: プロトコルで直呼び
      const uri = 'explorer:' + winPath;

      a.href = uri;

      a.addEventListener('click', () => {
        showToast('開いています…', 500);
      });
    });
  }

  document.addEventListener('DOMContentLoaded', setupOpenFolderLinks);
})();
