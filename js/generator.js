// Generates puzzles in the browser, in a background worker, and offers them as an .opensudoku file.
(function () {
  var form = document.getElementById('generator');
  var amount = document.getElementById('amount');
  var amountShown = document.getElementById('amount-shown');
  var button = form.querySelector('button');
  var progress = document.getElementById('progress');
  var status = document.getElementById('status');

  amount.addEventListener('input', function () { amountShown.textContent = amount.value; });

  function save(level, levelName, puzzles) {
    var now = new Date();
    var date = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString();
    var xml = '<?xml version="1.0" encoding="UTF-8"?>\n<opensudoku>\n' +
      '  <name>' + levelName + ' generated ' + date.slice(0, 16).replace('T', ' ') + '</name>\n' +
      '  <created>' + date.slice(0, 10) + '</created>\n' +
      '  <source>opensudokuce-web-generator</source>\n' +
      '  <level>' + level + '</level>\n' +
      '  <sourceURL>https://opensudokuce.github.io/#generator</sourceURL>\n' +
      puzzles.map(function (puzzle) { return '  <game data="' + puzzle + '" />\n'; }).join('') +
      '</opensudoku>\n';
    var link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([xml], { type: 'application/octet-stream' }));
    link.download = level + '_generated_' + now.getTime() + '.opensudoku';
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(function () { URL.revokeObjectURL(link.href); }, 60000);
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var selected = form.querySelector('input[name="level"]:checked');
    var levelName = selected.parentElement.textContent.trim();
    var total = Number(amount.value);
    var puzzles = [];
    var worker = new Worker('js/worker.js');

    function finish(text) {
      worker.terminate();
      button.disabled = false;
      progress.hidden = true;
      status.textContent = text;
    }

    button.disabled = true;
    progress.hidden = false;
    progress.max = total;
    progress.value = 0;
    status.textContent = 'Generating…';
    worker.onmessage = function (message) {
      puzzles.push(message.data);
      progress.value = puzzles.length;
      if (puzzles.length < total) {
        worker.postMessage(selected.value);
      } else {
        save(selected.value, levelName, puzzles);
        finish('Done. Open the downloaded file with Open Sudoku.');
      }
    };
    worker.onerror = function () { finish('The puzzles could not be generated in this browser.'); };
    worker.postMessage(selected.value);
  });
})();
