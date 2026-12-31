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

// top 10 que o servidor manda (server/smp.js). sem dados, a página diz que não chegou nada
fetch('/api/smp')
  .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json() })
  .then(function (d) {
    ;['prism', 'blocos'].forEach(function (nome) {
      if (!d[nome].length) return
      var lista = document.getElementById('top-' + nome)
      lista.textContent = ''
      d[nome].forEach(function (p) {
        var li = document.createElement('li')
        var nick = document.createElement('span')
        var valor = document.createElement('b')
        nick.textContent = p.nome
        valor.textContent = p.valor.toLocaleString('pt-BR')
        li.append(nick, valor)
        lista.append(li)
      })
    })
    if (d.jogadores.length) {
      var corpo = document.querySelector('.tabela tbody')
      d.jogadores.forEach(function (j) {
        var tr = document.createElement('tr')
        var horas = Math.floor(j.minutos / 60)
        ;[j.nome, j.rank, j.titulo || '-', j.prism.toLocaleString('pt-BR'), j.kills.toLocaleString('pt-BR'),
          horas ? horas + 'h ' + (j.minutos % 60) + 'min' : j.minutos + 'min'].forEach(function (texto) {
          var td = document.createElement('td')
          td.textContent = texto
          tr.append(td)
        })
        corpo.append(tr)
      })
      document.querySelector('.tabela').hidden = false
      document.getElementById('jogadores-aviso').textContent = 'quem já jogou. kills conta só player, tempo é o tempo dentro do servidor.'
    }
    if (d.quando) {
      document.getElementById('top-quando').textContent =
        'atualizado ' + new Date(d.quando).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' })
    }
  })
  .catch(function () {
    document.getElementById('top-quando').textContent = 'não deu pra carregar o ranking agora'
    document.getElementById('jogadores-aviso').textContent = 'não deu pra carregar os jogadores agora.'
  })
