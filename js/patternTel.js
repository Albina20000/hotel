document.addEventListener('DOMContentLoaded', function() {
    const input = document.getElementById('tel');
    const phoneMask = IMask(input, {
        mask: '+7(000)000-00-00'
  });
});
