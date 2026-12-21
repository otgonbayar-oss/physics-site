/* Theory notes (Онол) for Theme A, A.1–A.5.
   Summarised in our own words from the unit outline of "Physics — IB Prepared"
   (Oxford, 2nd ed.) and the IB DP Physics guide. Each unit file adds itself to
   window.THEORY with the helpers below. Edit the text in js/data/theory/A*.js.

   Block kinds:  p  paragraph        def  definition box     eq   formula cards
                 list bullet list    tip  exam tip           ex   worked example
                 fig  drawn figure   table  small table */
window.THEORY = {};
window.TH = {
  T: function (mn, en) { return { mn: mn, en: en }; },
  P: function (mn, en) { return { k: 'p', mn: mn, en: en }; },
  D: function (term, mn, en) { return { k: 'def', term: term, mn: mn, en: en }; },
  // E([label, formula], ...) – label is {mn, en}, formula is a string or {mn, en}
  E: function () { return { k: 'eq', items: Array.prototype.slice.call(arguments).map(function (x) { return { l: x[0], f: x[1] }; }) }; },
  L: function () { return { k: 'list', items: Array.prototype.slice.call(arguments) }; },
  TIP: function (mn, en) { return { k: 'tip', mn: mn, en: en }; },
  EX: function (q, steps) { return { k: 'ex', q: q, s: steps }; },
  F: function (id, cap) { return { k: 'fig', id: id, cap: cap }; },
  TB: function (head, rows) { return { k: 'table', head: head, rows: rows }; }
};
