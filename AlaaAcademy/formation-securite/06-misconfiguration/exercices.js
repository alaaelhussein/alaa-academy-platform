/* S06 — Exercices Security Misconfiguration · Validation QCM */

function checkQCM(name, correct, explanation) {
  const opts = document.querySelectorAll(`.qcm-opt input[name="${name}"]`);
  const fb   = document.getElementById(name + '-fb');
  let selected = null;
  opts.forEach(o => { if (o.checked) selected = parseInt(o.value); });
  if (selected === null) { fb.textContent = '⚠️ Sélectionne une réponse.'; fb.className = 'feedback show err'; return; }

  const card = document.getElementById(name);
  opts.forEach(o => {
    const lbl = o.closest('.qcm-opt');
    if (parseInt(o.value) === correct) lbl.classList.add('correct');
    else if (o.checked) lbl.classList.add('wrong');
    o.disabled = true;
  });

  if (selected === correct) {
    fb.innerHTML = '✅ <strong>Correct !</strong> ' + explanation;
    fb.className = 'feedback show ok';
    card.classList.add('correct');
  } else {
    fb.innerHTML = '❌ <strong>Incorrect.</strong> ' + explanation;
    fb.className = 'feedback show err';
    card.classList.add('wrong');
  }
}
