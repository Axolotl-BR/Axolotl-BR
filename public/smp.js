// arquivo separado: o CSP do servidor (script-src 'self') bloqueia script inline.
document.querySelectorAll('[data-copia]').forEach(function (btn) {
  var alvo = document.getElementById(btn.dataset.copia)
  btn.addEventListener('click', function () {
    Promise.resolve()
      .then(function () { return navigator.clipboard.writeText(alvo.textContent) })
      .then(function () { btn.textContent = 'copiado' })
      .catch(function () {
        // sem permissão de copiar: deixa o texto selecionado pra pessoa copiar na mão
        getSelection().selectAllChildren(alvo)
        btn.textContent = 'selecionado'
      })
      .then(function () { setTimeout(function () { btn.textContent = 'copiar' }, 2000) })
  })
})
