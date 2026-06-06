function telechargerProjet() {
  var head = [
    '<!DOCTYPE html>',
    '<html lang="fr">',
    '<head>',
    '  <meta charset="UTF-8">',
    '  <meta name="viewport" content="width=device-width, initial-scale=1.0">',
    '  <title>Counter App — React 18 CDN</title>',
    '  <style>',
    '    * { box-sizing: border-box; margin: 0; padding: 0; }',
    '    body { background: #0a0e1a; color: #e6edf3; font-family: sans-serif; min-height: 100vh; display: flex; justify-content: center; align-items: center; padding: 2rem; }',
    '    .card { background: rgba(22,27,34,0.85); border: 1px solid rgba(97,218,251,0.2); border-radius: 16px; padding: 2.5rem; text-align: center; width: 100%; max-width: 420px; }',
    '    .display { font-size: 5rem; font-weight: 700; color: #61dafb; margin: 1rem 0; }',
    '    .buttons { display: flex; gap: 1rem; justify-content: center; margin: 1rem 0; }',
    '    .btn { border: none; border-radius: 10px; font-size: 1.5rem; width: 3.5rem; height: 3.5rem; cursor: pointer; font-weight: 700; }',
    '    .btn-minus { background: rgba(248,81,73,0.2); color: #f85149; }',
    '    .btn-plus  { background: rgba(63,185,80,0.2);  color: #3fb950; }',
    '    .btn-reset { background: rgba(255,255,255,0.05); color: #8b949e; font-size: 0.8rem; width: auto; padding: 0 1rem; }',
    '  </style>',
    '</head>',
    '<body>',
    '<div id="root"></div>'
  ].join('\n');

  var scripts = [
    '<scr' + 'ipt src="https://unpkg.com/react@18/umd/react.development.js"></scr' + 'ipt>',
    '<scr' + 'ipt src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></scr' + 'ipt>',
    '<scr' + 'ipt src="https://unpkg.com/@babel/standalone/babel.min.js"></scr' + 'ipt>'
  ].join('\n');

  var babelScript = [
    '<scr' + 'ipt type="text/babel">',
    'const { useState } = React;',
    'function Counter() {',
    '  const [count, setCount] = useState(0);',
    '  const [step, setStep] = useState(1);',
    '  return (',
    '    <div className="card">',
    '      <h2 style={{color:"#61dafb",marginBottom:"0.5rem"}}>⚙️ Counter App</h2>',
    '      <div className="display">{count}</div>',
    '      <div className="buttons">',
    '        <button className="btn btn-minus" onClick={() => setCount(c => c - step)}>−</button>',
    '        <button className="btn btn-reset" onClick={() => setCount(0)}>Reset</button>',
    '        <button className="btn btn-plus"  onClick={() => setCount(c => c + step)}>+</button>',
    '      </div>',
    '      <div style={{fontSize:"0.85rem",color:"#8b949e"}}>',
    '        Étape : <input type="number" min="1" value={step}',
    '          onChange={e => setStep(Math.max(1,parseInt(e.target.value)||1))}',
    '          style={{width:"4rem",background:"rgba(255,255,255,0.05)",border:"1px solid rgba(255,255,255,0.1)",borderRadius:"6px",color:"#e6edf3",padding:"0.3rem 0.5rem",textAlign:"center"}}',
    '        />',
    '      </div>',
    '    </div>',
    '  );',
    '}',
    'ReactDOM.createRoot(document.getElementById("root")).render(<Counter />);',
    '</scr' + 'ipt>'
  ].join('\n');

  var foot = '</body>\n</html>';

  var contenu = head + '\n' + scripts + '\n' + babelScript + '\n' + foot;

  var blob = new Blob([contenu], { type: 'text/html' });
  var a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'r01-counter-app.html';
  a.click();
  URL.revokeObjectURL(a.href);
}
