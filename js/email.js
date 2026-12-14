// Builds the support email address in the browser so spam bots that scan the page source don't collect it.
// Links carry data-email-user / data-email-domain (+ optional data-email-query); visible addresses use .email-addr.
(function () {
  function address(user, domain) { return user + '@' + domain; }
  var fallback = address('support', 'aeramoney.com');

  document.querySelectorAll('a[data-email-user]').forEach(function (a) {
    a.href = 'mailto:' + address(a.dataset.emailUser, a.dataset.emailDomain) + (a.dataset.emailQuery || '');
  });

  document.querySelectorAll('.email-addr').forEach(function (el) {
    var user = el.dataset.emailUser || 'support';
    var domain = el.dataset.emailDomain || 'aeramoney.com';
    el.textContent = user === 'support' && domain === 'aeramoney.com' ? fallback : address(user, domain);
  });
})();
