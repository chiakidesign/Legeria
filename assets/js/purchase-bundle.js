const bundleNotice = document.querySelector('.p-purchase__bundle');

if (bundleNotice && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      bundleNotice.classList.add('is-blinking');
      observer.disconnect();
    }
  }, { threshold: 0.5 });

  observer.observe(bundleNotice);
}
