importScripts('sudoku.js');

// Puzzles are serialized with runs of 1 to 6 empty cells written as the letters a to f.
onmessage = function (message) {
  var packed = sudoku.serialize(sudoku.generate(message.data));
  postMessage(packed.replace(/[a-f]/g, function (run) { return '0'.repeat(run.charCodeAt(0) - 96); }));
};
