const ANSWERS_T07 = {
  1:  { correct: 2, expl: "React.ReactNode est le type le plus large pour les enfants : JSX, string, number, null, array. React.FC ajoute automatiquement children mais son usage est optionnel aujourd'hui." },
  2:  { correct: 0, expl: "useState<User | null>(null) — le générique T précise que l'état peut être User ou null. Sans générique, TS infèrerait null uniquement et setUser(user) serait une erreur." },
  3:  { correct: 3, expl: "React.ChangeEvent<HTMLInputElement> est le type de l'événement onChange sur un input. e.target.value est alors typé string. Pour select, utiliser HTMLSelectElement." },
  4:  { correct: 1, expl: "useRef<HTMLInputElement>(null) retourne RefObject<HTMLInputElement>. .current peut être null (avant le montage). Utiliser ref.current?.focus() avec optional chaining." },
  5:  { correct: 2, expl: "createContext<T | null>(null) — on passe null comme valeur initiale. Dans le custom hook on vérifie ctx !== null avant de le retourner, ce qui garantit le type T." },
  6:  { correct: 0, expl: "React.FC<Props> est le type d'un composant fonctionnel avec ses props typées. Aujourd'hui on préfère souvent juste typer les props sans FC, mais les deux sont corrects." },
  7:  { correct: 3, expl: "React.FormEvent<HTMLFormElement> est le type de l'événement onSubmit d'un formulaire. e.preventDefault() empêche le rechargement. On le type explicitement dans le handler." },
  8:  { correct: 1, expl: "Un custom hook générique useFetch<T> retourne FetchState<T>. Le T est inféré à l'usage : useFetch<User[]>('/api/users') retourne { data: User[] | null, loading, error }." },
  9:  { correct: 2, expl: "React.MouseEvent<HTMLButtonElement> est le type de l'événement onClick. currentTarget est l'élément sur lequel l'handler est attaché, target peut être un enfant." },
  10: { correct: 0, expl: "useReducer<State, Action> prend le type de l'état et le type des actions. Avec une discriminated union pour Action, TypeScript sait quelles propriétés sont disponibles dans chaque case." },
};

function check(exNum, chosenIdx, prefix) {
  prefix = prefix || 't07';
  const ans = ANSWERS_T07[exNum];
  if (!ans) return;
  const card = document.getElementById(`${prefix}-ex${exNum}`);
  const fb   = document.getElementById(`${prefix}-fb${exNum}`);
  if (!card || !fb) return;
  const opts = card.querySelectorAll('.qcm-opt');
  opts.forEach((opt, i) => {
    opt.classList.remove('selected-correct','selected-wrong','show-correct','disabled');
    opt.classList.add('disabled');
    if (i === ans.correct) opt.classList.add('show-correct');
    if (i === chosenIdx && chosenIdx !== ans.correct) opt.classList.add('selected-wrong');
    if (i === chosenIdx && chosenIdx === ans.correct) opt.classList.add('selected-correct');
  });
  const ok = chosenIdx === ans.correct;
  card.classList.add(ok ? 'correct' : 'wrong');
  fb.className = `qcm-feedback ${ok ? 'ok' : 'ko'}`;
  fb.textContent = (ok ? '✓ ' : '✗ ') + ans.expl;
}
