document.querySelectorAll('.notification-toast').forEach((notice) => {
  const text = notice.textContent || '';
  if (text.includes('corrupt') || text.includes('reinstall')) {
    notice.style.display = 'none';
  }
});
